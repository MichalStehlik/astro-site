// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// site + base are derived from the repository name (D-7), so a copy created
// with "Use this template" gets its own GitHub Pages address without edits.
// GitHub Actions always sets GITHUB_REPOSITORY ("owner/repo"); locally it is
// missing and the site keeps running under /astro-site.
const repository = process.env.GITHUB_REPOSITORY;
const [owner, repo] = repository?.split('/') ?? [];

const site = owner
  ? `https://${owner.toLowerCase()}.github.io`
  : 'https://michalstehlik.github.io';

// The repository "<owner>.github.io" is served from the domain root.
const base = !repo
  ? '/astro-site'
  : repo.toLowerCase() === `${owner.toLowerCase()}.github.io`
    ? '/'
    : `/${repo}`;

export default defineConfig({
  site,
  base,
  integrations: [mdx()],
});
