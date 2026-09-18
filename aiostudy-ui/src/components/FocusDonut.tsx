export default function FocusDonut() {
  const r = 70;
  const c = 2 * Math.PI * r;
  const pct = 78;
  const offset = c - (pct / 100) * c;
  return (
    <section className="bg-card rounded-3xl border border-border p-6 shadow-sm">
      <h2 className="text-base font-extrabold text-text-main mb-5">Mức độ tập trung</h2>
      <div className="flex items-center gap-6">
        <div className="relative w-36 h-36 shrink-0">
          <svg viewBox="0 0 160 160" className="rotate-[-90deg] w-full h-full drop-shadow-lg">
            <circle cx="80" cy="80" r={r} fill="none" stroke="#E6F3ED" strokeWidth="14" />
            <circle
              cx="80" cy="80" r={r}
              fill="none" stroke="#218C5B" strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${c} ${c}`}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <div className="text-3xl font-extrabold text-text-main">78%</div>
              <div className="text-[11px] text-text-sub font-medium">Tập trung</div>
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {[
            { label: "Focus", val: "8h 20m", color: "bg-brand" },
            { label: "Nghỉ", val: "1h 10m", color: "bg-sky-400" },
            { label: "Khác", val: "40m", color: "bg-amber-400" },
          ].map((i) => (
            <div key={i.label} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${i.color}`} />
                <span className="font-medium text-text-sub">{i.label}</span>
              </div>
              <span className="font-extrabold text-text-main">{i.val}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-text-sub">
        <span>+8% so với tuần trước</span>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-brand font-semibold hover:underline">Xem chi tiết →</a>
      </div>
    </section>
  );
}
