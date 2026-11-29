import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const evidenceDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(evidenceDir, "..");
const read = (relativePath) =>
  fs.readFileSync(path.join(evidenceDir, relativePath), "utf8");
const readJson = (relativePath) => JSON.parse(read(relativePath));
const sha256 = (value) =>
  crypto.createHash("sha256").update(value).digest("hex");
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const expectedVersion = "1529282c-e9b0-4be0-bc29-b4b75673e7db";
const expectedDeployment = "e7a160dc-b868-47cf-9f9f-503058c6cad3";
const previousVersion = "56c1bf03-41fd-479f-9159-5739d00565e6";

const expectedSources = {
  "_worker.js": "988c751041b92ee5ab48832ad0563507375d312029b28a6a02ce5a340875c652",
  "lib/ip-cache.js": "28b73d797f9ea05ddd679bb909e10aacbfd06d498a3cd6d7d651580440af7ae1",
};

for (const [file, expected] of Object.entries(expectedSources)) {
  const actual = sha256(fs.readFileSync(path.join(root, file)));
  assert(actual === expected, `Final source hash mismatch: ${file}`);
  console.log(`PASS source hash ${file} ${actual}`);
}

const productionConfig = read("preflight/wrangler.production.snapshot.jsonc");
assert(
  productionConfig.includes('"name": "ipcece-api"'),
  "Production config Worker name mismatch",
);
assert(
  productionConfig.includes('"ENVIRONMENT": "production"'),
  "Production environment marker missing",
);
assert(
  productionConfig.includes('"pattern": "api.ipcece.com"'),
  "Production custom-domain route missing",
);
assert(
  !/"name":\s*"[^"]*(?:review|candidate)[^"]*"/i.test(productionConfig),
  "Production config contains a review/candidate target",
);
assert(
  !fs.existsSync(path.join(root, ".wrangler/deploy/config.json")),
  "Generated Wrangler deployment config redirect is present",
);
console.log("PASS production config target ipcece-api / api.ipcece.com / production");

assert(read("preflight/syntax-check.exit-code").trim() === "0", "Syntax check failed");
const testsLog = read("preflight/dnsbl-tests.log");
assert(
  testsLog.includes("tests 21") &&
    testsLog.includes("pass 21") &&
    testsLog.includes("fail 0"),
  "DNSBL test evidence is not 21/21",
);
console.log("PASS final source syntax and DNSBL tests 21/21");

assert(read("preflight/dry-run.exit-code").trim() === "0", "Production dry-run failed");
assert(
  read("preflight/build-verification.log").includes("RESULT=PASS"),
  "Fresh build verification did not pass",
);
console.log("PASS fresh production dry-run build and source-map trace");

assert(read("deploy.exit-code").trim() === "0", "Deployment exit code was not zero");
const deployLog = read("deploy.log");
assert(deployLog.includes("Current Version ID: " + expectedVersion), "Deploy log version mismatch");
assert(deployLog.includes("api.ipcece.com (custom domain)"), "Deploy log route mismatch");
console.log(`PASS deployment command exit 0 and Cloudflare version ${expectedVersion}`);

const deploymentStatus = readJson("postflight/deployment-status.json");
assert(deploymentStatus.id === expectedDeployment, "Deployment ID mismatch");
assert(
  deploymentStatus.versions.length === 1 &&
    deploymentStatus.versions[0].version_id === expectedVersion &&
    deploymentStatus.versions[0].percentage === 100,
  "New version is not the sole 100% production version",
);
console.log(`PASS deployment ${expectedDeployment} routes 100% to ${expectedVersion}`);

const finalDeploymentStatus = readJson(
  "postflight/final-deployment-status.json",
);
assert(
  finalDeploymentStatus.id === expectedDeployment &&
    finalDeploymentStatus.versions.length === 1 &&
    finalDeploymentStatus.versions[0].version_id === expectedVersion &&
    finalDeploymentStatus.versions[0].percentage === 100,
  "Final fresh deployment status is not the expected 100% version",
);
console.log("PASS final fresh Cloudflare status still routes 100% to the new version");

const deployments = readJson("postflight/deployments-list.json");
const latestDeployment = deployments.find(
  (deployment) => deployment.id === expectedDeployment,
);
assert(latestDeployment, "New deployment is absent from deployment history");
console.log("PASS new deployment appears in Cloudflare deployment history");

const versionView = readJson("postflight/version-view.json");
assert(versionView.id === expectedVersion, "Version metadata ID mismatch");
assert(
  versionView.annotations["workers/tag"] === "ipcece-dnsbl-v43-20261129",
  "Version tag mismatch",
);
assert(
  versionView.resources.script_runtime.compatibility_date === "2026-10-23",
  "Compatibility date mismatch",
);
const bindingNames = versionView.resources.bindings.map((binding) => binding.name).sort();
assert(!bindingNames.includes("IP_CACHE_VERSION"), "IP_CACHE_VERSION was overridden");
console.log(`PASS deployed bindings unchanged in scope: ${bindingNames.join(", ")}`);

