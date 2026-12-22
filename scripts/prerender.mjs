// Sayfanın HTML'ini derleme sırasında üretir: içerik JavaScript beklemeden görünür.
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';

const { render, headTags } = await import('../dist-ssr/entry-server.js');
const font = (await readdir('dist/assets')).find(f => /^mona-sans-latin-wdth.*\.woff2$/.test(f));
if (!font) throw new Error('Yazı tipi dosyası bulunamadı');

// Sunucu derlemesi kök yol yazar; sayfa alt klasörde de çalışsın diye göreli yapılır.
const body = render().replaceAll('"/assets/', '"./assets/');

const html = await readFile('dist/index.html', 'utf8');
const out = html
  .replace('</head>', () => `  ${headTags}
    <link rel="preload" href="./assets/${font}" as="font" type="font/woff2" crossorigin />
    <noscript><style>.hero-title { visibility: visible !important; }</style></noscript>
  </head>`)
  .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
if (!out.includes('<h1')) throw new Error('Ön üretim başarısız: h1 yok');
if (out.includes('"/assets/')) throw new Error('Kök yola bağlı dosya adresi kaldı');
await writeFile('dist/index.html', out);
await rm('dist-ssr', { recursive: true });
