const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const directory = path.join(__dirname, "../../governor-center");
const read = name => fs.readFileSync(path.join(directory, name), "utf8");
const page = read("index.html");
const scriptPath = page.match(/<script src="(app-v\d+\.js)(?:\?[^"]*)?"[^>]*><\/script>/)?.[1];
assert.ok(scriptPath, "Governor Center must load a versioned app script");
const app = read(scriptPath);
const metadata = JSON.parse(read("data/metadata.json"));
assert.ok(Number(metadata.schema_version.split(".")[0]) >= 2);

const datasets = new Map(metadata.files.map(file => {
  assert.ok(app.includes(`fetchJson("data/${file}")`), `App must load ${file}`);
  const data = JSON.parse(read(`data/${file}`));
  return [data.dataset, data.levels];
}));

const gear = datasets.get("governor_gear");
assert.ok(gear.length >= 186);
assert.deepEqual(gear.slice(25, 31).map(row => row.step), [0, 1, 2, 3, 4, 0]);
assert.equal(gear[185].display_name, "Red T6 3★");

const charms = datasets.get("governor_charms");
assert.ok(charms.length >= 90);
assert.deepEqual(charms.slice(4, 10).map(row => row.level), [5, 5.1, 5.2, 5.3, 5.4, 6]);
assert.equal(charms[89].level, 22);

assert.match(page, /id="infusionPanel"/);
assert.match(page, /src="infusion\.js\?[^"]+"/);
assert.doesNotMatch(page, /id="infusionCap"/);
const infusion = require(path.join(directory, "infusion.js"));
assert.deepEqual(infusion.cost(0, 50), [1275000, 12750, 2550]);
assert.deepEqual(infusion.cost(0, 80), [5307500, 53075, 10615]);
assert.deepEqual(infusion.cost(0, 100), [20482500, 204825, 40965]);
assert.deepEqual(infusion.cost(79, 80), [350000, 3500, 700]);
assert.deepEqual(infusion.cost(40, 20), [0, 0, 0]);
assert.deepEqual(infusion.cost(50, 100), [19207500, 192075, 38415]);
assert.equal(infusion.label("ar", "infusionTab"), "الإشباع");
assert.match(infusion.label("ar", "infusionDesc"), /سمات/);
assert.match(page, /id="copyInfusion"/);
const copy = infusion.formatSummary(
  [{name: "Hood", current: 0, target: 50}, {name: "Ring", current: 0, target: 0}],
  [25000, 0, 0], key => ({infusionTab:"Gear Infusion",satin:"Satin",required:"Required",remaining:"Remaining"})[key] || key, "en"
);
assert.match(copy, /Hood: 0 → 50/);
assert.match(copy, /Satin: Required 1,275,000 \| Remaining 1,250,000/);
assert.doesNotMatch(copy, /Ring/);
const fullSet = infusion.totalCost(Array(6).fill({current: 0, target: 50}));
assert.deepEqual(fullSet, [7650000, 76500, 15300]);
assert.deepEqual(infusion.shortfall(fullSet, [1000000, 100000, 300]), [6650000, 0, 15000]);
for (const lang of ["en", "ar", "tr", "fr", "es", "de", "ko", "ja", "zh"]) {
  assert.notEqual(infusion.label(lang, "infusionTab"), "infusionTab");
}
