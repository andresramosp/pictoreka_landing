/**
 * Every screenshot and video the landing needs, by key.
 *
 * Captures are taken on the Pictoreka demo account. Drop the file into
 * app/assets/shots/ with the name given here and it shows up on every page
 * that uses the key; until then <ShotFrame shot="key"> draws a marked
 * placeholder with this description. docs/landing-capturas.md lists the
 * same inventory for whoever takes the captures.
 *
 * Each part of the landing keeps its keys in its own file next to this one
 * (home.ts, search.ts…); keys must be unique across files.
 */

export interface ShotSpec {
  /** File name inside app/assets/shots/ (webp/png/jpg or mp4/webm). */
  file: string;
  /** What the capture must show. Shown on the placeholder. */
  what: string;
  /** Window-bar caption, e.g. "Pictoreka — Library". */
  label?: string;
  /** Suggested aspect ratio of the capture. */
  ratio?: string;
  /** Key of an image shot shown in its place while this file does not exist yet. */
  fallback?: string;
  /** Exact aspect ratio of the file when it is not 16 / 10; the frame takes it instead of cropping. */
  frame?: string;
}

// Every *.ts next to this file default-exports a group of shots.
const groups = import.meta.glob(["./*.ts", "!./index.ts"], { eager: true, import: "default" }) as Record<
  string,
  Record<string, ShotSpec>
>;

export const SHOTS: Record<string, ShotSpec> = Object.assign({}, ...Object.values(groups));

export type ShotKey = string;

// Files present in app/assets/shots/ (resolved at build time).
const files = import.meta.glob("../../assets/shots/*.{webp,png,jpg,jpeg,mp4,webm}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const urlByName: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!, url]),
);

export function shotUrl(key: ShotKey | string): string | null {
  const spec = SHOTS[key];
  if (!spec) return null;
  return urlByName[spec.file] ?? null;
}

export function shotSpec(key: ShotKey | string): ShotSpec | null {
  return SHOTS[key] ?? null;
}

export function isVideo(file: string) {
  return /\.(mp4|webm)$/i.test(file);
}
