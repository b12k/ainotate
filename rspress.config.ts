import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/',
  description: 'Analyze @ai markers and report AI-attributed lines of code.',
  root: 'docs',
  siteOrigin: 'https://ainotate.b12k.com',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/ainotate', icon: 'github', mode: 'link' }] },
  title: 'Ainotate',
});
