import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router";
import { toast } from "sonner";

import AppLayout from "./components/layout/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import FoodCalculator from "./components/FoodCalculator";
import FoodDiary from "./components/FoodDiary";
import GoalsPage from "./pages/GoalsPage";

import type { Food } from "./data/foods";
import type { Meal } from "./data/meals";
import type { DiaryEntry } from "./types/diary";
import { DEFAULT_GOALS } from "./types/goals";
import type { Goals } from "./types/goals"

const STORAGE_KEY = "nutrirs-diary-v1";
const GOALS_STORAGE_KEY = "nutrirs-goals-v1";

function getLocalDate(){
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}



function loadGoals(): Goals {
  try {
    const saved = localStorage.getItem(
      GOALS_STORAGE_KEY
    );

    if (!saved) {
      return DEFAULT_GOALS;
    }

    const parsed: unknown = JSON.parse(saved);

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      return DEFAULT_GOALS;
    }

    const candidate = parsed as Partial<Goals>;

    const keys: (keyof Goals)[] = [
      "calories",
      "protein",
      "carbs",
      "fat",
    ];

    const isValid = keys.every((key) => {
      const value = candidate[key];

      return (
        typeof value === "number" &&
        Number.isFinite(value) &&
        value > 0 &&
        (key !== "calories" || Number.isInteger(value))
      );
    });

    return isValid
      ? (candidate as Goals)
      : DEFAULT_GOALS;
  } catch (error) {
    console.error(
      "Greška pri učitavanju ciljeva:",
      error
    );

    return DEFAULT_GOALS;
  }
}

function App(){
  const [goals, setGoals] = useState<Goals>(loadGoals);
  
  const [diary, setDiary] = useState<DiaryEntry[]>(() => {
    try {
      const savedDiary = localStorage.getItem(STORAGE_KEY);

      if (!savedDiary){
        return [];
      }

      const parsed: unknown = JSON.parse(savedDiary);

      return Array.isArray(parsed)
        ? (parsed as DiaryEntry[])
        : [];
    } catch (error) {
      console.error("Greška pri učitavanju dnevnika:", error);
      return [];
    }
  });

  const [selectedDate, setSelectedDate] = useState(getLocalDate());

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(diary)
      );
    } catch (error) {
      console.error("Greška pri čuvanju dnevnika:", error);
    }
  }, [diary]);

  function handleAddFood(food: Food, grams: number, meal: Meal){
    const newEntry: DiaryEntry = {
      id: crypto.randomUUID(),
      food: food,
      grams: grams,
      meal: meal,
      date: selectedDate,
    };

    setDiary((previous) => [...previous, newEntry]);
  }

  function handleDeleteFood(id: string){
    setDiary((previous) =>
      previous.filter((entry) => entry.id !== id)
    );

    toast.success("Unos je uspešno obrisan iz dnevnika.")
  }

  function handleUpdateFood(id: string, grams: number){
    setDiary((previous) =>
      previous.map((entry) =>
        entry.id === id
          ? {...entry, grams: grams} : entry
      )
    );
  }

  function handleDeleteAllFood(){
    setDiary((previous) =>
      previous.filter((entry) => entry.date !== selectedDate)
    );
  }

  const selectedDayEntries = diary.filter(
    (entry) => entry.date === selectedDate
  );

  const totals = selectedDayEntries.reduce(
    (total, entry) =>  {
      const ratio = entry.grams / 100;

      return{
        calories:
          total.calories + entry.food.calories * ratio,

        protein:
          total.protein + entry.food.protein * ratio,

        carbs:
          total.carbs + entry.food.carbs * ratio,

        fat:
          total.fat + entry.food.fat * ratio,
      };
    },
    {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
    }
  );


function handleSaveGoals(nextGoals: Goals): boolean {
  try {
    localStorage.setItem(
      GOALS_STORAGE_KEY,
      JSON.stringify(nextGoals)
    );

    setGoals(nextGoals);

    return true;
  } catch (error) {
    console.error(
      "Greška pri čuvanju ciljeva:",
      error
    );

    return false;
  }
}


return (
  <AppLayout>
    {/* Izbor datuma dostupan na svim stranicama */}
    <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center">

      <div>
        <p className="text-sm font-semibold">
          Datum dnevnika
        </p>

        <p className="text-sm text-gray-500">
          Izaberi dan za koji pratiš ishranu.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor="selected-date" className="sr-only">
          Izaberi datum
        </label>

        <input
          id="selected-date"
          type="date"
          value={selectedDate}
          onChange={(event) => {
            if (event.target.value) {
              setSelectedDate(event.target.value);
            }
          }}
          className="min-w-0 flex-1 rounded-xl border border-gray-300 bg-white p-3"
        />

        <button
          type="button"
          onClick={() => setSelectedDate(getLocalDate())}
          className="shrink-0 cursor-pointer rounded-xl bg-[#169b74] px-5 py-3 text-white hover:bg-[#128563]"
        >
          Danas
        </button>
      </div>
    </div>

    <Routes>
      {/* Dashboard */}
      <Route
        path="/"
        element={
          <DashboardPage
            goals={goals}
            totals={totals}
            entries={selectedDayEntries}
          />
        }
      />

      {/* Namirnice */}
      <Route
        path="/namirnice"
        element={
          <div>
            <h1 className="text-3xl font-bold">
              Namirnice
            </h1>

            <p className="mt-2 text-gray-500">
              Pronađi namirnicu i dodaj je u dnevnik.
            </p>

            <FoodCalculator onAddFood={handleAddFood} />
          </div>
        }
      />

      {/* Dnevnik */}
      <Route
        path="/dnevnik"
        element={
          <div>
            <h1 className="text-3xl font-bold">
              Dnevnik ishrane
            </h1>

            <p className="mt-2 text-gray-500">
              Pregledaj i izmeni svoje obroke.
            </p>

            <FoodDiary
              key={selectedDate}
              entries={selectedDayEntries}
              onDelete={handleDeleteFood}
              onDeleteAll={handleDeleteAllFood}
              onUpdate={handleUpdateFood}
            />
          </div>
        }
      />

      {/* Korisnicki ciljevi */}
      <Route
        path="/ciljevi"
        element={
          <GoalsPage
            goals={goals}
            onSave={handleSaveGoals}
          />
        }
      />


      {/* Nepostojeca putanja */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  </AppLayout>
);

}

export default App;