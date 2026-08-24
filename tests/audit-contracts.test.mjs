import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");

test("audit recognizes checkout with no authentication gate as guest checkout", () => {
  const output = execFileSync(process.execPath, ["audit-full.cjs"], {
    cwd: root,
    encoding: "utf8",
  });

  assert.match(output, /Guest checkout:\s+true/);
});
