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
} from "../assets/icons";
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
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[240px] flex-col bg-[#f5f6f4] px-3 pb-4 pt-4 shadow-[inset_-1px_0_0_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-3 px-3 pb-5 pt-1">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1b5d45] text-white shadow-sm">
          <GraduationCap size={18} strokeWidth={2.2} />
        </div>
        <span className="text-[17px] font-extrabold tracking-[0.08em] text-[#1d2d29]">AIOSTUDY</span>
      </div>

      <div className="px-3 pb-3 pt-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7a837e]">Không gian học tập</div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-1">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <NavLink
              key={it.label}
              to={it.path}
              className={({ isActive }) =>
                `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#dfeee7] text-[#1a5d45] shadow-[inset_0_0_0_1px_rgba(44,120,88,0.08)]"
                    : "text-[#3f4c47] hover:bg-[#edf4ee]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`flex h-5 w-5 items-center justify-center ${isActive ? "text-[#1a5d45]" : "text-[#495b56]"}`}>
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  <span className="leading-none">{it.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[18px] border border-[#dfe7e1] bg-[#ebf5ee] p-4">
        <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1f6a4d]">Mục tiêu</div>
        <div className="text-[15px] font-bold leading-snug text-[#1a2c26]">Học để tiến xa hơn.</div>
        <div className="mt-2 text-[12px] text-[#53655f]">Bạn đã giữ chuỗi 7 ngày</div>
        <button className="mt-3 w-full rounded-xl bg-[#1d6f52] px-3 py-2 text-sm font-semibold text-white shadow-sm">Tiếp tục →</button>
      </div>
    </aside>
  );
}
