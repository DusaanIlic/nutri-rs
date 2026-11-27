
import { Link } from "react-router";

import { mealOptions } from "../data/meals";
import type { DiaryEntry } from "../types/diary";

type MealOverviewProps = {
  entries: DiaryEntry[];
};

function MealOverview({
  entries,
}: MealOverviewProps) {
  return (
    <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#169b74]">
            TVOJ DAN
          </p>

          <h2 className="mt-2 text-xl font-bold">
            Pregled obroka
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Kalorije raspoređene po obrocima.
          </p>
        </div>

        <Link
          to="/dnevnik"
          className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-50"
        >
          Otvori dnevnik
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {mealOptions.map((meal, index) => {
          const mealEntries = entries.filter(
            (entry) => entry.meal === meal.id
          );

          const calories = mealEntries.reduce(
            (total, entry) => {
              return (
                total +
                entry.food.calories * (entry.grams / 100)
              );
            },
            0
          );

          return (
            <div
              key={meal.id}
              className="rounded-2xl border border-gray-100 bg-[#f8faf9] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#e8f5ee] px-3 py-2 text-xs font-bold text-[#124638]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-xs text-gray-400">
                    {mealEntries.length}{" "}
                    {mealEntries.length !== 1 ? "unosa" : "unos"}
                </span>
              </div>

              <h3 className="mt-5 font-semibold">
                {meal.label}
              </h3>

              <p className="mt-2 text-2xl font-bold">
                {Math.round(calories)}
                <span className="ml-1 text-sm font-normal text-gray-500">
                  kcal
                </span>
              </p>

              <p className="mt-3 text-xs text-gray-400">
                {mealEntries.length === 0
                  ? "Još nema unetih namirnica"
                  : "Obrok je evidentiran"}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MealOverview;


