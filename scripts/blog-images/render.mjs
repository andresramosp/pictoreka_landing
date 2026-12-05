// Renders an HTML file to a WebP with Edge headless (no window) and Pillow.
//   node scripts/blog-images/render.mjs <page.html> <out.webp> [width] [height] [quality]
// Width/height default to 1600x1000 (cover). The page may load images with
// relative file paths (Edge runs with --allow-file-access-from-files) and the
// Google fonts from base.css (needs network).
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [, , htmlArg, outArg, w = "1600", h = "1000", q = "86"] = process.argv;
if (!htmlArg || !outArg) {
  console.error("usage: node render.mjs <page.html> <out.webp> [width] [height] [quality]");
  process.exit(1);
}

const html = resolve(htmlArg);
const out = resolve(outArg);
const work = join(tmpdir(), "pictoreka-blog-render", String(process.pid));
mkdirSync(work, { recursive: true });
const png = join(work, "shot.png");

const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const r = spawnSync(
  edge,
  [
    "--headless=new",
    "--disable-gpu",
    "--allow-file-access-from-files",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--virtual-time-budget=20000",
    `--user-data-dir=${join(work, "profile")}`,
    `--window-size=${w},${h}`,
    `--screenshot=${png}`,
    pathToFileURL(html).href,
  ],
  { stdio: "ignore", timeout: 90000 },
);
// msedge.exe may hand the job to another process and return early: wait for the file.
const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
for (let t = 0; t < 120 && !existsSync(png); t++) sleep(500);
sleep(500);
if (!existsSync(png)) {
  console.error("Edge did not produce a screenshot", r.error ?? r.status);
  process.exit(1);
}

const py = spawnSync(
  "python",
  [
    "-c",
    "import sys; from PIL import Image; im=Image.open(sys.argv[1]).convert('RGB'); im.save(sys.argv[2],'WEBP',quality=int(sys.argv[3]),method=6); print(im.size)",
    png,
    out,
    q,
  ],
  { encoding: "utf8" },
);
if (py.status !== 0) {
  console.error(py.stderr);
  process.exit(1);
}
rmSync(work, { recursive: true, force: true });
console.log(`${out} ${py.stdout.trim()}`);
