// @vitest-environment node
import { readFileSync } from 'node:fs';

import { JSDOM } from 'jsdom';
import { expect, it } from 'vitest';

const read = (ext: string) =>
  readFileSync(new URL(`../../defaults/static/import.${ext}`, import.meta.url), 'utf8');

it.each([
  ['zh-CN', '导入代理配置', '保存'],
  ['en-US', 'Import Proxy Configuration', 'Save'],
])('loads the pairing and import form in %s', (language, heading, save) => {
  const dom = new JSDOM(read('html'), {
    runScripts: 'outside-only',
    url: 'https://example.test/import/',
  });
  try {
    const { document, navigator } = dom.window;
    Object.defineProperty(navigator, 'language', { value: language });
    dom.window.eval(read('js'));
    expect(document.querySelector('h1')?.textContent).toBe(heading);
    expect(document.querySelector('#save-btn')?.textContent).toBe(save);
    expect(document.querySelector('#token-section')?.hasAttribute('hidden')).toBe(false);
  } finally {
    dom.window.close();
  }
});
