import { useState } from "react";
import type { DiaryEntry } from "../types/diary";
import { Pencil, Trash2, Check, X } from "lucide-react";

type DiaryEntryItemProps = {
    entry: DiaryEntry;
    onDelete: (id: string) => void;
    onUpdate: (id: string, grams: number) => void;
};

function DiaryEntryItem({
    entry,
    onDelete,
    onUpdate,
}: DiaryEntryItemProps){
    const [isEditing, setIsEditing] = useState(false);
    const [editGrams, setEditGrams] = useState(String(entry.grams));

    const gramsNumber = Number(editGrams);

    const isValid = 
        editGrams.trim() !== "" && Number.isFinite(gramsNumber) && gramsNumber > 0;

    const calories = Math.round(entry.food.calories * (entry.grams / 100));
    const ratio = entry.grams / 100;
    const protein = (entry.food.protein * ratio).toFixed(1);
    const carbs = (entry.food.carbs * ratio).toFixed(1);
    const fat = (entry.food.fat * ratio).toFixed(1);

    function handleStartEdit(){
        setEditGrams(String(entry.grams));
        setIsEditing(true);
    }

    function handleSaveEdit(){
        if(!isValid){
            return;
        }

        onUpdate(entry.id, gramsNumber);
        setIsEditing(false);
    }

    function handleCancelEdit(){
        setIsEditing(false);
    }

    return (
    <li className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        {isEditing ? (
        <form
            onSubmit={(event) => {
            event.preventDefault();
            handleSaveEdit();
            }}
            className="flex flex-col gap-4 sm:flex-row sm:items-end"
        >
            <div className="min-w-0 flex-1">
            <label
                htmlFor={`edit-${entry.id}`}
                className="mb-2 block text-sm font-medium"
            >
                Izmeni količinu: {entry.food.name}
            </label>

            <input
                id={`edit-${entry.id}`}
                type="number"
                min="0.1"
                step="any"
                inputMode="decimal"
                value={editGrams}
                onChange={(event) =>
                setEditGrams(event.target.value)
                }
                className="w-full rounded-xl border border-gray-300 bg-white p-3 focus:outline-2 focus:outline-[#169b74]"
            />

            <p
                className="mt-2 text-sm text-gray-500"
                aria-live="polite"
            >
                {isValid
                ? `Nova vrednost: ${Math.round(
                    entry.food.calories * (gramsNumber / 100)
                    )} kcal`
                : "Unesi ispravnu količinu."}
            </p>
            </div>

            <div className="flex flex-wrap gap-2">
            <button
                type="submit"
                disabled={!isValid}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#169b74] px-4 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                <Check size={16} />
                Sačuvaj
            </button>

            <button
                type="button"
                onClick={handleCancelEdit}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium hover:bg-gray-50"
            >
                <X size={16} />
                Otkaži
            </button>
            </div>
        </form>
        ) : (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
            <p className="break-words font-semibold text-gray-900">
                {entry.food.name}
            </p>

            <p className="mt-1 text-sm text-gray-500">
                {entry.grams} g
            </p>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                <span>P: {protein} g</span>
                <span>UH: {carbs} g</span>
                <span>M: {fat} g</span>
            </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3 sm:justify-end sm:border-0 sm:pt-0">
            <span className="shrink-0 text-lg font-bold text-[#124638]">
                {calories} kcal
            </span>

            <div className="flex flex-wrap gap-2">
                <button
                type="button"
                onClick={handleStartEdit}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100"
                >
                <Pencil size={15} />
                Izmeni
                </button>

                <button
                type="button"
                onClick={() => onDelete(entry.id)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                >
                <Trash2 size={15} />
                Obriši
                </button>
            </div>
            </div>
        </div>
        )}
    </li>
    );

}

export default DiaryEntryItem;