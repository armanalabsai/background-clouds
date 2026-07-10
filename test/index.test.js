import assert from "node:assert/strict";
import test from "node:test";
import { createCloudBackground, createCloudShape, seededRandom } from "../src/index.js";

test("seededRandom is deterministic for strings and numbers", () => {
  const first = seededRandom("site");
  const second = seededRandom("site");
  assert.deepEqual(
    Array.from({ length: 5 }, first),
    Array.from({ length: 5 }, second)
  );
  const other = seededRandom("other");
  assert.notDeepEqual(
    Array.from({ length: 5 }, seededRandom("site")),
    Array.from({ length: 5 }, other)
  );
});

test("createCloudShape creates drawable puffs and facets", () => {
  const shape = createCloudShape(seededRandom(42), 800, 240, 0.72);
  assert.ok(shape.puffs.length > 50);
  assert.ok(shape.facets.length > 20);
  assert.ok(shape.puffs.every(puff => puff.length >= 6));
  assert.ok(shape.facets.every(facet => facet.points.length >= 3));
});

test("createCloudBackground owns a canvas lifecycle", () => {
  const gradient = { addColorStop() {} };
  const context = {
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
    setTransform() {}, clearRect() {}, fillRect() {}, drawImage() {},
    beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() {}, stroke() {},
    save() {}, restore() {}, clip() {}
  };
  const canvas = { clientWidth: 800, clientHeight: 500, getContext: () => context };
  const previous = {
    document: globalThis.document,
    window: globalThis.window,
    ResizeObserver: globalThis.ResizeObserver
  };
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => context }) };
  globalThis.window = { devicePixelRatio: 1, matchMedia: () => ({ matches: true }) };
  globalThis.ResizeObserver = class { observe() {} disconnect() {} };

  try {
    const controller = createCloudBackground({ canvas, seed: "test", reducedMotion: true });
    assert.equal(controller.width, 800);
    assert.equal(controller.height, 500);
    assert.equal(controller.start(), controller);
    assert.equal(controller.stop(), controller);
    assert.equal(controller.setSeed("another"), controller);
    assert.equal(controller.destroy(), controller);
  } finally {
    globalThis.document = previous.document;
    globalThis.window = previous.window;
    globalThis.ResizeObserver = previous.ResizeObserver;
  }
});
