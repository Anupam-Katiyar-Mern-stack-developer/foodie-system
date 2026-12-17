
import { jest, describe, test, expect, beforeEach } from "@jest/globals";
import request from "supertest";



// Mock PostgreSQL pool
const mockPool = {
  query: jest.fn(),
};

// IMPORTANT:
// Is path ko apne Foodie Backend ke database.js ke
// correct relative path se replace karna hai.
jest.unstable_mockModule(
  "../../config/database.js",
  () => ({
    default: mockPool,
  })
);

// App ko mock ke baad import karna hai
const { default: app } = await import(
  "../../app.js"
);

describe("User Registration API", () => {
  beforeEach(() => {
    mockPool.query.mockReset();
  });

  test("should register a new user successfully", async () => {
    // 1. Email check: user does not exist
    mockPool.query
      .mockResolvedValueOnce({
        rows: [],
      })
      // 2. Insert query: return newly created user
      .mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            name: "Test User",
            email: "test@example.com",
            phone: null,
            avatar: null,
            email_verified: false,
            is_blocked: false,
          },
        ],
      });

    const response = await request(app)
      .post("/api/user/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe("test@example.com");
    expect(mockPool.query).toHaveBeenCalledTimes(2);
  });

  test("should return 400 when required fields are missing", async () => {
    const response = await request(app)
      .post("/api/user/register")
      .send({
        name: "Test User",
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(mockPool.query).not.toHaveBeenCalled();
  });

  test("should return 400 when password is less than 6 characters", async () => {
    const response = await request(app)
      .post("/api/user/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "123",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Password must be at least 6 characters"
    );
    expect(mockPool.query).not.toHaveBeenCalled();
  });

  test("should return 409 when email already exists", async () => {
    mockPool.query.mockResolvedValueOnce({
      rows: [
        {
          id: 1,
          email: "test@example.com",
        },
      ],
    });

    const response = await request(app)
      .post("/api/user/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe("Email already registered");
    expect(mockPool.query).toHaveBeenCalledTimes(1);
  });
});
