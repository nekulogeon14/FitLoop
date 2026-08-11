export const FITNESS_RULES = {
  consistencyThreshold: 0.75,
  highConsistencyThreshold: 0.85,
  stallWeeks: 3,
  defaultProteinPerKg: 1.6,
  calorieAdjustment: { min: 100, max: 200 },
  stepAdjustment: { min: 1000, max: 2000 },
  activityMultipliers: {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    "very-active": 1.725
  }
} as const;
