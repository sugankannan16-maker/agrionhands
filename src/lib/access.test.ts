import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACCESS_AMOUNT_INR, ACCESS_DURATION_DAYS, createAccessWindow } from "@/lib/access";

describe("weekly access terms", () => {
  it("keeps the access price at ₹50", () => {
    assert.equal(ACCESS_AMOUNT_INR, 50);
  });

  it("grants exactly seven days after reviewer approval", () => {
    const window = createAccessWindow(new Date("2026-12-04T00:00:00.000Z"));
    assert.equal(ACCESS_DURATION_DAYS, 7);
    assert.equal(window.endsAt.getTime() - window.startsAt.getTime(), 7 * 24 * 60 * 60 * 1000);
  });
});