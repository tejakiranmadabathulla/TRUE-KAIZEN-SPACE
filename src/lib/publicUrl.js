/** Prefix a public-folder path with Vite's base, so GitHub Pages project sites resolve assets. */
export function publicUrl(path) {
  const base = import.meta.env.BASE_URL || "/";
  const normalized = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${normalized}`;
}
