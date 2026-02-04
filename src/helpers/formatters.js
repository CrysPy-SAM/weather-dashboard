import { describe, it, expect } from "vitest";
import { formatTemperature } from "../../src/helpers/formatters";

describe("formatTemperature", () => {
  it("should round temperature correctly", () => {
    expect(formatTemperature(23.4)).toBe("23°C");
  });
});
