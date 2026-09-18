import { PlusSquare, Waves, BookOpenCheck, Sparkles } from "lucide-react";

const actions = [
  { label: "Tạo công việc", icon: PlusSquare, bg: "bg-brand-light", text: "text-brand" },
  { label: "Bắt đầu Focus", icon: Waves, bg: "bg-brand-light", text: "text-brand" },
  { label: "Thêm lịch học", icon: BookOpenCheck, bg: "bg-brand-light", text: "text-brand" },
  { label: "Tạo Quiz AI", icon: Sparkles, bg: "bg-brand-light", text: "text-brand" },
];

export default function QuickActions() {
  return (
    <section>
      <h2 className="text-base font-extrabold text-text-main mb-4">Thao tác nhanh</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((a) => (
          <a href="#" onClick={(e) => e.preventDefault()} key={a.label} className="group flex flex-col items-center gap-3 p-5 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all text-center">
            <div className={`w-12 h-12 rounded-2xl ${a.bg} text-brand flex items-center justify-center shadow-md shadow-brand/10 group-hover:scale-105 transition-transform`}>
              <a.icon size={22} strokeWidth={2.2} />
            </div>
            <span className="text-sm font-bold text-text-main">{a.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
