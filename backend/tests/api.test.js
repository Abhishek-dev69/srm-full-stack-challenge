const request = require("supertest");

const app = require("../src/app");
const { INVALID_BODY_MESSAGE } = require("../src/utils/validators");

describe("BFHL API", () => {
  it("returns service health", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  it("returns hierarchy data for a valid request", async () => {
    const response = await request(app).post("/bfhl").send({
      data: ["A->B", "A->C", "B->D"],
    });

    expect(response.statusCode).toBe(200);
    expect(response.body.invalid_entries).toEqual([]);
    expect(response.body.summary).toEqual({
      total_trees: 1,
      total_cycles: 0,
      largest_tree_root: "A",
    });
  });

  it("rejects malformed request bodies", async () => {
    const response = await request(app).post("/bfhl").send({
      data: "A->B",
    });

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({
      success: false,
      error: INVALID_BODY_MESSAGE,
    });
  });

  it("rejects non-string data entries", async () => {
    const response = await request(app).post("/bfhl").send({
      data: ["A->B", 123, null, true],
    });

    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe(INVALID_BODY_MESSAGE);
  });

  it("returns a JSON error for invalid JSON payloads", async () => {
    const response = await request(app)
      .post("/bfhl")
      .set("Content-Type", "application/json")
      .send('{"data": ["A->B"');

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({
      success: false,
      error: "Invalid JSON payload.",
    });
  });

  it("returns JSON for unsupported methods", async () => {
    const response = await request(app).get("/bfhl");

    expect(response.statusCode).toBe(405);
    expect(response.body).toEqual({
      success: false,
      error: "Method GET not allowed on /bfhl.",
    });
  });
});
