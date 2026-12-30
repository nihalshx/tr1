import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const pages = ['index', 'destinations', 'destination', 'about', 'blog', 'article', 'contact'];

// Replaces <!--@name--> with the contents of partials/name.html so every page shares one header and footer.
const partials = () => ({
  name: 'html-partials',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replace(/<!--@([\w-]+)-->/g, (_, name) =>
        fs.readFileSync(path.resolve('partials', `${name}.html`), 'utf8')
      ),
  },
});

export default defineConfig({
  plugins: [partials()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, path.resolve(`${p}.html`)])),
    },
  },
});
