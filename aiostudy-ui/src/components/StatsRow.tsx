import { CheckCircle2, Clock3, Timer, Flame } from "lucide-react";

const stats = [
  { label: "Việc hôm nay", value: "5", sub: "2 việc đã hoàn thành", icon: CheckCircle2, color: "bg-brand/10 text-brand", accent: "bg-brand" },
  { label: "Deadline sắp tới", value: "3", sub: "Gần nhất: 20/09", icon: Clock3, color: "bg-amber-50 text-amber-600", accent: "bg-amber-400" },
  { label: "Thời gian tập trung", value: "2h 30m", sub: "+20% so với tuần trước", icon: Timer, color: "bg-sky-50 text-sky-600", accent: "bg-sky-400" },
  { label: "Chuỗi học tập", value: "7 ngày", sub: "Đang duy trì tốt", icon: Flame, color: "bg-rose-50 text-rose-600", accent: "bg-rose-400" },
];

export default function StatsRow() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          key={s.label}
          className="group relative bg-card rounded-2xl border border-border p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center shadow-sm`}>
              <s.icon size={20} strokeWidth={2} />
            </div>
            <div className={`w-2 h-2 rounded-full ${s.accent}`} />
          </div>
          <div className="text-3xl font-extrabold tracking-tight text-text-main leading-none">{s.value}</div>
          <div className="text-sm font-semibold text-text-main mt-1">{s.label}</div>
          <div className="text-xs text-text-sub mt-0.5">{s.sub}</div>
        </a>
      ))}
    </div>
  );
}
