import { Sparkles } from "lucide-react";

export default function AICard() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-brand text-white shadow-xl shadow-brand/20 p-7 md:p-8">
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-3 py-1 text-xs font-bold backdrop-blur-sm mb-4">
          <Sparkles size={14} /> AIOSTUDY AI
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold leading-snug mb-3">Bạn còn 7 ngày để ôn thi Tiếng Nhật.</h2>
        <p className="text-white/80 text-sm md:text-base mb-6 leading-relaxed">AI sẽ chia nhỏ mục tiêu thành các phiên học phù hợp với bạn — bao gồm ôn từ vựng, làm quiz và nghỉ ngơi hợp lý.</p>
        <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-2 bg-white text-brand font-extrabold px-5 py-3 rounded-xl shadow-lg shadow-black/10 hover:bg-brand-light transition-colors">
          Tạo kế hoạch →
        </a>
        <div className="mt-6 pt-6 border-t border-white/10 flex gap-6 text-xs text-white/70">
          <div>
            <div className="font-extrabold text-white text-base">Gợi ý hôm nay</div>
            <div>Hãy hoàn thành bài ngữ pháp trước khi bắt đầu Focus Mode.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
