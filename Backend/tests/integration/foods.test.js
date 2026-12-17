import request from "supertest";
import { expect, jest } from "@jest/globals";

// 1. PostgreSQL mock
jest.unstable_mockModule("../../config/database.js", () => ({
  default: {
    query: jest.fn(),
  },
}));

// 2. Redis mock
jest.unstable_mockModule("../../config/redis.js", () => ({
  default: {
    get: jest.fn(),
    set: jest.fn(),
  },
}));

// 3. Mocks ke baad app aur dependencies import
const { default: app } = await import("../../app.js");

const { default: pool } = await import("../../config/database.js");

const { default: redisClient } = await import("../../config/redis.js");

// 4. Test setup
describe("GET /api/foods Integration Test", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

 
test("should return cached foods without querying PostgreSQL", async () => {
  const cachedResponse = {
    foods: [
      {
        name: "Paneer Pizza",
        slug: "paneer-pizza-123",
        price: "250",
        isVeg: true,
        isAvailable: true,
      },
    ],
    pagination: {
      page: 1,
      limit: 20,
      total: 1,
      totalPages: 1,
    },
  };

  // Redis version aur cached response
  redisClient.get
    .mockResolvedValueOnce("0")
    .mockResolvedValueOnce(JSON.stringify(cachedResponse));

  const response = await request(app)
    .get("/api/foods")
    .expect(200);

  expect(response.body.success).toBe(true);

  expect(response.body.data).toEqual(cachedResponse);

  // PostgreSQL call nahi honi chahiye
  expect(pool.query).not.toHaveBeenCalled();

  // Redis GET do baar call hoga
  expect(redisClient.get).toHaveBeenCalledTimes(2);

  // Cache HIT par Redis SET nahi hona chahiye
  expect(redisClient.set).not.toHaveBeenCalled();
});

});
