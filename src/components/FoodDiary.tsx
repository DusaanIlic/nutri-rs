import { useState } from "react";
import { Link } from "react-router";
import { BookOpen, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import DiaryEntryItem from "./DiaryEntryItem";
import { mealOptions } from "../data/meals";
import type { DiaryEntry } from "../types/diary";

type FoodDiaryProps = {
  entries: DiaryEntry[];
  onDelete: (id: string) => void;
  onDeleteAll: () => void;
  onUpdate: (id: string, grams: number) => void;
};

function FoodDiary({
  entries,
  onDelete,
  onDeleteAll,
  onUpdate,
}: FoodDiaryProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] =
    useState(false);

  const totalCalories = Math.round(
    entries.reduce(
      (total, entry) =>
        total +
        entry.food.calories * (entry.grams / 100),
      0
    )
  );

  function handleConfirmDeleteAll() {
    onDeleteAll();
    setShowDeleteConfirm(false);
    toast.success("Svi unosi za izabrani dan su obrisani");
  }

  return (
    <section className="mt-6 rounded-3xl bg-white p-4 shadow-sm sm:p-6 lg:p-8">

      <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">
            Ukupno {entries.length}{" "}
            {entries.length === 1 ? "unos" : "unosa"}
          </p>

          <p className="mt-1 text-3xl font-bold">
            {totalCalories.toLocaleString("sr-RS")}
            <span className="ml-2 text-sm font-normal text-gray-500">
              kcal
            </span>
          </p>
        </div>

        <Link
          to="/namirnice"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#169b74] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#128563]"
        >
          <Plus size={18} />
          Dodaj namirnicu
        </Link>
      </div>

      {/* Prazan dnevnik */}
      {entries.length === 0 ? (
        <div className="flex flex-col items-center py-12 text-center">
          <div className="rounded-2xl bg-[#e8f5ee] p-4 text-[#124638]">
            <BookOpen size={30} />
          </div>

          <h3 className="mt-5 text-xl font-bold">
            Dnevnik je za sada prazan
          </h3>

          <p className="mt-2 max-w-sm text-sm text-gray-500">
            Još nema unetih namirnica za izabrani dan.
            Dodaj prvi obrok i započni praćenje.
          </p>

          <Link
            to="/namirnice"
            className="mt-5 text-sm font-semibold text-[#169b74] hover:underline"
          >
            Dodaj prvi unos
          </Link>
        </div>
      ) : (
        <>
          {/* Obroci */}
          <div className="mt-6 space-y-5">
            {mealOptions.map((meal) => {
              const mealEntries = entries.filter(
                (entry) => entry.meal === meal.id
              );

              if (mealEntries.length === 0) {
                return null;
              }

              const mealCalories = Math.round(
                mealEntries.reduce(
                  (total, entry) =>
                    total +
                    entry.food.calories * (entry.grams / 100),
                  0
                )
              );

              return (
                <section
                  key={meal.id}
                  className="overflow-hidden rounded-2xl border border-gray-200"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f8faf9] px-4 py-4 sm:px-5">
                    <div>
                      <h3 className="text-lg font-bold">
                        {meal.label}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {mealEntries.length}{" "}
                        {mealEntries.length === 1
                          ? "unos"
                          : "unosa"}
                      </p>
                    </div>

                    <span className="font-bold text-[#169b74]">
                      {mealCalories.toLocaleString("sr-RS")} kcal
                    </span>
                  </div>

                  <ul className="space-y-3 p-3 sm:p-4">
                    {mealEntries.map((entry) => (
                      <DiaryEntryItem
                        key={entry.id}
                        entry={entry}
                        onDelete={onDelete}
                        onUpdate={onUpdate}
                      />
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* Brisanje svih unosa */}
          <div className="mt-6 flex justify-end">
            {showDeleteConfirm ? (
              <div className="w-full rounded-xl border border-red-200 bg-red-50 p-4 sm:max-w-md">
                <p className="font-semibold text-red-800">
                  Obrisati sve unose za izabrani dan?
                </p>

                <p className="mt-1 text-sm text-red-700">
                  Ova radnja se ne može poništiti.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setShowDeleteConfirm(false)
                    }
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium"
                  >
                    Otkaži
                  </button>

                  <button
                    type="button"
                    onClick={handleConfirmDeleteAll}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Da, obriši sve
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-100"
              >
                <Trash2 size={17} />
                Obriši sve
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default FoodDiary;
