import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { add } from "./add.js";

describe("add", () => {
  it("adds two positive integers", () => {
    assert.equal(add(2, 3), 5);
  });

  it("adds negative integers", () => {
    assert.equal(add(-4, -6), -10);
  });

  it("adds zero", () => {
    assert.equal(add(7, 0), 7);
  });

  it("rejects non-integers", () => {
    assert.throws(() => add(1.5, 2), TypeError);
    assert.throws(() => add(1, "2"), TypeError);
  });
});
