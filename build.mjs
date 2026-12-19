import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import ts from 'typescript';

const root = new URL('./', import.meta.url);
const source = await readFile(new URL('signature-artwork.ts', root), 'utf8');
const outlines = [...source.matchAll(/\boutline: "([^"]+)"/g)].map(match => match[1]);
if (outlines.length !== 6) throw new Error('Expected six AtomsH signature letters');
const paths = outlines.map(d => `<path d="${d}"/>`).join('');
const signature = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 5 1540 450" width="1540" height="450" fill="#37335f">${paths}</svg>`;
await writeFile(new URL('new-tab/signature.svg', root), signature);
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { signatureLetters } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const animationEnd = Math.max(...signatureLetters.flatMap(letter =>
  letter.strokes.map(stroke => stroke.delay + stroke.duration)));
const rules = [
  '@keyframes full-mark { 0%,93% { opacity:1 } 94%,99.5% { opacity:0 } 100% { opacity:1 } }',
  '.full-mark { animation:full-mark 60s linear infinite }',
];
const masks = signatureLetters.map((letter, i) => {
  const strokes = letter.strokes.map((stroke, j) => {
    const name = `write-${i}-${j}`;
    const start = 94 + 5.5 * stroke.delay / animationEnd;
    const end = 94 + 5.5 * (stroke.delay + stroke.duration) / animationEnd;
    rules.push(`@keyframes ${name} { 0%,93% { stroke-dashoffset:0 } 94%,${start}% { stroke-dashoffset:1 } ${end}%,100% { stroke-dashoffset:0 } }`);
    rules.push(`.${name} { animation:${name} 60s linear infinite }`);
    return `<path class="${name}" d="${stroke.d}" pathLength="1" fill="none" stroke="white" stroke-width="${stroke.width}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1"/>`;
  }).join('');
  return `<mask id="m${i}" maskUnits="userSpaceOnUse" x="-60" y="0" width="1620" height="500"><rect class="full-mark" x="-60" y="0" width="1620" height="500" fill="white"/>${strokes}</mask>`;
}).join('');
const animated = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 5 1540 450" width="1540" height="450">
  <style>${rules.join('\n')} @media (prefers-reduced-motion: reduce) { * { animation:none !important } }</style>
  <defs>${masks}</defs>
  ${outlines.map((d, i) => `<path d="${d}" fill="#37335f" mask="url(#m${i})"/>`).join('')}
</svg>`;
await writeFile(new URL('new-tab/animated-signature.svg', root), animated);

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#d5ecfa"/><stop offset=".6" stop-color="#d6cbee"/><stop offset="1" stop-color="#f0dff1"/></linearGradient></defs>
  <rect width="128" height="128" rx="32" fill="url(#g)"/>
  <svg x="19" y="28" width="90" height="73" viewBox="-30 30 440 340" fill="#37335f"><path d="${outlines[0]}"/></svg>
</svg>`;
for (const size of [16, 48, 128]) {
  await sharp(Buffer.from(icon)).resize(size, size).png()
    .toFile(fileURLToPath(new URL(`new-tab/icon-${size}.png`, root)));
}

const mist = `<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="1600">
  <defs>
    <radialGradient id="c"><stop stop-color="#75ddff" stop-opacity=".16"/><stop offset="1" stop-color="#75ddff" stop-opacity="0"/></radialGradient>
    <radialGradient id="v"><stop stop-color="#9b87ff" stop-opacity=".13"/><stop offset="1" stop-color="#9b87ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="p"><stop stop-color="#efbaf2" stop-opacity=".10"/><stop offset="1" stop-color="#efbaf2" stop-opacity="0"/></radialGradient>
  </defs>
  <path fill="#f8f9fd" d="M0 0h2560v1600H0z"/>
  <ellipse cx="200" cy="140" rx="1200" ry="850" fill="url(#c)"/>
  <ellipse cx="2240" cy="290" rx="1100" ry="800" fill="url(#v)"/>
  <ellipse cx="1800" cy="1450" rx="1000" ry="700" fill="url(#p)"/>
</svg>`;
await sharp(Buffer.from(mist)).png().toFile(fileURLToPath(new URL('browser/mist.png', root)));
const frame = `<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="160">
  <defs><linearGradient id="f"><stop stop-color="#e5f2fc"/>
    <stop offset=".48" stop-color="#e5ebfb"/><stop offset=".8" stop-color="#e2d9f3"/>
    <stop offset="1" stop-color="#ebdff2"/></linearGradient></defs>
  <path fill="url(#f)" d="M0 0h2560v160H0z"/>
</svg>`;
await sharp(Buffer.from(frame)).png().toFile(fileURLToPath(new URL('browser/frame.png', root)));
const darkFrame = frame.replace('#e5f2fc', '#354258')
  .replace('#e5ebfb', '#303750').replace('#e2d9f3', '#3c3551').replace('#ebdff2', '#473b55');
await sharp(Buffer.from(darkFrame)).png().toFile(fileURLToPath(new URL('browser-dark/frame.png', root)));
const darkMist = mist.replace('#f8f9fd', '#22283a')
  .replaceAll('#75ddff', '#5387b5').replaceAll('#9b87ff', '#8067bb').replaceAll('#efbaf2', '#90658d')
  .replaceAll('stop-opacity=".16"', 'stop-opacity=".24"')
  .replaceAll('stop-opacity=".13"', 'stop-opacity=".24"');
await sharp(Buffer.from(darkMist)).png().toFile(fileURLToPath(new URL('browser-dark/mist.png', root)));
