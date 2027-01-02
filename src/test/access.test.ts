import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACCESS_AMOUNT_INR, ACCESS_DURATION_DAYS, createAccessWindow } from "@/lib/access";

describe("weekly access terms", () => {
  it("keeps the access price at ₹50", () => {
    assert.equal(ACCESS_AMOUNT_INR, 50);
  });

  it("grants exactly seven days after reviewer approval", () => {
    const now = new Date("2026-12-04T00:00:00.000Z");
    const window = createAccessWindow(now);
    assert.equal(ACCESS_DURATION_DAYS, 7);
    assert.equal(window.startsAt.getTime(), now.getTime());
    assert.equal(window.endsAt.getTime() - window.startsAt.getTime(), 7 * 24 * 60 * 60 * 1000);
  });

  it("starts a renewed pass after any remaining paid time", () => {
    const now = new Date("2026-12-04T00:00:00.000Z");
    const currentUntil = new Date("2026-12-06T00:00:00.000Z");
    const window = createAccessWindow(now, currentUntil);
    assert.equal(window.startsAt.getTime(), currentUntil.getTime());
    assert.equal(window.endsAt.getTime() - window.startsAt.getTime(), 7 * 24 * 60 * 60 * 1000);
  });

  it("starts immediately when the previous pass has expired", () => {
    const now = new Date("2026-12-04T00:00:00.000Z");
    const previousUntil = new Date("2026-12-03T00:00:00.000Z");
    const window = createAccessWindow(now, previousUntil);
    assert.equal(window.startsAt.getTime(), now.getTime());
  });
});