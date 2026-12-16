// Run "node tools/pack-paper-days.cjs" after replacing the two uncompressed Unity files.
// Keep the originals for local play and the standard Unity loader.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const dir = path.join(__dirname, '../games/paper-days/Build');
const bytes = {};

for (const ext of ['wasm', 'data']) {
    const input = path.join(dir, 'PaperDays.' + ext);
    const packed = zlib.brotliCompressSync(fs.readFileSync(input), {
        params: {
            [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
            [zlib.constants.BROTLI_PARAM_LGWIN]: 24,
        }
    });
    fs.writeFileSync(input + '.br', packed);
    bytes[ext] = packed.length;
}

// Use a new URL for this pair so returning players get the new release.
const worker = path.join(dir, 'load-build.js');
const source = fs.readFileSync(worker, 'utf8')
    .replace(/^const build = .*;/m, `const build = "${Date.now()}";`)
    .replace(/^const bytes = .*;/m, `const bytes = { wasm: ${bytes.wasm}, data: ${bytes.data} };`);
fs.writeFileSync(worker, source);
console.log('Paper Days compressed bytes', bytes);
