import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";

import type { Goals } from "../types/goals";
import { DEFAULT_GOALS } from "../types/goals";

type GoalsPageProps = {
    goals: Goals;
    onSave: (nextGoals: Goals) => boolean;
};

function GoalsPage({ goals, onSave }: GoalsPageProps) {
    const [form, setForm] = useState<Record<keyof Goals, string>>({
        calories: String(goals.calories),
        protein: String(goals.protein),
        carbs: String(goals.carbs),
        fat: String(goals.fat),
    });

    const [error, setError] = useState("");


    function handleChange(
    key: keyof Goals,
    value: string
    ) {
    setForm((previous) => ({
        ...previous,
        [key]: value,
    }));

    setError("");
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const nextGoals: Goals = {
            calories: Number(form.calories),
            protein: Number(form.protein),
            carbs: Number(form.carbs),
            fat: Number(form.fat),
        };

        const validValues = Object.values(nextGoals).every(
            (value) => Number.isFinite(value) && value > 0
        );

        if (
            !validValues ||
            !Number.isInteger(nextGoals.calories)
        ) {
            setError(
            "Unesi pozitivne brojeve. Kalorije moraju biti ceo broj."
            );
            return;
        }

        const saved = onSave(nextGoals);

        if (saved) {
            setError("");
            toast.success("Ciljevi su uspešno sačuvani!");
        } else {
            setError(
            "Nije moguće sačuvati ciljeve. Pokušaj ponovo."
            );
            toast.error("Čuvanje ciljeva nije uspelo.");
        }
    }


    const fields: {
    key: keyof Goals;
    label: string;
    unit: string;
    description: string;
    }[] = [
    {
        key: "calories",
        label: "Dnevne kalorije",
        unit: "kcal",
        description: "Ukupan dnevni kalorijski cilj.",
    },
    {
        key: "protein",
        label: "Proteini",
        unit: "g",
        description: "Dnevni cilj za proteine.",
    },
    {
        key: "carbs",
        label: "Ugljeni hidrati",
        unit: "g",
        description: "Dnevni cilj za ugljene hidrate.",
    },
    {
        key: "fat",
        label: "Masti",
        unit: "g",
        description: "Dnevni cilj za masti.",
    },
    ];

    function setDefaultValues() {
        setForm({
            calories: String(DEFAULT_GOALS.calories),
            protein: String(DEFAULT_GOALS.protein),
            carbs: String(DEFAULT_GOALS.carbs),
            fat: String(DEFAULT_GOALS.fat),
        });

        setError("");
    }


return (
  <div>
    <div>
      <p className="text-sm font-bold text-[#169b74]">
        PERSONALIZACIJA
      </p>

      <h1 className="mt-3 text-3xl font-bold">
        Moji ciljevi
      </h1>

      <p className="mt-2 text-gray-500">
        Podesi dnevne kalorijske i nutritivne ciljeve.
      </p>
    </div>

    <form
      onSubmit={handleSubmit}
      className="mt-8 rounded-3xl bg-white p-5 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="text-xl font-bold">
          Dnevni ciljevi
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Izmeni vrednosti i sačuvaj promene.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key}>
            <label
              htmlFor={`goal-${field.key}`}
              className="block text-sm font-semibold"
            >
              {field.label}
            </label>

            <div className="relative mt-2">
              <input
                id={`goal-${field.key}`}
                type="number"
                inputMode="decimal"
                min={field.key === "calories" ? "1" : "0.1"}
                step={field.key === "calories" ? "1" : "0.1"}
                required
                value={form[field.key]}
                onChange={(event) =>
                  handleChange(
                    field.key,
                    event.target.value
                  )
                }
                className="w-full rounded-xl border border-gray-300 bg-[#f8faf9] px-4 py-3 pr-16 text-lg font-semibold outline-none transition-colors focus:border-[#169b74] focus:ring-2 focus:ring-[#169b74]/15"
              />

              <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-gray-500">
                {field.unit}
              </span>
            </div>

            <p className="mt-2 text-xs text-gray-500">
              {field.description}
            </p>
          </div>
        ))}
      </div>

      {error && (
        <p
          role="alert"
          className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-gray-500">
          Promene će se primeniti nakon čuvanja.
        </p>

        <button
          type="submit"
          className="rounded-xl bg-[#169b74] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#128563]"
        >
          Sačuvaj ciljeve
        </button>


        <button
            type="button"
            onClick={setDefaultValues}
            className="rounded-xl bg-[#169b74] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#128563]"
        >
            Vrati početne vrednosti
        </button>
      </div>
    </form>
  </div>
);


}

export default GoalsPage;