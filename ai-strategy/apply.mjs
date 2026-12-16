import { readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const bundlePath = `${root}assets/ai-CTuJcFfW.js`;
const strategyPath = `${root}ai-strategy/strategy-layer.js`;
const marker = "/* __TANK_FORT_AI_STRATEGY_LAYER__ */";

let bundle = await readFile(bundlePath, "utf8");
if (bundle.includes(marker)) {
  bundle = execFileSync("git", ["show", "HEAD:assets/ai-CTuJcFfW.js"], {
    cwd: root,
    encoding: "utf8",
    windowsHide: true,
  });
}

const hardFixes = [
  [
    "}else r.speed=0;r.cool=Math.max(0,r.cool-n)",
    "}else if(r.frozen<=0)Wa(e,r,l,n,M);else r.speed=0;r.cool=Math.max(0,r.cool-n)",
  ],
  ["r.fireHeld=r.frozen>0||c?l.fire:f", "r.fireHeld=r.frozen>0||c?!1:f"],
];
for (const [from, to] of hardFixes) {
  if (bundle.split(from).length !== 2) {
    throw new Error(`Expected exactly one freeze-recovery patch target: ${from}`);
  }
  bundle = bundle.replace(from, to);
}

const renames = [
  ["function Ui(e,t){", "function UiLegacy(e,t){"],
  ["function un(e,t){", "function unLegacy(e,t){"],
  ["function Qa(e,t){", "function QaOld(e,t){"],
];

for (const [from, to] of renames) {
  if (bundle.split(from).length !== 2) {
    throw new Error(`Expected exactly one bundle definition for ${from}`);
  }
  bundle = bundle.replace(from, to);
}

const legacyEntry = `
/* __TANK_FORT_AI_STRATEGY_LAYER__ entry points */
function Qa(e,t){return __tfaiApply(e,t,QaOld(e,t))}
function un(e,t){return __tfaiApply(e,t,unLegacy(e,t))}
function Ui(e,t){return __tfaiApply(e,t,UiLegacy(e,t))}
`;

const strategy = await readFile(strategyPath, "utf8");
await writeFile(bundlePath, `${bundle}\n${legacyEntry}\n${strategy}`, "utf8");
console.log(`Applied tactical AI layer to ${bundlePath}`);
