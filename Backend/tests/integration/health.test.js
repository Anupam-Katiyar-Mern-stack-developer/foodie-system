
import request from "supertest";
import app from "../../app.js";

describe("Health API Integration Test", () => {
  test("should return 200 when API is running", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "Foodie API is running",
    });
  });
});
