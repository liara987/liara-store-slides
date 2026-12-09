import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from '../../liara-store-backend-node/node_modules/sharp/dist/index.cjs';

const dir = dirname(fileURLToPath(import.meta.url));
const assets = resolve(dir, 'assets');
mkdirSync(assets, { recursive: true });

copyFileSync(resolve(dir, '../image-stage-a-tools/logo-original.png'), resolve(assets, 'logo.png'));
copyFileSync(resolve(dir, '../carousel/before/desktop.png'), resolve(assets, 'home-outubro.png'));
copyFileSync(resolve(dir, '../carousel-mobile-copy/slide-1-1440.png'), resolve(assets, 'hero-novo.png'));
copyFileSync(resolve(dir, '../home-timeline/catalog-reference.webp'), resolve(assets, 'catalogo-completo.webp'));

await sharp(resolve(assets, 'catalogo-completo.webp'))
  .extract({ left: 0, top: 570, width: 1350, height: 720 })
  .png().toFile(resolve(assets, 'catalogo-topo.png'));

await sharp(resolve(assets, 'catalogo-completo.webp'))
  .extract({ left: 75, top: 810, width: 1200, height: 480 })
  .png().toFile(resolve(assets, 'produtos.png'));

await sharp(readFileSync(resolve(dir, '../home-timeline/2026-08-24-produtos.svg')))
  .resize({ width: 1440 }).png().toFile(resolve(assets, 'home-inicial-reconstrucao.png'));
