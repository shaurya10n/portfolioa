/*
 * Theme tokens live in three places and silently drift if edited in one:
 *   1. :root in app/globals.css        (fallback / pre-hydration, mirrors DARK)
 *   2. darkVars/lightVars in app/components/ThemeProvider.tsx
 *   3. the anti-FOUC script string in app/layout.tsx
 * Run: node scripts/check-theme-drift.mjs
 */
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

/** Pull `"--key": "value"` pairs out of a named JS object literal. */
function jsObject(source, name) {
  const start = source.indexOf(name);
  if (start === -1) throw new Error(`could not find object "${name}"`);
  const open = source.indexOf("{", start);
  const close = source.indexOf("};", open);
  const body = source.slice(open, close);
  const out = {};
  for (const [, k, v] of body.matchAll(/"(--[\w-]+)":\s*"([^"]+)"/g)) out[k] = v;
  return out;
}

/** Pull `--key: value;` pairs out of the first :root block in a stylesheet. */
function cssRoot(source) {
  const open = source.indexOf(":root {");
  const close = source.indexOf("\n}", open);
  const body = source.slice(open, close);
  const out = {};
  for (const [, k, v] of body.matchAll(/(--[\w-]+):\s*([^;]+);/g)) out[k] = v.trim();
  return out;
}

const themeProvider = read("app/components/ThemeProvider.tsx");
const layout = read("app/layout.tsx");
const globals = read("app/globals.css");

const sources = {
  dark: {
    "ThemeProvider.tsx darkVars": jsObject(themeProvider, "darkVars"),
    "layout.tsx script dark": jsObject(layout, "const dark ="),
    "globals.css :root": cssRoot(globals),
  },
  light: {
    "ThemeProvider.tsx lightVars": jsObject(themeProvider, "lightVars"),
    "layout.tsx script light": jsObject(layout, "const light ="),
  },
};

let failed = false;

for (const [theme, group] of Object.entries(sources)) {
  const names = Object.keys(group);
  const [refName, ...rest] = names;
  const ref = group[refName];
  const refKeys = Object.keys(ref).sort();

  for (const name of rest) {
    const other = group[name];
    // globals.css :root carries extra non-color tokens (--radius); compare the
    // intersection against the reference map's keys only.
    for (const key of refKeys) {
      if (!(key in other)) {
        console.error(`MISSING  [${theme}] ${key} absent from ${name}`);
        failed = true;
      } else if (other[key] !== ref[key]) {
        console.error(
          `DRIFT    [${theme}] ${key}\n           ${refName}: ${ref[key]}\n           ${name}: ${other[key]}`
        );
        failed = true;
      }
    }
  }
  console.log(`${theme.padEnd(5)} — ${refKeys.length} tokens across ${names.length} source(s)`);
}

if (failed) {
  console.error("\nTheme tokens have drifted.");
  process.exit(1);
}
console.log("All theme token sources agree.");
