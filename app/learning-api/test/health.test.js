const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../index");

test("GET /health returns a healthy status", async () => {
  const response = await request(app).get("/health");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: "ok" });
});

test("GET /version returns the application version", async () => {
  const response = await request(app).get("/version");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { name: "learning-api", version: "1.0.0" });
});
