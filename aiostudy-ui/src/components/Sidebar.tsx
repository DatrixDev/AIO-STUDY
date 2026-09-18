import {
  BarChart3,
  BotMessageSquare,
  CalendarDays,
  CheckSquare,
  Focus,
  GraduationCap,
  LayoutDashboard,
  Lightbulb,
  Settings2,
  Sparkles,
  StickyNote,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { label: "Tổng quan", icon: LayoutDashboard, path: "/" },
  { label: "Lịch học", icon: CalendarDays, path: "/calendar" },
  { label: "Công việc", icon: CheckSquare, path: "/tasks" },
  { label: "Smart Planner", icon: Lightbulb, path: "/planner" },
  { label: "Focus Mode", icon: Focus, path: "/focus" },
  { label: "Ghi chú", icon: StickyNote, path: "/notes" },
  { label: "Quiz AI", icon: BotMessageSquare, path: "/quiz" },
  { label: "Thói quen", icon: Sparkles, path: "/habits" },
  { label: "Phân tích", icon: BarChart3, path: "/analytics" },
  { label: "Cài đặt", icon: Settings2, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[230px] flex-col border-r border-border bg-white shadow-[4px_0_30px_rgba(33,140,91,0.04)]">
      <div className="flex items-center gap-3 px-6 pb-6 pt-7">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-md shadow-brand/20">
          <GraduationCap size={20} strokeWidth={2.2} />
        </div>
        <span className="text-xl font-extrabold leading-none tracking-tight text-text-main">StudyFlow</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <NavLink
              key={it.label}
              to={it.path}
              className={({ isActive }) =>
                `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-brand text-white shadow-md shadow-brand/20"
                    : "text-text-sub hover:bg-mint/60 hover:text-text-main"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} strokeWidth={2} className={isActive ? "text-white" : "text-current"} />
                  <span className="leading-none">{it.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="rounded-2xl border border-brand/10 bg-mint p-4">
          <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-brand-dark">Hôm nay</p>
          <p className="text-2xl font-extrabold leading-none text-brand-dark">3 / 8</p>
          <p className="mt-1 text-xs text-text-sub">Công việc đã xong</p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/60">
            <div className="h-full w-[37.5%] rounded-full bg-brand" />
          </div>
        </div>
      </div>
    </aside>
  );
}
