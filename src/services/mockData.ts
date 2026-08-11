import type { DailyProgress, Member } from "../types/domain";

const members: Member[] = [
  {
    id: "m-001", name: "Kimberly Gonzales", email: "member@example.com", role: "member",
    age: 31, sex: "male", heightCm: 168, currentWeightKg: 90.7,
    goal: "fat-loss", activityLevel: "moderate", averageDailySteps: 6200,
    targets: { calories: 2100, protein: 145, steps: 7500, workoutDays: 4 }
  },
  {
    id: "m-002", name: "Nicole Ray Gonzales", email: "member2@example.com", role: "member",
    age: 29, sex: "female", heightCm: 160, currentWeightKg: 68,
    goal: "fat-loss", activityLevel: "light", averageDailySteps: 5400,
    targets: { calories: 1750, protein: 110, steps: 6500, workoutDays: 3 }
  }
];

function isoDate(daysAgo: number) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

let progress: DailyProgress[] = Array.from({ length: 10 }, (_, i) => ({
  id: `p-${i + 1}`,
  memberId: "m-001",
  date: isoDate(i),
  weightKg: Math.round((90.7 - i * 0.08 + (i % 3 === 0 ? 0.15 : 0)) * 10) / 10,
  calories: i % 4 === 0 ? 2250 : 2040,
  protein: i % 3 === 0 ? 135 : 150,
  steps: 6800 + (i % 4) * 500,
  workoutCompleted: i % 3 !== 1,
  workoutType: i % 3 !== 1 ? "Strength" : "",
  sleepHours: 7,
  notes: i === 0 ? "Felt strong today." : "",
  updatedAt: new Date().toISOString()
}));

export const mockDb = {
  members,
  getProgress(memberId: string) {
    return progress.filter(p => p.memberId === memberId).sort((a, b) => b.date.localeCompare(a.date));
  },
  upsertProgress(record: DailyProgress) {
    const index = progress.findIndex(p => p.id === record.id);
    if (index >= 0) progress[index] = record;
    else progress.push(record);
    return record;
  },
  deleteProgress(id: string) {
    progress = progress.filter(p => p.id !== id);
  }
};
