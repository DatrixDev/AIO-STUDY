const days = [
  { label: "T2", h: 32 },
  { label: "T3", h: 48 },
  { label: "T4", h: 28 },
  { label: "T5", h: 56 },
  { label: "T6", h: 42 },
  { label: "T7", h: 78 },
  { label: "CN", h: 24 },
];

export default function WeeklyChart() {
  return (
    <section className="bg-card rounded-3xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-extrabold text-text-main">Thời gian học tuần này</h2>
          <p className="text-xs text-text-sub">12 giờ 40 phút</p>
        </div>
      </div>
      <div className="flex items-end gap-3 h-40">
        {days.map((d) => (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-2 group">
            <div className="relative w-full flex-1 flex items-end justify-center">
              <div
                className="w-full max-w-[28px] rounded-full bg-gradient-to-t from-brand to-brand/30 shadow-md shadow-brand/10 group-hover:from-brand group-hover:to-brand/50 transition-all"
                style={{ height: `${d.h}%` }}
                title={`${d.h}%`}
              />
            </div>
            <span className="text-[11px] font-semibold text-text-sub">{d.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
