export interface ExerciseLog {
    id: string;
    date: string; // ISO date string
    type: string;
    duration: number; // minutes
    intensity: 'Low' | 'Medium' | 'High';
    caloriesBurned?: number;
}

export interface BiometricLog {
    id: string;
    date: string;
    weight: number; // kg
    bodyFat?: number; // %
}

export interface DietLog {
    id: string;
    date: string;
    calories: number;
    protein?: number;
    carbs?: number;
    fats?: number;
}

export interface AppData {
    exercises: ExerciseLog[];
    biometrics: BiometricLog[];
    diet: DietLog[];
}
