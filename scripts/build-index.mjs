import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const COLLECTIONS = { icons: 0, illustrations: 1, flags: 2 };
const TYPES = ["icon", "illustration", "flag"];
const flagNamesPath = join(root, "flags", "country-names.json");
const flagNames = existsSync(flagNamesPath) ? JSON.parse(readFileSync(flagNamesPath, "utf8")) : {};

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith(".")) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (name.toLowerCase().endsWith(".svg")) files.push(full);
  }
  return files;
}

function normalizeKeywords(text) {
  const words = text
    .toLowerCase()
    .replace(/…/g, " ")
    .split(",")
    .map((part) => part.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  return [...new Set(words)].join(" ");
}

const packs = [];
const packIndex = new Map();
const entries = [];
const vocab = new Set();

function addToVocab(text) {
  for (const word of text.toLowerCase().split(/[^a-z0-9]+/)) {
    if (word.length >= 3) vocab.add(word);
  }
}

for (const [collection, typeIdx] of Object.entries(COLLECTIONS)) {
  const collectionDir = join(root, collection);
  if (!existsSync(collectionDir)) continue;
  for (const file of walk(collectionDir).sort()) {
    const path = relative(root, file).split(sep).join("/");
    const parts = path.split("/");
    const packName = parts[1];
    const key = `${typeIdx}:${packName}`;
    let idx = packIndex.get(key);
    if (idx === undefined) {
      idx = packs.length;
      packIndex.set(key, idx);
      packs.push({ name: packName, type: TYPES[typeIdx], count: 0, categories: {} });
    }
    const pack = packs[idx];
    pack.count++;
    const category = parts.length > 3 ? parts.slice(2, -1).join("/") : "";
    if (category) pack.categories[category] = (pack.categories[category] || 0) + 1;

    const base = parts[parts.length - 1].replace(/\.svg$/i, "");
    let name = base.replace(/\s+/g, " ").trim();
    let keywords = "";
    const sepIdx = base.indexOf(" _ ");
    if (sepIdx !== -1) {
      name = base.slice(0, sepIdx).replace(/\s+/g, " ").trim();
      keywords = normalizeKeywords(base.slice(sepIdx + 3));
    } else if (typeIdx === 1 && base.includes("_")) {
      const underscore = base.indexOf("_");
      name = base.slice(0, underscore).replace(/[.\s]+$/, "").trim();
      keywords = normalizeKeywords(base.slice(underscore + 1));
    } else if (typeIdx === 0) {
      name = base.replace(/-/g, " ");
    } else if (typeIdx === 2) {
      name = flagNames[base] || base.toUpperCase();
      keywords = base;
    }

    addToVocab(name);
    addToVocab(keywords);
    addToVocab(packName);
    entries.push([path, idx, typeIdx, name, keywords]);
  }
}

const outDir = join(root, "public", "api", "data");
mkdirSync(outDir, { recursive: true });
const index = { version: 1, packs, entries };
const json = JSON.stringify(index);
writeFileSync(join(outDir, "index.json"), json);

const vocabJson = JSON.stringify([...vocab].sort());
writeFileSync(join(outDir, "vocab.json"), vocabJson);

const sizeMb = (Buffer.byteLength(json) / 1024 / 1024).toFixed(2);
console.log(`Indexed ${entries.length} SVGs across ${packs.length} packs -> public/api/data/index.json (${sizeMb} MB)`);
console.log(`Vocabulary: ${vocab.size} words -> public/api/data/vocab.json`);
for (const pack of packs) {
  console.log(`  ${pack.type.padEnd(12)} ${pack.name.padEnd(40)} ${pack.count}`);
}
