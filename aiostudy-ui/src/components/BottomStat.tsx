import { Timer } from "lucide-react";

export default function BottomStat() {
  return (
    <section className="bg-card rounded-3xl border border-border p-6 shadow-sm flex items-center gap-5">
      <div className="w-14 h-14 rounded-2xl bg-brand text-white flex items-center justify-center shadow-lg shadow-brand/20">
        <Timer size={26} strokeWidth={2.2} />
      </div>
      <div>
        <div className="text-xs font-bold text-text-sub uppercase tracking-wide">Tập trung hôm nay</div>
        <div className="text-2xl font-extrabold text-text-main leading-none">2 giờ 30 phút</div>
        <div className="text-xs text-text-sub mt-1">Tổng thời gian học tập liên tục</div>
      </div>
    </section>
  );
}
