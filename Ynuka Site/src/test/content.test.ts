import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import fr from "@/i18n/fr.json";
import en from "@/i18n/en.json";

const root = process.cwd();

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });

const flatten = (value: unknown, prefix = ""): string[] =>
  value !== null && typeof value === "object"
    ? Object.entries(value).flatMap(([key, child]) => flatten(child, prefix ? `${prefix}.${key}` : key))
    : [prefix];

const has = (tree: unknown, key: string) =>
  key.split(".").reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], tree) !== undefined;

const sources = walk(path.join(root, "src"))
  .filter((file) => /\.tsx?$/.test(file) && !file.includes(`${path.sep}test${path.sep}`))
  .map((file) => ({ file: path.relative(root, file), code: readFileSync(file, "utf8") }));

describe("traductions", () => {
  it("contient les mêmes clés en français et en anglais", () => {
    expect(flatten(en).sort()).toEqual(flatten(fr).sort());
  });

  it("définit chaque clé utilisée dans le code", () => {
    const missing = sources.flatMap(({ file, code }) =>
      [...code.matchAll(/\bt\(\s*["']([\w-]+(?:\.[\w-]+)+)["']\s*([,)])/g)]
        .filter(([, key]) => !has(fr, key) && !has(fr, `${key}_other`))
        .map(([, key]) => `${file}: ${key}`)
    );
    expect(missing).toEqual([]);
  });
});

describe("images", () => {
  const images = walk(path.join(root, "public")).filter((file) => /\.(jpe?g|png|webp|gif|svg)$/i.test(file));

  it("restent sous 500 Ko", () => {
    const heavy = images.filter((file) => statSync(file).size > 500 * 1024).map((file) => path.relative(root, file));
    expect(heavy).toEqual([]);
  });

  it("existent quand le code les cite", () => {
    const missing = sources.flatMap(({ file, code }) =>
      [...code.matchAll(/["'(](\/[\w./-]+\.(?:jpe?g|png|webp|gif|svg))["')]/gi)]
        .filter(([, url]) => !existsSync(path.join(root, "public", url)))
        .map(([, url]) => `${file}: ${url}`)
    );
    expect(missing).toEqual([]);
  });
});
