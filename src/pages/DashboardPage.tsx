import CalorieSummary from "../components/CalorieSummary";
import MacroProgress from "../components/MacroProgress";
import MealOverview from "../components/MealOverview";
import type { DiaryEntry } from "../types/diary";

type NutrtionTotals = {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
};

type DashboardPageProps = {
    dailyCalories: number;
    totals: NutrtionTotals;
    entries: DiaryEntry[];
};

function DashboardPage({
  dailyCalories,
  totals,
  entries,
}: DashboardPageProps) {
  return (
    <div>
      <p className="text-sm font-bold text-[#169b74]">
        NUTRIRS
      </p>

      <h1 className="mt-3 text-3xl font-bold">
        Jedan dan bliže cilju.
      </h1>

      <p className="mt-2 text-gray-500">
        Prati svoju ishranu i dnevni napredak.
      </p>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <CalorieSummary
          target={dailyCalories}
          consumed={Math.round(totals.calories)}
        />

        <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">
            Makronutrijenti
          </h2>

          <div className="mt-6 space-y-6">
            <MacroProgress
              label="Proteini"
              consumed={Number(totals.protein.toFixed(1))}
              target={140}
              color="#159d82"
            />

            <MacroProgress
              label="Ugljeni hidrati"
              consumed={Number(totals.carbs.toFixed(1))}
              target={250}
              color="#e6a75c"
            />

            <MacroProgress
              label="Masti"
              consumed={Number(totals.fat.toFixed(1))}
              target={70}
              color="#9674d1"
            />
          </div>
        </section>
      </div>

      <MealOverview entries={entries}/>
    </div>
  );
}

export default DashboardPage;