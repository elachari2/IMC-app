const fs = require('fs');
const path = require('path');

// Simples PNG minimales (1x1 pixel) pour chaque catégorie
// Format: PNG header + minimal IHDR + IDAT + IEND

const pngBase64 = {
  maigreur: 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mM8//8/AyMhxijAYGAEAVyaDAFuIDAyAAAAAElFTkSuQmCC',
  normal: 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9AYMTAYGATBAA3PAsEsXkfbAAAAABJRU5ErkJggg==',
  surpoids: 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mP8z8BgyMDAwMhgYAQANDoLBLoOvPAAAAAASUVORK5CYII=',
  obese_moderate: 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mP4z/DfgYGBgYHBwAgAMXoLBLp/lXcAAAAASUVORK5CYII=',
  obese_severe: 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mP8z8BAz8DAwMDAwMgIAOuQDAFiAZRQAAAAAElFTkSuQmCC'
};

const imagesDir = path.join(__dirname, 'assets', 'images');

if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

Object.entries(pngBase64).forEach(([name, base64]) => {
  const filePath = path.join(imagesDir, `${name}.png`);
  const buffer = Buffer.from(base64, 'base64');
  fs.writeFileSync(filePath, buffer);
  console.log(`✓ Created: ${filePath}`);
});

console.log('All placeholder images generated!');
