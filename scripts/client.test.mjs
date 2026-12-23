import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import * as zod from "zod";

test("the shipped client loads its schemas with DSH's shared Zod module", () => {
  const code = readFileSync(new URL("../lib/client.js", import.meta.url), "utf8");
  let plugin;
  const window = { __ModuleLoader__: { load(entry) { plugin = entry; } } };
  runInNewContext(code, { window });
  let requestedZod = false;
  const client = plugin.factory((name) => {
    if (name !== "zod") return {};
    requestedZod = true;
    return zod;
  });
  assert.equal(requestedZod, true);
  assert.equal(typeof client.apply, "function");
});
