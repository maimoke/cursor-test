import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { createApp } from "./app.js";

describe("app", () => {
  let server;
  let base;

  before(async () => {
    server = createApp();
    await new Promise((resolve) => server.listen(0, resolve));
    base = `http://localhost:${server.address().port}`;
  });

  after(() => server.close());

  it("serves the HTML page at /", async () => {
    const res = await fetch(`${base}/`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /text\/html/);
    assert.match(await res.text(), /<form id="add-form">/);
  });

  it("adds two integers", async () => {
    const res = await fetch(`${base}/api/add?a=2&b=-5`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { result: -3 });
  });

  it("rejects non-integers with 400", async () => {
    const res = await fetch(`${base}/api/add?a=1.5&b=2`);
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), { error: "Both arguments must be integers" });
  });

  it("rejects a missing or blank number instead of treating it as 0", async () => {
    for (const query of ["a=1", "a=1&b=", "a=%20&b=2"]) {
      const res = await fetch(`${base}/api/add?${query}`);
      assert.equal(res.status, 400, query);
    }
  });

  it("returns 404 for unknown paths", async () => {
    const res = await fetch(`${base}/nope`);
    assert.equal(res.status, 404);
  });
});
