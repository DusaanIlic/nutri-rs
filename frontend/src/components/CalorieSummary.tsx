type CalorieSummaryProps = {
    target: number;
    consumed: number;
};

function CalorieSummary({
    target,
    consumed,
}: CalorieSummaryProps) {
    const remaining = Math.max(target - consumed, 0);
    const exceeded = Math.max(consumed - target, 0);

    const percentage =
    target > 0
      ? Math.round((consumed / target) * 100)
      : 0;

  const progress = Math.min(
    Math.max(percentage, 0),
    100
  );

  const radius = 74;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference * (1 - progress / 100);

  const isExceeded = consumed > target;

  return (
    <section className="h-full rounded-3xl bg-[#124638] p-6 text-white shadow-sm sm:p-8">
      <div>
        <p className="text-sm text-white/60">
          DNEVNI PREGLED
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Kalorijski balans
        </h2>
      </div>

      <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
        <div className="order-2 w-full flex-1 sm:order-1">
          <p className="text-sm text-white/70">
            Ukupno uneto
          </p>

          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="text-4xl font-bold">
              {consumed.toLocaleString("sr-RS")}
            </span>

            <span className="text-white/70">
              kcal
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-xs text-white/60">
                Dnevni cilj
              </p>

              <p className="mt-2 text-lg font-semibold">
                {target.toLocaleString("sr-RS")}
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-xs text-white/60">
                {isExceeded ? "Prekoračeno" : "Preostalo"}
              </p>

              <p className="mt-2 text-lg font-semibold">
                {isExceeded ? exceeded : remaining}
              </p>
            </div>
          </div>
        </div>

        <div className="relative order-1 h-48 w-48 shrink-0 sm:order-2">
          <svg
            viewBox="0 0 192 192"
            className="h-full w-full"
            role="img"
            aria-label={`Ostvareno ${percentage} procenata kalorijskog cilja`}
          >
            <circle
              cx="96"
              cy="96"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="14"
            />

            <circle
              cx="96"
              cy="96"
              r={radius}
              fill="none"
              stroke="#70e0b0"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 96 96)"
              className="transition-all duration-500"
            />
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold">
              {percentage}%
            </span>

            <span className="text-sm text-white/70">
              ostvareno
            </span>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-white/70">
        {isExceeded
          ? `Prekoračio si cilj za ${exceeded} kcal.`
          : remaining === 0
            ? "Dnevni cilj je ostvaren."
            : `Do dnevnog cilja ti je ostalo ${remaining} kcal.`}
      </p>
    </section>
  );
}

export default CalorieSummary;