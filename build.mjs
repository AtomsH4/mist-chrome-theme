import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('./', import.meta.url);
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#d5ecfa"/><stop offset=".6" stop-color="#d6cbee"/><stop offset="1" stop-color="#f0dff1"/></linearGradient></defs>
  <rect width="128" height="128" rx="32" fill="url(#g)"/>
  <circle cx="64" cy="64" r="29" fill="none" stroke="#57517e" stroke-width="5" opacity=".8"/>
  <circle cx="64" cy="64" r="15" fill="none" stroke="#57517e" stroke-width="4" opacity=".55"/>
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
