import type { DailyProgress, FitnessTargets, Member, DailyScore, AdjustmentRecommendation } from "../types/domain";
import { FITNESS_RULES } from "../constants/fitnessRules";

export function calculateBMR(member: Pick<Member, "sex" | "age" | "heightCm" | "currentWeightKg">): number {
  const base = 10 * member.currentWeightKg + 6.25 * member.heightCm - 5 * member.age;
  return Math.round(member.sex === "male" ? base + 5 : base - 161);
}

export function calculateTDEE(member: Member): number {
  return Math.round(calculateBMR(member) * FITNESS_RULES.activityMultipliers[member.activityLevel]);
}

export function calculateDailyScore(progress: DailyProgress, targets: FitnessTargets): DailyScore {
  let achieved = 0;
  if (progress.calories > 0 && progress.calories <= targets.calories * 1.1) achieved++;
  if (progress.protein >= targets.protein * 0.9) achieved++;
  if (progress.steps >= targets.steps * 0.9) achieved++;
  if (progress.workoutCompleted) achieved++;
  const label = achieved === 4 ? "Excellent" : achieved === 3 ? "Good" : achieved === 2 ? "Needs improvement" : "Focus on consistency";
  return { achieved, total: 4, label };
}

export function calculateConsistency(progress: DailyProgress[], targets: FitnessTargets): number {
  if (!progress.length) return 0;
  const possible = progress.length * 4;
  const achieved = progress.reduce((sum, item) => sum + calculateDailyScore(item, targets).achieved, 0);
  return Math.round((achieved / possible) * 100);
}

export function calculateWeeklyAverageWeight(progress: DailyProgress[]): number | null {
  const weights = progress.filter(p => typeof p.weightKg === "number").map(p => p.weightKg as number);
  if (!weights.length) return null;
  return Math.round((weights.reduce((a, b) => a + b, 0) / weights.length) * 10) / 10;
}

export function evaluateProgress(progress: DailyProgress[], member: Member): AdjustmentRecommendation {
  if (progress.length < 7) {
    return { status: "insufficient-data", title: "Not enough data", message: "Log at least a week of progress before making a meaningful adjustment." };
  }
  const consistency = calculateConsistency(progress, member.targets);
  if (consistency < 75) {
    return { status: "poor-consistency", title: "Focus on consistency", message: "Keep your current targets. Build consistency before making the plan harder." };
  }
  const sorted = [...progress].filter(p => p.weightKg !== undefined).sort((a, b) => a.date.localeCompare(b.date));
  if (sorted.length < 4) {
    return { status: "insufficient-data", title: "Keep collecting data", message: "We need more weigh-ins to evaluate your trend reliably." };
  }
  const recent = sorted.slice(-3);
  const older = sorted.slice(0, Math.max(1, sorted.length - 3));
  const recentAvg = calculateWeeklyAverageWeight(recent);
  const olderAvg = calculateWeeklyAverageWeight(older);
  if (recentAvg === null || olderAvg === null) {
    return { status: "insufficient-data", title: "Keep collecting data", message: "There isn't enough weight data to evaluate your trend." };
  }
  const delta = recentAvg - olderAvg;
  const movingTowardGoal = member.goal === "fat-loss" ? delta < -0.2 : member.goal === "muscle-gain" ? delta > 0.2 : Math.abs(delta) <= 0.2;
  if (movingTowardGoal) {
    return { status: "good-progress", title: "Keep current targets", message: "Your consistency is strong and your trend is moving in the right direction. No adjustment is needed." };
  }
  return { status: "stalled", title: "Small adjustment recommended", message: "Your consistency is strong but your recent weight trend is not moving toward your goal. Consider one small adjustment after admin review." };
}
