import { defineConfig } from 'astro/config';

// Drop <!-- comments --> from Markdown posts so template notes never reach the page source.
function remarkStripComments() {
  const strip = (node) => {
    if (!node.children) return;
    node.children = node.children.filter((c) => !(c.type === 'html' && /^\s*<!--[\s\S]*-->\s*$/.test(c.value)));
    node.children.forEach(strip);
  };
  return strip;
}

// Replace with your real address once you know it.
// GitHub Pages: name the repo "YOUR-USERNAME.github.io" so no `base` is needed.
export default defineConfig({
  site: 'https://reimagnificobusiness-cpu.github.io',
  markdown: { remarkPlugins: [remarkStripComments] },
});
