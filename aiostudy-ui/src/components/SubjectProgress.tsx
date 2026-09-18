const subjects = [
  { name: "Tiếng Nhật N4", pct: 78, color: "bg-brand" },
  { name: "Lập trình mạng", pct: 64, color: "bg-sky-500" },
  { name: "AI cơ bản", pct: 52, color: "bg-violet-500" },
];

export default function SubjectProgress() {
  return (
    <section className="bg-card rounded-3xl border border-border p-6 shadow-sm">
      <h2 className="text-base font-extrabold text-text-main mb-5">Môn học gần đây</h2>
      <div className="space-y-5">
        {subjects.map((s) => (
          <a href="#" onClick={(e) => e.preventDefault()} key={s.name} className="block group">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-semibold text-text-main">{s.name}</span>
              <span className="text-xs font-extrabold text-text-sub">{s.pct}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-[#EAF0EB] overflow-hidden">
              <div
                className={`h-full rounded-full ${s.color} shadow-sm`}
                style={{ width: `${s.pct}%` }}
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
