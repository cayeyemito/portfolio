// Genera las imágenes de vista previa (public/og-es-v2.png y og-en-v2.png) con Chrome sin interfaz.
// Colores y tipografías son los del tema claro (src/styles/main.css) y el nombre, el de la portada.
// LinkedIn guarda la imagen por su URL: si cambia el diseño, sube la versión del nombre.
// Uso: npm run og   (CHROME=<ruta> si Chrome no está en la ruta por defecto)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const chrome =
  process.env.CHROME ??
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].find((path) => existsSync(path))
if (!chrome) throw new Error('No encuentro Chrome: indica la ruta con CHROME=')

const font = (path) => pathToFileURL(join(root, 'node_modules/@fontsource-variable', path)).href

const images = [
  {
    lang: 'es',
    kicker: 'Portfolio · Barcelona',
    role: 'Desarrollador full stack junior',
    stack: 'Java/Spring Boot y Vue · CI/CD',
  },
  {
    lang: 'en',
    kicker: 'Portfolio · Barcelona',
    role: 'Junior full stack developer',
    stack: 'Java/Spring Boot and Vue · CI/CD',
  },
]

const render = ({ lang, kicker, role, stack }) => `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face { font-family: Archivo; font-weight: 100 900; font-stretch: 62% 125%;
  src: url('${font('archivo/files/archivo-latin-wdth-normal.woff2')}'); }
@font-face { font-family: Geist; font-weight: 100 900;
  src: url('${font('geist/files/geist-latin-wght-normal.woff2')}'); }
@font-face { font-family: Mono; font-weight: 100 900;
  src: url('${font('geist-mono/files/geist-mono-latin-wght-normal.woff2')}'); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative;
  background: #efede8; color: #0b0b0c; font-family: Geist; }
div { position: absolute; left: 72px; white-space: nowrap; }
.mono { font: 24px/1 Mono; letter-spacing: 0.08em; text-transform: uppercase; }
.kicker { top: 56px; color: #5e5c57; }
.first { top: 108px; font: 800 150px/0.88 Archivo; font-stretch: 125%; letter-spacing: -0.035em; }
.surnames { top: 248px; left: 192px; font: 700 172px/0.88 Archivo; font-stretch: 62%;
  letter-spacing: -0.01em; color: transparent; -webkit-text-stroke: 2.5px #0b0b0c; }
.rule { top: 438px; right: 72px; height: 1px; background: #0b0b0c; }
.role { top: 468px; font-size: 42px; font-weight: 600; }
.stack { top: 534px; font-size: 30px; color: #3a3936; }
.site { top: 538px; left: auto; right: 72px; padding: 14px 22px; margin-top: -10px;
  background: #ff4d1f; text-transform: none; }
</style></head><body>
<div class="mono kicker">${kicker}</div>
<div class="first">Cayetano</div>
<div class="surnames">Yeste Morant</div>
<div class="rule"></div>
<div class="role">${role}</div>
<div class="stack">${stack}</div>
<div class="mono site">cayeyeste.com</div>
</body></html>`

const work = mkdtempSync(join(tmpdir(), 'og-'))
try {
  for (const image of images) {
    const html = join(work, `og-${image.lang}.html`)
    writeFileSync(html, render(image))
    const out = join(root, 'public', `og-${image.lang}-v2.png`)
    execFileSync(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--window-size=1200,630',
        '--virtual-time-budget=5000',
        `--user-data-dir=${join(work, 'profile')}`,
        `--screenshot=${out}`,
        pathToFileURL(html).href,
      ],
      { stdio: 'ignore' },
    )
    console.log(`public/og-${image.lang}-v2.png`)
  }
} finally {
  rmSync(work, { recursive: true, force: true })
}
