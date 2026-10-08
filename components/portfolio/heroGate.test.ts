import assert from "node:assert/strict";
import { test } from "node:test";
import { canLoadHeroCanvas } from "./heroGate.ts";

test("loads the canvas only on a wide screen without reduced motion", () => {
	assert.equal(canLoadHeroCanvas(true, false), true);
	assert.equal(canLoadHeroCanvas(false, false), false);
	assert.equal(canLoadHeroCanvas(true, true), false);
	assert.equal(canLoadHeroCanvas(false, true), false);
});
