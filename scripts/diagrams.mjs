// A jegyzetek mermaid-ábrái → SVG. Chrome kell hozzá: a CHROME_PATH változóban megadott, vagy a gépre telepített.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright-core';
import { diagramKey, findDiagrams } from '../src/lib/markdown.mjs';

const require = createRequire(import.meta.url);
const FONT = 'Atkinson Hyperlegible Next Variable';

/** Az oldal betűtípusa beágyazva: az ábra dobozai ennek a szélességéhez igazodnak. */
function fontCss() {
  const file = require.resolve('@fontsource-variable/atkinson-hyperlegible-next/wght.css');
  return readFileSync(file, 'utf8').replace(/url\((\.\/files\/[^)]+)\)/g, (_, path) => `url(data:font/woff2;base64,${readFileSync(join(dirname(file), path), 'base64')})`);
}

const settings = {
  startOnLoad: false, theme: 'base', fontFamily: `'${FONT}', sans-serif`,
  themeVariables: {
    primaryColor: '#E8EEF8', primaryBorderColor: '#34506B', primaryTextColor: '#15202B', lineColor: '#5B6875',
    secondaryColor: '#F1F4F7', tertiaryColor: '#F8FAFB', tertiaryBorderColor: '#B9C4CF', clusterBkg: '#F8FAFB', clusterBorder: '#B9C4CF',
    attributeBackgroundColorOdd: '#FFFFFF', attributeBackgroundColorEven: '#F1F4F7', noteBkgColor: '#FBF3DF', noteBorderColor: '#B98A2E',
  },
};

/** A szöveg ábrái: a kódjuk kulcsa → a kész SVG és az eredeti szélessége. */
export async function renderDiagrams(text) {
  const codes = findDiagrams(text);
  if (!codes.length) return {};
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await page.setContent('<!DOCTYPE html><body></body>');
    await page.addStyleTag({ content: fontCss() });
    await page.addScriptTag({ path: join(dirname(require.resolve('mermaid')), 'mermaid.min.js') });
    await page.evaluate(async ([options, font]) => {
      for (const weight of [400, 700]) await document.fonts.load(`${weight} 16px '${font}'`, 'aáőű');
      mermaid.initialize(options);
    }, [settings, FONT]);
    const diagrams = {};
    for (const code of codes) {
      const key = diagramKey(code);
      const { svg } = await page.evaluate(([id, source]) => mermaid.render(id, source), [`diagram-${key}`, code]);
      const width = Math.round(svg.match(/max-width: *([\d.]+)px/)[1]);
      diagrams[key] = { width, svg: svg.replace(/ style="max-width:[^"]*"/, '') };
    }
    return diagrams;
  } finally {
    await browser.close();
  }
}
