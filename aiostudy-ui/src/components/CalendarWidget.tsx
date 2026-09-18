export default function CalendarWidget() {
  const days = ["T2","T3","T4","T5","T6","T7","CN"];
  const dates = [
    [1,2,3,4,5,6,7],
    [8,9,10,11,12,13,14],
    [15,16,17,18,19,20,21],
    [22,23,24,25,26,27,28],
    [29,30,null,null,null,null,null],
  ];
  return (
    <section className="bg-card rounded-3xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-extrabold text-text-main">Lịch hôm nay</h2>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-semibold text-brand hover:underline">Xem tất cả →</a>
      </div>
      <div className="text-xs font-bold text-text-sub mb-2">Tháng 9, 2026</div>
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-text-sub mb-1">
        {days.map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="space-y-1">
        {dates.map((row, ri) => (
          <div key={ri} className="grid grid-cols-7 gap-1">
            {row.map((d, di) => (
              <button
                key={di}
                onClick={() => {}}
                className={`h-8 rounded-lg text-sm font-semibold transition-colors ${
                  d === 17
                    ? "bg-brand text-white shadow-md shadow-brand/20"
                    : d ? "hover:bg-brand-light text-text-main" : "text-transparent"
                }`}
              >
                {d ?? ""}
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
