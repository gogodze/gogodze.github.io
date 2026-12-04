import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = resolve(root, "dist");
const scratch = resolve(root, "dist-ssr");

await build({ root, build: { outDir: output } });
await mkdir(scratch, { recursive: true });
const renderer = await mkdtemp(join(scratch, "portfolio-"));

try {
  await build({
    root,
    publicDir: false,
    build: {
      ssr: "src/prerender.jsx",
      outDir: renderer,
      rollupOptions: { output: { entryFileNames: "prerender.mjs" } },
    },
  });

  const { pages, canonicalUrl, renderLlmsText, renderPage, siteUrl } =
    await import(pathToFileURL(join(renderer, "prerender.mjs")).href);

  const template = await readFile(join(output, "index.html"), "utf8");
  const headPlaceholder = "<!--page-metadata-->";
  const rootPlaceholder = '<div id="root"></div>';
  if (!template.includes(headPlaceholder) || !template.includes(rootPlaceholder)) {
    throw new Error("The portfolio HTML template is missing its pre-render placeholders.");
  }

  const year = new Date().getFullYear();
  await Promise.all(pages.map(async (page) => {
    const { head, body } = renderPage(page, year);
    const html = template.replace(headPlaceholder, () => head)
      .replace(rootPlaceholder, () => '<div id="root" data-year="' + year + '">' + body + "</div>");
    const file = join(output, page.path, "index.html");
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }));

  const entries = pages.map((page) => "  <url><loc>" + canonicalUrl(page) + "</loc></url>").join("\n");
  await Promise.all([
    writeFile(join(output, "sitemap.xml"),
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + "\n</urlset>\n"),
    writeFile(join(output, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + siteUrl + "/sitemap.xml\n"),
    writeFile(join(output, "llms.txt"), renderLlmsText()),
  ]);

  console.log("Pre-rendered " + pages.length + " portfolio pages.");
} finally {
  await rm(renderer, { recursive: true, force: true });
}
