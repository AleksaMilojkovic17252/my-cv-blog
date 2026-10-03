import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

test("site builds without errors", () => {
	execFileSync("npm", ["run", "build"], { stdio: "inherit" });
});

test("built output contains the expected pages", () => {
	for (const page of ["dist/index.html"]) {
		assert.ok(existsSync(page), `${page} was not generated`);
		assert.match(readFileSync(page, "utf8"), /<title>.+<\/title>/);
	}
});
