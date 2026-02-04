import { test, expect } from "vitest";
import { formatTemperature } from "../../src/helpers/formatters.js";

test("formatTemperature rounds temperature correctly", () => {
  expect(formatTemperature(23.6)).toBe("24°C");
});
