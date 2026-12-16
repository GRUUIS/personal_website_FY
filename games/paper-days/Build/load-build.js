// Rebuild both .br files and these constants with node tools/pack-paper-days.cjs.
const build = "2026-12-17";
const bytes = { wasm: 3676709, data: 18132588 };
let received = 0, percent = 0;
function progress(count) {
    received += count;
    const next = Math.floor(95 * received / (bytes.wasm + bytes.data));
    if (next > percent) {
        percent = next;
        self.postMessage({ percent });
    }
}

// https://github.com/ustclug-dev/brotli-dec-wasm 2.3.2 (MIT).
// Decode chunks to avoid holding two full downloads and their decoded copies in JS memory.
let decoder;
function getDecoder() {
    // Start both small decoder requests before the large game downloads.
    return decoder ??= Promise.all([
        import("./brotli/brotli_dec_wasm.js"),
        fetch("./brotli/brotli_dec_wasm_bg.wasm", { priority: "high" })
    ]).then(async ([lib, wasm]) => {
        await lib.default({ module_or_path: wasm });
        return lib;
    });
}

function unpack(response, type, { DecompressStream, BrotliStreamResultCode }) {
    const stream = new DecompressStream();
    const body = response.body.pipeThrough(new TransformStream({
        transform(chunk, output) {
            progress(chunk.length);
            let offset = 0, code;
            do {
                const result = stream.decompress(chunk.subarray(offset), 256 * 1024);
                output.enqueue(result.buf);
                code = result.code;
                offset += result.input_offset;
                result.free();
            } while (code === BrotliStreamResultCode.NeedsMoreOutput);
        },
        flush() { stream.free(); }
    }));
    return new Response(body, { headers: { "Content-Type": type } }).blob();
}

async function load(cache, extension, type) {
    const url = "./PaperDays." + extension + ".br?v=" + build;
    const cached = await cache?.match(url);
    if (cached) {
        progress(bytes[extension]);
        return cached.blob();
    }
    const [lib, response] = await Promise.all([getDecoder(), fetch(url)]);
    if (!response.ok) throw new Error(response.statusText);
    const file = await unpack(response, type, lib);
    await cache?.put(url, new Response(file)).catch(() => {});
    return file;
}

async function run() {
    const cache = await self.caches?.open("paper-days-build").catch(() => null);
    // Compile while the larger data bundle is still downloading.
    const [module, data] = await Promise.all([
        load(cache, "wasm", "application/wasm")
            .then(file => WebAssembly.compileStreaming(new Response(file))),
        load(cache, "data", "application/octet-stream")
    ]);
    self.postMessage({ module, data });
}

run().catch(error => {
    console.warn("Using the original Unity files.", error);
    self.postMessage({ fallback: true });
});
