import { Sparkles } from "lucide-react";

export default function Welcome() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand/5 to-brand-light/40 border border-brand/10 p-6 md:p-8 shadow-sm">
      <div className="flex items-start gap-4 md:gap-6">
        <div className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-2xl bg-brand text-white flex items-center justify-center shadow-xl shadow-brand/20 shrink-0">
          <Sparkles size={32} strokeWidth={2} />
        </div>
        <div className="min-w-0">
          <h1 className="text-xl md:text-2xl font-extrabold text-text-main leading-snug">Chào buổi sáng, Đạt!</h1>
          <p className="text-sm text-text-sub mt-1">Hôm nay mình cùng hoàn thành những mục tiêu nhỏ nhé.</p>
          <div className="flex gap-2 mt-3">
            <span className="text-xs font-bold bg-brand text-white px-2.5 py-1 rounded-full shadow-sm shadow-brand/10">Học tập</span>
            <span className="text-xs font-bold bg-brand-light text-brand px-2.5 py-1 rounded-full">Mỗi ngày</span>
          </div>
        </div>
      </div>
    </section>
  );
}
