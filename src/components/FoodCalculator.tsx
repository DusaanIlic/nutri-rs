import { useState } from "react";
import { foods } from "../data/foods";
import type { Food } from "../data/foods";
import type { Meal } from "../data/meals";
import { mealOptions } from "../data/meals";
import { toast } from "sonner";

type FoodCalculatorProps = {
    onAddFood: (food: Food, grams: number, meal: Meal) => void;
}

function FoodCalculator({onAddFood, }: FoodCalculatorProps) {
    const [selectedFoodId, setSelectedFoodId] = useState<number | null>(null);
    const [grams, setGrams] = useState<string>("");
    const [selectedMeal, setSelectedMeal] = useState<Meal>("breakfast");
    const [searchTerm, setSearchTerm] = useState("");

    const normalizedSearch = searchTerm.trim().toLocaleLowerCase("sr-RS");

    const filteredFoods = normalizedSearch
        ? foods.filter((food) =>
            food.name
                .toLocaleLowerCase("sr-RS")
                .includes(normalizedSearch)
        ) 
        : [];

    const selectedFood = foods.find(
        (food) => food.id === selectedFoodId
    );

    const gramsNumber = Math.max(0, Number(grams) || 0);
    const ratio = gramsNumber / 100;

    const isValidGrams = grams.trim() !== "" &&
        Number.isFinite(Number(grams)) &&
        gramsNumber > 0;

    const calories = Math.round(
        (selectedFood?.calories ?? 0) * ratio
    );

    const protein = (selectedFood?.protein ?? 0) * ratio;
    const carbs = (selectedFood?.carbs ?? 0) * ratio;
    const fat = (selectedFood?.fat ?? 0) * ratio;

    function handleAddFoodClick(){
        if(!selectedFood) {
            toast.error("Prvo izaberi namirnicu.");
            return;
        }

        if(!isValidGrams) {
            toast.error("Unesi ispravnu količinu u gramima.");
            return;
        }

        onAddFood(selectedFood, gramsNumber, selectedMeal);

        toast.success("Namirnica je dodata u dnevnik!", {
            description: `${selectedFood.name} - ${gramsNumber}`,
        });

        setSelectedFoodId(null);
        setSearchTerm("");
        setGrams("");
        setSelectedMeal("breakfast");
    }

    return(
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">
                Kalkulator namirnica
            </h2>

            <p className="mt-2 text-sm text-gray-500">
                Izaberi namirnicu i unesi količinu.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="relative">
                    <label
                        htmlFor="food-search"
                        className="mb-2 block text-sm font-medium"
                    >
                        Namirnica
                    </label>

                    <input
                        id="food-search"
                        type="search"
                        value={searchTerm}
                        onChange={(event) => {
                        setSearchTerm(event.target.value);
                        setSelectedFoodId(null);
                        }}
                        placeholder="Pretraži namirnice..."
                        autoComplete="off"
                        className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#169b74] focus:ring-2 focus:ring-[#169b74]/20"
                    />

                    {normalizedSearch !== "" && selectedFoodId === null && (
                        <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-64 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                        {filteredFoods.length === 0 ? (
                            <p className="p-4 text-sm text-gray-500">
                            Nema pronađenih namirnica.
                            </p>
                        ) : (    
                         <>
                            <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-4 py-3">
                                <span className="text-xs font-medium text-gray-600">
                                Rezultati pretrage
                                </span>

                                <span className="text-xs text-gray-400">
                                {filteredFoods.length}{" "}
                                {filteredFoods.length === 1 ? "rezultat" : "rezultata"}
                                </span>
                            </div>

                            <ul className="max-h-60 overflow-y-auto">
                                {filteredFoods.slice(0, 6).map((food) => (
                                <li key={food.id}>
                                    <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedFoodId(food.id);
                                        setSearchTerm(food.name);
                                    }}
                                    className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition-colors hover:bg-[#F3F4F6]"
                                    >
                                    <span className="font-medium">
                                        {food.name}
                                    </span>

                                    <span className="text-xs text-gray-500">
                                        {food.calories} kcal / 100 g
                                    </span>
                                    </button>
                                </li>
                                ))}
                            </ul>
                        </>

                        )}
                        </div>
                    )}
                </div>

                
                <div>
                    <label htmlFor="grams" className="mb-2 block text-sm font-medium">
                        Količina (g)
                    </label>

                    <input id="grams" type="number" min="0" value={grams}
                    onChange={(event) => setGrams(event.target.value)} 
                    className="w-full rounded-xl border border-gray-300 p-3"/>
                </div>
            </div>


            <div className="mt-4">
                <label
                    htmlFor="meal"
                    className="mb-2 block text-sm font-medium"
                >
                    Obrok
                </label>

                <select
                    id="meal"
                    value={selectedMeal}
                    onChange={(event) =>
                    setSelectedMeal(event.target.value as Meal)
                    }
                    className="w-full rounded-xl border border-gray-300 bg-white p-3"
                >
                    {mealOptions.map((meal) => (
                    <option key={meal.id} value={meal.id}>
                        {meal.label}
                    </option>
                    ))}
                </select>
            </div>


            {selectedFood ? (
            <>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="rounded-xl bg-gray-50 p-4">
                        <p className="text-sm text-gray-500">Kalorije</p>
                        <p className="mt-2 text-xl font-bold">{calories} kcal</p>
                    </div>
                    
                    <div className="rounded-xl bg-gray-50 p-4">
                        <p className="text-sm text-gray-500">Proteini</p>
                        <p className="mt-2 text-xl font-bold">{protein} g</p>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-4">
                        <p className="text-sm text-gray-500">UH</p>
                        <p className="mt-2 text-xl font-bold">{carbs} g</p>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-4">
                        <p className="text-sm text-gray-500">Masti</p>
                        <p className="mt-2 text-xl font-bold">{fat} g</p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={handleAddFoodClick}
                    className="mt-6 w-full cursor-pointer rounded-xl bg-[#169b74] px-5 py-3 font-medium text-white transition-colors hover:bg-[#128563]"
                    >
                    + Dodaj u dnevnik
                </button>
              </>
            ) : (
            <p className="mt-6 text-sm text-gray-500">
                Izaberi namirnicu da vidiš nutritivne vrednosti.
            </p>
            )}
        </section>
    );
}

export default FoodCalculator;