import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/ainotate/',
  description: 'Analyze @ai markers and report AI-attributed lines of code.',
  root: 'docs',
  siteOrigin: 'https://b12k.github.io',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/ainotate', icon: 'github', mode: 'link' }] },
  title: 'Ainotate',
});
