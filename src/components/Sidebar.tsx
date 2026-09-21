import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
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
import { NavLink, useLocation } from "react-router-dom";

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
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      <button
        type="button"
        aria-label="Mở menu"
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed left-4 top-4 z-[70] flex h-11 w-11 items-center justify-center rounded-xl border border-[#dfe7e1] bg-[#f7faf8] text-[#1b2d28] shadow-sm transition hover:bg-[#edf4ef] lg:hidden"
      >
        {isOpen ? <X size={18} strokeWidth={2.3} /> : <Menu size={18} strokeWidth={2.3} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.button
            type="button"
            aria-label="Đóng menu"
            onClick={() => setIsOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#2f3633]/30 backdrop-blur-[1px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : -12 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className={`fixed inset-y-3 left-3 z-50 flex w-[calc(100vw-24px)] max-w-[420px] flex-col overflow-hidden rounded-[26px] border border-[#dfe7e1] bg-[#f3f5f2] shadow-[0_24px_50px_rgba(0,0,0,0.18)] lg:w-[240px] lg:translate-x-0 lg:rounded-none lg:border-0 lg:shadow-[inset_-1px_0_0_rgba(0,0,0,0.04)] ${isOpen ? "translate-x-0" : "-translate-x-[120%] lg:translate-x-0"}`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#e4e8e3] bg-[#f4f5f3] px-3 py-3">
          <button
            type="button"
            aria-label="Đóng menu"
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0f3ef] text-[#1d2d29] lg:hidden"
          >
            <X size={18} strokeWidth={2.5} />
          </button>

          <div className="flex flex-1 items-center justify-center gap-2 px-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1b5d45] text-white shadow-sm">
              <GraduationCap size={18} strokeWidth={2.2} />
            </div>
            <span className="text-[17px] font-extrabold tracking-[0.08em] text-[#1d2d29]">AIOSTUDY</span>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0f3ef] text-[#1d2d29] lg:hidden">
            <X size={18} strokeWidth={2.5} className="opacity-0" />
          </div>
        </div>

        <div className="px-4 pb-3 pt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7a837e]">Không gian học tập</div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-2 pb-2">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <NavLink
                key={it.label}
                to={it.path}
                onClick={() => setIsOpen(false)}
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

        <div className="border-t border-[#e4e8e3] bg-[#f3f5f2] px-3 pb-3 pt-3">
          <div className="rounded-[18px] border border-[#dfe7e1] bg-[#f7faf8] p-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d6f68]">Tài khoản</div>
                <div className="mt-1 text-[14px] font-bold text-[#1f2d29]">Đạt</div>
              </div>
              <button className="rounded-xl border border-[#dfe7e1] bg-white px-3 py-2 text-[12px] font-semibold text-[#1d2d29] shadow-sm transition hover:bg-[#eef4ef]">
                Logout
              </button>
            </div>
          </div>
         
        </div>
      </motion.aside>
    </>
  );
}
