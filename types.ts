
export interface WorkoutDay {
  day: number;
  target: string;
  warmUp: string[];
  workout: string[];
  stretch: string[];
}

export interface MealDay {
  day: number;
  breakfast: string;
  lunch: string;
  dinner: string;
}
