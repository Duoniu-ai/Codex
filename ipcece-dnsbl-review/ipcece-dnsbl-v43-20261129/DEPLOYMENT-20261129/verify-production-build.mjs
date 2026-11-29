import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TraceMap, originalPositionFor } from "@jridgewell/trace-mapping";

const evidenceDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(evidenceDir, "..");
const buildDir = path.resolve(process.argv[2] || path.join(evidenceDir, "build"));
const bundlePath = path.join(buildDir, "_worker.js");
const mapPath = path.join(buildDir, "_worker.js.map");

const expectedInputs = {
  "_worker.js": "988c751041b92ee5ab48832ad0563507375d312029b28a6a02ce5a340875c652",
  "lib/ip-cache.js": "28b73d797f9ea05ddd679bb909e10aacbfd06d498a3cd6d7d651580440af7ae1",
};

const sha256 = (value) =>
  crypto.createHash("sha256").update(value).digest("hex");

for (const [file, expected] of Object.entries(expectedInputs)) {
  const actual = sha256(fs.readFileSync(path.join(root, file)));
  if (actual !== expected) {
    throw new Error(`Input hash mismatch: ${file}`);
  }
  console.log(`PASS final input ${file} ${actual}`);
}

const bundle = fs.readFileSync(bundlePath, "utf8");
const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));

if (!bundle.endsWith("//# sourceMappingURL=_worker.js.map\n")) {
  throw new Error("sourceMappingURL is not the final bundle line");
}
if (map.version !== 3) {
  throw new Error(`Unexpected source map version: ${map.version}`);
}
if (!Array.isArray(map.sourcesContent) || map.sourcesContent.length !== map.sources.length) {
  throw new Error("sourcesContent does not match sources");
}
if (map.sourcesContent.some((content) => typeof content !== "string")) {
  throw new Error("A sourcesContent entry is missing");
}
if (typeof map.mappings !== "string" || map.mappings.length === 0) {
  throw new Error("Mappings are empty");
}

console.log(
  `PASS source map version=${map.version} sources=${map.sources.length} ` +
    `sourcesContent=${map.sourcesContent.length} mappings=${map.mappings.length}`,
);
console.log("PASS bundle ends with //# sourceMappingURL=_worker.js.map");

for (const [file, expected] of Object.entries(expectedInputs)) {
  const normalizedFile = file.replace("./", "");
  const sourceIndex = map.sources.findIndex(
    (source) =>
      source === normalizedFile || source.endsWith(`/${normalizedFile}`),
  );
  if (sourceIndex < 0) {
    throw new Error(`Source map does not contain ${file}`);
  }
  const embedded = sha256(map.sourcesContent[sourceIndex]);
  if (embedded !== expected) {
    throw new Error(
      `Embedded source hash mismatch for ${file}: ${embedded}`,
    );
  }
  console.log(`PASS embedded final source ${file} ${embedded}`);
}

const tracer = new TraceMap(map);
for (const needle of [
  "answer?.type !== 1",
  "cacheable && valueTtlSeconds > 0",
]) {
  const offset = bundle.indexOf(needle);
  if (offset < 0) {
    throw new Error(`Bundle is missing: ${needle}`);
  }
  const before = bundle.slice(0, offset);
  const line = before.split("\n").length;
  const column = offset - before.lastIndexOf("\n") - 1;
  const original = originalPositionFor(tracer, { line, column });

  if (
    needle === "answer?.type !== 1" &&
    !(original.source?.endsWith("_worker.js") && original.line === 388)
  ) {
    throw new Error(
      `RR type fix traced to unexpected source: ${JSON.stringify(original)}`,
    );
  }
  if (
    needle === "cacheable && valueTtlSeconds > 0" &&
    !(
      original.source?.endsWith("lib/ip-cache.js") &&
      original.line === 225
    )
  ) {
    throw new Error(
      `Zero TTL fix traced to unexpected source: ${JSON.stringify(original)}`,
    );
  }
  console.log(
    `PASS bundle contains and traces ${needle} at bundle ${line}:${column} ` +
      `-> ${original.source}:${original.line}:${original.column}`,
  );
}

console.log(
  "RESULT=PASS fresh production build contains the final source and both V43 DNSBL fixes",
);
