import { generateFoodSlug } from "../../utils/generateFoodSlug.js";

describe("generateFoodSlug", () => {
  test("should handle extra spaces", () => {
    const result = generateFoodSlug("  Cheese Burger  ");

    expect(result).toMatch(/^cheese-burger-[a-f0-9]{8}$/);
  });

  test("should handle special characters", () => {
    const result = generateFoodSlug("Pizza@#$ Special");

    expect(result).toMatch(/^pizza-special-[a-f0-9]{8}$/);
  });
  test("should throw error when food name is empty", () => {
    expect(() => generateFoodSlug("")).toThrow();
  });
  test("should throw error when name contains only special characters", () => {
    expect(() => generateFoodSlug("@#$%")).toThrow("Invalid food name");
  });
});
