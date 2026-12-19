// Values of the colour tokens in global.css, read at build time, for the few places that cannot
// use var(): the theme-color meta (SeoHead) and the /es/ redirect pages, which load no
// stylesheet. The tokens stay the only place the colours live.
import css from './global.css?raw';

const SELECTORS = {
  dark: ':root',
  light: ":root[data-theme='light']",
} as const;

export function getToken(
  name: `--${string}`,
  theme: keyof typeof SELECTORS = 'dark',
): string {
  const selector = SELECTORS[theme].replace(/[[\]]/g, '\\$&');
  // The first block with that exact selector: the theme's token list at the top of global.css.
  const block = new RegExp(`${selector} \\{([^}]*)\\}`).exec(css)?.[1];
  const value = new RegExp(`(?:^|\\s)${name}:\\s*([^;]+);`).exec(
    block ?? '',
  )?.[1];
  if (!value) throw new Error(`No ${name} in ${SELECTORS[theme]} (global.css)`);
  return value.trim();
}
