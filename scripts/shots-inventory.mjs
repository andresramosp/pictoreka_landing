// Writes ../docs/landing-capturas.md: every capture the landing needs
// (app/config/shots/*.ts), and whether its file is already in app/assets/shots/.
// Run from pictoreka_landing/: node scripts/shots-inventory.mjs  (Node 24 strips the TS types)

import { readdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const shotsDir = join(root, "app", "config", "shots");
const assetsDir = join(root, "app", "assets", "shots");
const out = join(root, "..", "docs", "landing-capturas.md");

const groups = (await readdir(shotsDir)).filter((f) => f.endsWith(".ts") && f !== "index.ts").sort();

let total = 0;
let done = 0;
const sections = [];
for (const file of groups) {
  const mod = await import(pathToFileURL(join(shotsDir, file)).href);
  const entries = Object.entries(mod.default || {});
  if (!entries.length) continue;
  const rows = entries.map(([key, spec]) => {
    total++;
    const ready = existsSync(join(assetsDir, spec.file));
    if (ready) done++;
    const ratio = spec.ratio || "16 / 10";
    return `| ${ready ? "✅" : "⬜"} | \`${spec.file}\` | ${ratio} | ${spec.what.replace(/\|/g, "\\|")} | \`${key}\` |`;
  });
  sections.push(
    `## ${file.replace(/\.ts$/, "")}\n\n| | Archivo | Proporción | Qué debe verse | Clave |\n|---|---|---|---|---|\n${rows.join("\n")}\n`,
  );
}

// Blog: covers and images still marked as placeholders in each post.
const postsDir = join(root, "app", "config", "blog-posts");
const blogRows = [];
for (const file of (await readdir(postsDir)).filter((f) => f.endsWith(".ts")).sort()) {
  const post = (await import(pathToFileURL(join(postsDir, file)).href)).default;
  if (!post) continue;
  if (post.coverPlaceholder || !post.coverImage)
    blogRows.push(`| \`${post.slug}\` | Portada | ${post.title.replace(/\|/g, "\\|")} |`);
  for (const block of post.content || []) {
    if (block.type === "image" && (block.placeholder || !block.src))
      blogRows.push(`| \`${post.slug}\` | Imagen | ${(block.caption || block.alt || "").replace(/\|/g, "\\|")} |`);
  }
}
if (blogRows.length)
  sections.push(
    `## Blog (imágenes de los artículos)\n\nVan en \`public/blog/<slug>/\` y se enlazan en el artículo (\`coverImage\` o \`src\` del bloque, quitando \`placeholder\`).\n\n| Artículo | Tipo | Qué debe verse |\n|---|---|---|\n${blogRows.join("\n")}\n`,
  );

const md = `# Landing — capturas pendientes

Generado con \`node scripts/shots-inventory.mjs\` (en \`pictoreka_landing/\`) a partir de \`app/config/shots/*.ts\`. **${done} de ${total}** hechas.

Cómo añadir una: se hace sobre la cuenta demo, se guarda con el nombre exacto de la columna «Archivo» en \`pictoreka_landing/app/assets/shots/\` (webp para imágenes, mp4 para vídeo) y aparece sola en todas las páginas que la usan; hasta entonces la landing enseña un hueco rayado con la descripción. Proporción orientativa: la del marco donde va (la captura se recorta al centro-arriba). Las descripciones están en inglés porque salen también en el hueco.

${sections.join("\n")}`;

await writeFile(out, md);
console.log(`${out}: ${done}/${total} captures`);
