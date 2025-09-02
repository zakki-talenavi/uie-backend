import { describe, it, expect } from "vitest";
import {
  formatDate,
  addDaysToDate,
  addHoursToDate,
  isExpired,
  isFuture,
  localeID,
} from "../../src/utils/date";

describe("Date Utils", () => {
  const baseDate = new Date("2025-08-31T10:00:00Z");

  it("should format date in default English", () => {
    const result = formatDate(baseDate, "d MMMM yyyy");
    expect(result).toBe("31 August 2025");
  });

  it("should format date in Indonesian locale", () => {
    const result = formatDate(baseDate, "d MMMM yyyy", localeID);
    expect(result).toBe("31 Agustus 2025");
  });

  it("should add days correctly", () => {
    const result = addDaysToDate(baseDate, 5);
    expect(result.toISOString()).toBe("2025-09-05T10:00:00.000Z");
  });

  it("should add hours correctly", () => {
    const result = addHoursToDate(baseDate, 3);
    expect(result.toISOString()).toBe("2025-08-31T13:00:00.000Z");
  });

  it("should detect expired dates", () => {
    const pastDate = new Date("2000-01-01T00:00:00Z");
    expect(isExpired(pastDate)).toBe(true);
    expect(isFuture(pastDate)).toBe(false);
  });

  it("should detect future dates", () => {
    const futureDate = new Date("2100-01-01T00:00:00Z");
    expect(isFuture(futureDate)).toBe(true);
    expect(isExpired(futureDate)).toBe(false);
  });
});
