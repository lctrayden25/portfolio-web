import assert from "node:assert/strict";
import { test } from "node:test";
import {
	isRenderableImageSrc,
	splitLines,
	toPublicProjects,
} from "./publicProject.ts";

test("keeps published project fields and drops malformed rows", () => {
	const projects = toPublicProjects([
		{
			_id: "abc",
			name: "Ephmall",
			imageSrc: "https://example.com/eph.png",
			tags: "PHP\nMySQL",
			descriptions: "One\nTwo",
		},
		{ name: "Missing id" },
		null,
	]);

	assert.deepEqual(projects, [
		{
			_id: "abc",
			name: "Ephmall",
			imageSrc: "https://example.com/eph.png",
			tags: "PHP\nMySQL",
			descriptions: "One\nTwo",
		},
	]);
});

test("returns an empty list for a failed fetch", () => {
	assert.deepEqual(toPublicProjects(undefined), []);
	assert.deepEqual(toPublicProjects({ error: true }), []);
});

test("splits on newlines and ignores blank lines", () => {
	assert.deepEqual(splitLines("PHP\n\nMySQL\n"), ["PHP", "MySQL"]);
});

test("accepts only root-relative and https image sources", () => {
	assert.equal(isRenderableImageSrc("/images/eph.png"), true);
	assert.equal(isRenderableImageSrc("https://example.com/eph.png"), true);
	assert.equal(isRenderableImageSrc("http://example.com/eph.png"), false);
	assert.equal(isRenderableImageSrc("//evil.example/x.png"), false);
	assert.equal(isRenderableImageSrc(""), false);
});
