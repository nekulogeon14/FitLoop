export type Role = "member" | "admin";
export type Goal = "fat-loss" | "maintenance" | "muscle-gain";
export type Sex = "male" | "female";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "very-active";

export interface FitnessTargets {
  calories: number;
  protein: number;
  steps: number;
  workoutDays: number;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  age: number;
  sex: Sex;
  heightCm: number;
  currentWeightKg: number;
  goal: Goal;
  activityLevel: ActivityLevel;
  averageDailySteps: number;
  targets: FitnessTargets;
}

export interface DailyProgress {
  id: string;
  memberId: string;
  date: string;
  weightKg?: number;
  calories: number;
  protein: number;
  steps: number;
  workoutCompleted: boolean;
  workoutType?: string;
  sleepHours?: number;
  notes?: string;
  updatedAt: string;
}

export interface DailyScore {
  achieved: number;
  total: 4;
  label: string;
}

export interface AdjustmentRecommendation {
  status: "good-progress" | "poor-consistency" | "stalled" | "insufficient-data";
  title: string;
  message: string;
}
