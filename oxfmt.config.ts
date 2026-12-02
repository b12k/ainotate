import { defineConfig } from 'oxfmt';

export default defineConfig({
  ignorePatterns: ['coverage/**', 'dist/**', 'skills/**'],
  objectWrap: 'collapse',
  singleQuote: true,
});
