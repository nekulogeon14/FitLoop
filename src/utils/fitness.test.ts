import { describe, expect, it } from "vitest";
import { calculateBMR, calculateDailyScore } from "./fitness";

describe("fitness calculations", () => {
  const member = { sex: "male" as const, age: 30, heightCm: 170, currentWeightKg: 80 };
  it("calculates BMR using Mifflin-St Jeor", () => {
    expect(calculateBMR(member)).toBe(1748);
  });
  it("scores the four daily behaviors", () => {
    const score = calculateDailyScore({
      id: "1", memberId: "m", date: "2026-08-11", calories: 1900, protein: 150,
      steps: 8000, workoutCompleted: true, updatedAt: new Date().toISOString()
    }, { calories: 2000, protein: 150, steps: 8000, workoutDays: 4 });
    expect(score.achieved).toBe(4);
  });
});
