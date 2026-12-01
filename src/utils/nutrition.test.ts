import { describe, expect, it } from "vitest";

import { calculateDiaryTotals, calculateNutrition } from "./nutrition";
import type { Food } from "../data/foods";
import type { DiaryEntry } from "../types/diary";

const testFood: Food = {
    id: 999,
    name: "Test namirnica",
    calories: 100,
    protein: 10,
    carbs: 20,
    fat: 5,
};

describe("Nutrition calculations", () => {
    it("calculates nutrition for 150 grams", () =>{
        const result = calculateNutrition(testFood, 150);

        expect(result).toEqual({
            calories: 150,
            protein: 15,
            carbs: 30,
            fat: 7.5,
        });
    });

    it("calculates totals for two diary entries", () => {
        const entries: DiaryEntry[] = [
            {
                id: "entry-1",
                food: testFood,
                grams: 100,
                meal: "breakfast",
                date: "2026-12-01",
            },
            {
                id: "entry-2",
                food: testFood,
                grams: 50,
                meal: "lunch",
                date: "2026-12-01",
            },
        ];

        const totals = calculateDiaryTotals(entries);

        expect(totals.calories).toBe(150);
        expect(totals.protein).toBe(15);
        expect(totals.carbs).toBe(30);
        expect(totals.fat).toBe(7.5);
    });

    it("calculates totals for empty diary entries", () => {
        const totals = calculateDiaryTotals([]);

        expect(totals.calories).toBe(0);
        expect(totals.protein).toBe(0);
        expect(totals.carbs).toBe(0);
        expect(totals.fat).toBe(0);
    });
});