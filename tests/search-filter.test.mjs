import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import ts from "typescript";

function loadTsModule(file) {
  const source = fs.readFileSync(file, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;

  const module = { exports: {} };
  const fn = new Function("module", "exports", output);
  fn(module, module.exports);
  return module.exports;
}

const { buildProductSearchFilter } = loadTsModule(
  path.join(process.cwd(), "src/lib/postgrestFilter.ts")
);

test("buildProductSearchFilter removes PostgREST OR control characters", () => {
  assert.equal(
    buildProductSearchFilter("kopi, susu (premium)."),
    "name.ilike.%kopi susu premium%,brand.ilike.%kopi susu premium%,short_desc.ilike.%kopi susu premium%"
  );
});

test("buildProductSearchFilter ignores blank or fully stripped searches", () => {
  assert.equal(buildProductSearchFilter("   "), null);
  assert.equal(buildProductSearchFilter(",,,((()))..."), null);
});
