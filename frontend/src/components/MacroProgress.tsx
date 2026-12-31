type MacroProgressProps = {
    label: string;
    consumed: number;
    target: number;
    color: string;
};

function MacroProgress({
    label,
    consumed,
    target,
    color,
}: MacroProgressProps) {
    const percentage = target > 0 ? Math.round((consumed / target) * 100) : 0;

    const progress = Math.min(Math.max(percentage, 0), 100);

    return (
        <div className="rounded-2xl border border-gray-100 bg-[#f8faf9] p-4">
            <div className="flex items-center justify-between">
                <span className="font-semibold">
                    {label}
                </span>

                <span className="text-sm font-bold" style={{ color }}>
                    {percentage}%
                </span>
            </div>

            <div className="mt-2 flex items-baseline gap-1">
                <span className="text-lg font-semibold">
                    {consumed} g
                </span>

                <span className="text-sm text-gray-400">
                    / {target} g
                </span>
            </div>

            <div
                className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200"
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
            >
                <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                        width: `${progress}%`,
                        backgroundColor: color,
                    }}
                />
            </div>
        </div>
    );
}

export default MacroProgress;