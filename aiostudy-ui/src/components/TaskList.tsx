import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const tasks = [
  { title: "Ôn tập tiếng Nhật N4", time: "Hôm nay · 19:00", tag: "Cao", done: false },
  { title: "Báo cáo Lập trình mạng", time: "20/09 · 23:59", tag: "Cao", done: false },
  { title: "Bài tập AI", time: "22/09 · 18:00", tag: "TB", done: false },
];

export default function TaskList() {
  const [items, setItems] = useState(tasks);
  const toggle = (i: number) => setItems((prev) => prev.map((t, idx) => (idx === i ? { ...t, done: !t.done } : t)));
  return (
    <section className="bg-card rounded-3xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-extrabold text-text-main">Công việc sắp tới</h2>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-semibold text-brand hover:underline">Xem tất cả →</a>
      </div>
      <div className="space-y-3">
        {items.map((t, i) => (
          <button
            key={t.title}
            onClick={() => toggle(i)}
            className={`w-full text-left flex items-center gap-3 rounded-xl px-3 py-3 transition-colors ${
              t.done ? "bg-brand-light/40" : "hover:bg-[#F3F7F4]"
            }`}
          >
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${t.done ? "bg-brand border-brand" : "border-border"}`}>
              {t.done && <CheckCircle2 size={12} className="text-white" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className={`text-sm font-semibold truncate ${t.done ? "text-text-sub line-through" : "text-text-main"}`}>{t.title}</div>
              <div className="text-[11px] text-text-sub">{t.time}</div>
            </div>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${t.tag === "Cao" ? "bg-rose-50 text-rose-600" : "bg-sky-50 text-sky-600"}`}>
              {t.tag}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
