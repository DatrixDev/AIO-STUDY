import { Search, Bell, MessageCircleMore, Moon, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-border/60 px-8 py-4 flex items-center gap-4">
      <div className="flex-1 relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-sub" size={18} />
        <input
          type="text"
          placeholder="Tìm môn học, nhiệm vụ, hoặc ghi chú..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-bg border border-border text-sm font-medium text-text-main placeholder:text-text-sub/70 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand/40 transition shadow-inner"
        />
      </div>

      <div className="flex items-center gap-2">
        <button className="relative p-2.5 rounded-2xl hover:bg-mint transition text-text-sub hover:text-brand" aria-label="Thông báo">
          <Bell size={20} strokeWidth={2} />
          <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-white" />
        </button>
        <button className="p-2.5 rounded-2xl hover:bg-pale-blue transition text-text-sub hover:text-brand" aria-label="Tin nhắn">
          <MessageCircleMore size={20} strokeWidth={2} />
        </button>
        <button className="p-2.5 rounded-2xl hover:bg-pale-lavender transition text-text-sub hover:text-brand" aria-label="Chế độ tối">
          <Moon size={20} strokeWidth={2} />
        </button>
        <div className="relative group">
          <button className="flex items-center gap-2.5 pl-2 pr-2 py-1 rounded-2xl hover:bg-bg transition border border-transparent hover:border-border">
            <img src="https://i.pravatar.cc/150?u=studyflow" alt="Avatar" className="w-8 h-8 rounded-full ring-2 ring-brand/10 object-cover shadow-sm" />
            <div className="text-left leading-none hidden sm:block">
              <p className="text-[13px] font-bold text-text-main">Quốc Đạt</p>
              <p className="text-[11px] font-medium text-text-sub">Khoa CNTT</p>
            </div>
            <ChevronDown size={14} className="text-text-sub" />
          </button>
        </div>
      </div>
    </header>
  );
}
