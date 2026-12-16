// Run with Node and sharp installed. Originals stay available for zoom and downloads.
const sharp = require('sharp');
const fs = require('node:fs');
const path = require('node:path');

process.chdir(path.join(__dirname, '..'));
fs.mkdirSync('image/thumbs', {recursive: true});

async function save(image, name, quality = 82, dir = 'image/thumbs') {
  const file = path.join(dir, name + '.webp');
  const info = await image.webp({quality, effort: 6}).toFile(file);
  console.log(file, info.width, info.height, info.size);
}

// Deliver just the part of each portrait cover shown on the console screen.
async function screen(source, name, position) {
  const image = sharp(source);
  const {width, height} = await image.metadata();
  const cropHeight = Math.round(width * 376 / 576);
  if (height > cropHeight) {
    image.extract({left: 0, top: Math.round((height - cropHeight) * position), width, height: cropHeight});
  }
  await save(image.resize(576), name, 78);
}

async function run() {
  for (const width of [850, 1360]) {
    await save(sharp('image/homepage/handheld.webp').resize(width), 'handheld-' + width, 86);
  }
  for (const name of ['star', 'heart', 'cross']) {
    await save(sharp('image/homepage/' + name + '.webp').resize(164), name);
  }
  await screen('games/pixel-forge/img/branding/pixel-forge-poster.png', 'branding-pixel-forge-poster', 0.70);
  await screen('games/paper-days/poster.png', 'paper-days-poster', 0.53);
  await screen('games/pawjong/images/poster.png', 'images-poster', 0.50);

  for (const file of fs.readdirSync('image/fgo').filter(f => f.endsWith('-1.jpg'))) {
    await save(sharp('image/fgo/' + file).resize(320), path.parse(file).name, 80);
  }
  for (const name of ['ganle-analysis', 'restaurant-analysis', 'classic-mode', 'outfit-system', 'outfit-shop']) {
    await save(sharp('image/cases/' + name + '.jpg').resize({height: 456}), name);
  }
  for (const name of ['ganle-map', 'restaurant-map']) {
    await save(sharp('docs/research/' + name + '.png').resize(840), name);
  }
  for (const game of ['pixel-forge', 'paper-days', 'pawjong']) {
    await save(sharp('image/cases/' + game + '-play.png').resize(960), game + '-play', 85);
  }
  for (const sprite of ['FourCats', 'Guess']) {
    const dir = 'games/pawjong/images';
    await save(sharp(dir + '/' + sprite + '.png'), sprite, 90, dir);
  }
}
run();
