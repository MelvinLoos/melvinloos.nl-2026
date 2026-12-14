import { defineEcConfig } from 'astro-expressive-code';

// Codeblokken in de stijl van de cartridge-werkbank: inkt, 2px rand, harde schaduw.
export default defineEcConfig({
  themes: ['github-dark'],
  styleOverrides: {
    borderRadius: '8px',
    borderWidth: '2px',
    borderColor: '#1e1b18',
    codeBackground: '#1e1b18',
    codeFontFamily: 'ui-monospace, monospace',
    uiFontFamily: "'Pixelify Sans', ui-monospace, monospace",
    frames: {
      editorTabBarBackground: '#433d2f',
      editorActiveTabBackground: '#1e1b18',
      terminalTitlebarBackground: '#433d2f',
      frameBoxShadowCssValue: '4px 4px 0 #1e1b18',
    },
  },
});
