const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const app = fs.readFileSync(path.join(__dirname, "../../gold-calculator/app-final-v18.js"), "utf8");
const levels = ["Base", "30-1", "TG1", "TG2"];
const option = (label, value) => ({label, value});
const plannerCurrent = {value: "TG1"};
const plannerTarget = {
  value: "TG1",
  options: [option("TG1", "TG1")],
  remove(index) { this.options.splice(index, 1); },
  add(value) { this.options.push(value); }
};
const context = vm.createContext({
  plannerLevels: levels,
  displayLevel: level => level,
  Option: function Option(label, value) { return option(label, value); },
  document: {getElementById: id => ({plannerCurrent, plannerTarget})[id]}
});
vm.runInContext('let previousPlannerLevel="Base";', context);
for (const name of ["targetAllowed", "targetAfterCurrentChange", "refreshPlannerTargetOptions"]) {
  const declaration = app.match(new RegExp("function " + name + "\\([\\s\\S]*?\\n\\}"));
  assert.ok(declaration, name);
  vm.runInContext(declaration[0], context);
}
assert.equal(context.targetAllowed(levels, "Base", "Base"), true);
assert.equal(context.targetAllowed(levels, "TG1", "TG1"), true);
assert.equal(context.targetAllowed(levels, "TG1", "30-1"), false);
assert.equal(context.targetAllowed(levels, "TG1", ""), false);
context.refreshPlannerTargetOptions();
assert.deepEqual(plannerTarget.options.map(x => x.value), ["", "TG1", "TG2"]);
assert.equal(plannerTarget.value, "TG1");
plannerCurrent.value = "TG2";
context.refreshPlannerTargetOptions();
assert.deepEqual(plannerTarget.options.map(x => x.value), ["", "TG2"]);
assert.equal(plannerTarget.value, "");
assert.equal(context.targetAfterCurrentChange(levels, "TG1", "", "Base"), "TG1");
assert.equal(context.targetAfterCurrentChange(levels, "TG2", "TG1", "TG1"), "TG2");
assert.equal(context.targetAfterCurrentChange(levels, "TG1", "TG2", "30-1"), "TG2");
assert.equal(context.targetAfterCurrentChange(levels, "TG1", "", "TG2"), "");
plannerCurrent.value = "30-1";
context.refreshPlannerTargetOptions();
plannerCurrent.value = "TG1";
context.refreshPlannerTargetOptions(true);
assert.equal(plannerTarget.value, "TG1");
plannerTarget.value = "TG2";
plannerCurrent.value = "30-1";
context.refreshPlannerTargetOptions(true);
assert.equal(plannerTarget.value, "TG2");
assert.match(app, /if\(start<0\|\|end<=start\) return;/);