const previousView = readJson("preflight/previous-version-view.json");
assert(previousView.id === previousVersion, "Previous production version metadata mismatch");
const previousBindingNames = previousView.resources.bindings
  .map((binding) => binding.name)
  .sort();
assert(
  previousBindingNames.join("\n") === bindingNames.join("\n"),
  "Binding set changed across deployment",
);
console.log(
  `PASS binding set unchanged versus previous production ${previousVersion}`,
);

const parseHeaders = (relativePath) => {
  const headers = {};
  for (const line of read(relativePath).split(/\r?\n/)) {
    const match = /^([^:]+):\s*(.*)$/.exec(line);
    if (match) headers[match[1].toLowerCase()] = match[2];
  }
  return headers;
};

const blacklistFirstHeaders = parseHeaders(
  "postflight/blacklist-1.1.1.1-first.headers",
);
const blacklistSecondHeaders = parseHeaders(
  "postflight/blacklist-1.1.1.1-second.headers",
);
for (const headers of [blacklistFirstHeaders, blacklistSecondHeaders]) {
  assert(headers["x-ip-cache"] === "MISS", "Partial /blacklist unexpectedly cached");
  assert(headers["x-ip-cache-ttl"] === "0", "Partial /blacklist TTL is not zero");
}
console.log("PASS partial /blacklist remains MISS with TTL 0 on repeated request");

const blacklistUnknown = JSON.parse(read("postflight/blacklist-1.1.1.1-first.body"));
assert(blacklistUnknown.verdict === "unknown", "Unknown verdict regression");
assert(blacklistUnknown.complete === false, "Unknown result incorrectly complete");
assert(
  blacklistUnknown.clean === 3 &&
    blacklistUnknown.listed === 0 &&
    blacklistUnknown.unknown === 3,
  "Unknown aggregate counts mismatch",
);
console.log("PASS /blacklist aggregate unknown result and counts");

const finalSmokeHeaders = parseHeaders(
  "postflight/final-smoke-blacklist.headers",
);
const finalSmoke = JSON.parse(read("postflight/final-smoke-blacklist.body"));
assert(
  finalSmokeHeaders["x-ip-cache"] === "MISS" &&
    finalSmokeHeaders["x-ip-cache-ttl"] === "0" &&
    finalSmoke.verdict === "unknown" &&
    finalSmoke.unknown === 3 &&
    finalSmoke.complete === false,
  "Final fresh production smoke check failed",
);
console.log("PASS final fresh /blacklist smoke remains unknown, MISS, TTL 0");

const blacklistListed = JSON.parse(read("postflight/blacklist-127.0.0.2.body"));
assert(blacklistListed.verdict === "listed", "Listed verdict regression");
const sourceStates = new Set(
  blacklistListed.sources.map((source) => source.status),
);
for (const state of ["clean", "listed", "unknown"]) {
  assert(sourceStates.has(state), `Missing DNSBL source state: ${state}`);
}
console.log("PASS DNSBL source tri-state observed: clean, listed, unknown");

const fusionFirstHeaders = parseHeaders(
  "postflight/v2-ip-1.1.1.1-first.headers",
);
const fusionSecondHeaders = parseHeaders(
  "postflight/v2-ip-1.1.1.1-second.headers",
);
assert(
  fusionFirstHeaders["x-ip-cache"] === "MISS" &&
    fusionFirstHeaders["x-ip-cache-ttl"] === "3600" &&
    fusionFirstHeaders["x-ip-upstream-calls"] === "1",
  "Fusion first request cache behavior mismatch",
);
assert(
  fusionSecondHeaders["x-ip-cache"] === "HIT" &&
    fusionSecondHeaders["x-ip-cache-ttl"] === "3600" &&
    fusionSecondHeaders["x-ip-upstream-calls"] === "0",
  "Fusion second request did not hit the partial cache",
);
console.log("PASS partial fusion cache MISS 3600 -> HIT 3600, upstream 1 -> 0");

const fusionFirst = JSON.parse(read("postflight/v2-ip-1.1.1.1-first.body"));
const fusionSecond = JSON.parse(read("postflight/v2-ip-1.1.1.1-second.body"));
assert(
  fusionFirst.data.blacklist.verdict === "unknown" &&
    fusionSecond.data.blacklist.verdict === "unknown",
  "Fusion DNSBL tri-state regression",
);
console.log("PASS fusion DNSBL verdict remains unknown before and after cache hit");

assert(read("postflight/myip.status").trim() === "200", "/myip did not return HTTP 200");
console.log("PASS basic /myip endpoint returned HTTP 200");

console.log("RESULT=PASS IPCECE DNSBL V43 production deployment and read-only verification");
