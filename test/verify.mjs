// Gate checks for the fried rice entry (run from the repo root):
//   node test/verify.mjs
// Runs main.ts into a temp output dir and checks the result against the
// bounty gate: UTF-8 text of 1 to 1000 characters, not only white space,
// plus the brief's own rules: exact amounts for sauce, protein, vegetables,
// egg and aromatics; steps with times and heat levels; two variation ideas;
// three tips for grains that stay separate, smoky and never soggy.

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const NODE = process.env.MAKEFUN_NODE ?? "node";
const outDir = mkdtempSync(join(tmpdir(), "rice-verify-"));
try {
  execFileSync(NODE, ["main.ts"], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  const buf = readFileSync(join(outDir, "entry.txt"));
  const text = buf.toString("utf8");
  // Round-trip check: the bytes must be valid UTF-8 (no replacement chars
  // introduced by decoding).
  if (Buffer.from(text, "utf8").equals(buf) === false) {
    throw new Error("entry.txt is not valid UTF-8");
  }
  const checks = [
    ["length 1-1000 chars", text.length >= 1 && text.length <= 1000, `${text.length} chars, ${buf.length} bytes`],
    ["not only whitespace", text.trim().length > 0, ""],
    ["names the sauce amounts", /1 tbsp soy sauce, 1 tsp oyster sauce/.test(text), ""],
    ["names the protein amount", /150g prawns/.test(text), ""],
    ["names the vegetables", /100g peas/.test(text), ""],
    ["names the egg amount", /2 eggs/.test(text), ""],
    ["names the aromatics", /3 garlic cloves/.test(text) && /2 spring onions/.test(text), ""],
    ["steps give times", /1 minute/.test(text) && /30 seconds/.test(text) && /2 minutes/.test(text), ""],
    ["steps give heat levels", /medium heat/.test(text) && /high heat/.test(text), ""],
    ["two variation ideas", /Swap prawns for/.test(text) && /swap chilli crunch for/.test(text), ""],
    ["three tips: separate, smoky, never soggy", /separate/.test(text) && /smokes/.test(text) && /never crowd it/.test(text), ""],
    ["inventive upgrade, not soy-and-egg", /salted egg yolk/.test(text) && /brown butter/.test(text), ""],
  ];
  let failed = 0;
  for (const [name, ok, detail] of checks) {
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` (${detail})` : ""}`);
    if (!ok) failed++;
  }
  // Determinism: a second run must write byte-identical output.
  const outDir2 = mkdtempSync(join(tmpdir(), "rice-verify-"));
  execFileSync(NODE, ["main.ts"], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir2 },
    stdio: "pipe",
  });
  const same = readFileSync(join(outDir, "entry.txt")).equals(
    readFileSync(join(outDir2, "entry.txt")),
  );
  console.log(`${same ? "PASS" : "FAIL"}  deterministic (byte-identical rerun)`);
  if (!same) failed++;
  rmSync(outDir2, { recursive: true, force: true });
  if (failed > 0) {
    console.error(`${failed} check(s) failed`);
    process.exit(1);
  }
  console.log("all checks passed");
} finally {
  rmSync(outDir, { recursive: true, force: true });
}
