/** Draws docs/contributors.svg from the Git history. Run: node docs/contributors.mjs */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// Merges and automatic dependency updates are not counted. Names are unified by .mailmap.
const people = git("shortlog", "-sn", "--no-merges", "HEAD")
  .split("\n")
  .map((line) => line.trim().split("\t"))
  .map(([count, name]) => ({ name, count: Number(count) }))
  .filter(({ name }) => !name.includes("[bot]"));

const date = git("log", "-1", "--format=%cd", "--date=format:%Y-%m-%d");
const total = people.reduce((sum, person) => sum + person.count, 0);
const max = Math.max(...people.map((person) => person.count));
const [width, row, top, left, bar] = [720, 40, 84, 210, 430];
const height = top + people.length * row + 16;

const rows = people
  .map(({ name, count }, i) => {
    const y = top + i * row;
    const w = Math.max(4, Math.round((count / max) * bar));
    return `  <text x="${left - 16}" y="${y + 17}" text-anchor="end" fill="#fff">${escape(name)}</text>
  <rect x="${left}" y="${y}" width="${w}" height="24" rx="4" fill="#ffb800"/>
  <text x="${left + w + 10}" y="${y + 17}" fill="#c9c9d1" font-weight="600">${count}</text>`;
  })
  .join("\n");

writeFileSync(
  new URL("./contributors.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="15" role="img" aria-label="Commits per contributor: ${escape(people.map((p) => `${p.name} ${p.count}`).join(", "))}">
  <rect width="${width}" height="${height}" rx="12" fill="#0b0b10"/>
  <text x="24" y="36" fill="#fff" font-size="18" font-weight="700">Commits per contributor</text>
  <text x="24" y="58" fill="#a3a3ae" font-size="13">${total} commits, merges excluded, as of ${date}</text>
${rows}
</svg>
`
);
console.log(people, total);
