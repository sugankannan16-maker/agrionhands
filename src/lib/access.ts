export const ACCESS_AMOUNT_INR = 50;
export const ACCESS_DURATION_DAYS = 7;

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function createAccessWindow(now: Date, currentAccessUntil?: Date | null) {
  const startsAt = currentAccessUntil && currentAccessUntil.getTime() > now.getTime()
    ? new Date(currentAccessUntil)
    : new Date(now);

  return {
    startsAt,
    endsAt: new Date(startsAt.getTime() + ACCESS_DURATION_DAYS * DAY_IN_MS),
  };
}