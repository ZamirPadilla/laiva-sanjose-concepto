/**
 * Files in /public are served from the site root locally, but from a subfolder
 * on GitHub Pages (/laiva-sanjose-concepto). Next adds that prefix to <Link> and
 * its own assets; plain <img>, <video> and <use href> paths go through here.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE_PATH}${path}`;
