import type { Food } from "../data/foods";
import type { DiaryEntry } from "../types/diary";

export type NutritionTotals = {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
};

export function calculateNutrition (
    food: Food,
    grams: number
): NutritionTotals {
    const ratio = grams / 100;

    return {
        calories: food.calories * ratio,
        protein: food.protein * ratio,
        carbs: food.carbs * ratio,
        fat: food.fat * ratio,
    };
}

export function calculateDiaryTotals(
    entries: DiaryEntry[]
): NutritionTotals {
    return entries.reduce(
        (total, entry) => {
            const nutrition = calculateNutrition(
                entry.food,
                entry.grams
            );

            return{
                calories: total.calories + nutrition.calories,
                protein: total.protein + nutrition.protein,
                carbs: total.carbs + nutrition.carbs,
                fat: total.fat + nutrition.fat,
            };
        },
        {
            calories: 0,
            protein: 0,
            carbs: 0,
            fat: 0
        }
    );
}