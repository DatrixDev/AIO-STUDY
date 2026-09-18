import {
  Bell,
  BookOpen,
  CalendarCheck2,
  Check,
  ChevronDown,
  Circle,
  Compass,
  Gauge,
  GraduationCap,
  MoonStar,
  Search,
  Sparkles,
  Target,
  TimerReset,
  Trophy,
  Zap,
} from "../../assets/icons";

const summaryCards = [
  { label: "Việc hôm nay", value: "5", note: "2 việc đã hoàn thành", tone: "bg-[#dfeee7] text-[#1a5d45]" },
  { label: "Deadline sắp tới", value: "3", note: "Gần nhất: 20/09", tone: "bg-[#eef2ff] text-[#4e5fd8]" },
  { label: "Thời gian tập trung", value: "2h 30m", note: "Đạt 20% so với tuần trước", tone: "bg-[#fef2ea] text-[#cf7a2d]" },
  { label: "Chuỗi học tập", value: "7 ngày", note: "Cùng duy trì để đạt mục tiêu", tone: "bg-[#f5f1ff] text-[#7b5fe4]" },
];

const weekBars = [32, 40, 54, 34, 70, 48, 96];
const chartDays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

const subjectCards = [
  { name: "Tiếng Nhật N4", percent: 78, color: "bg-[#1a5d45]" },
  { name: "Lập trình mạng", percent: 64, color: "bg-[#4e7af6]" },
  { name: "AI cơ bản", percent: 52, color: "bg-[#7b5fe4]" },
];

const quickActions = [
  { label: "Tạo công việc", icon: Sparkles },
  { label: "Bắt đầu Focus", icon: TimerReset },
  { label: "Thêm lịch học", icon: CalendarCheck2 },
  { label: "Tạo Quiz AI", icon: GraduationCap },
];

const activity = [
  "Hoàn thành bài tập AI",
  "Focus 25 phút • Tiếng Nhật",
  "Đã tạo quiz zui chí chú",
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f3] p-4 text-[#1b2b24]">
      <div className="flex gap-5">
        <div className="min-w-0 flex-1">
          <header className="mb-4 flex items-center justify-between rounded-[18px] border border-[#e7ece8] bg-[#f8faf8] px-4 py-3 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <div className="relative w-full max-w-[520px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7d8f8a]" size={16} />
              <input
                type="text"
                placeholder="Tìm kiếm học tập, công việc..."
                className="w-full rounded-xl border border-[#e6ece7] bg-white py-2.5 pl-9 pr-3 text-[13px] placeholder:text-[#7d8f8a] focus:outline-none focus:ring-2 focus:ring-[#dfeee7]"
              />
            </div>

            <div className="ml-4 flex items-center gap-3">
              {[Bell, MoonStar, Compass].map((Icon, index) => (
                <button key={index} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e7ece8] bg-white text-[#4b5d57] hover:bg-[#edf7ef]">
                  <Icon size={16} />
                </button>
              ))}
              <button className="flex items-center gap-2 rounded-full border border-[#e7ece8] bg-white px-2 py-1.5 text-sm font-semibold text-[#233d35]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a5d45] text-[11px] text-white">Đ</span>
                Đạt
                <ChevronDown size={14} className="text-[#687b74]" />
              </button>
            </div>
          </header>

          <div className="mb-5 flex items-center justify-between rounded-[24px] border border-[#dcf0e2] bg-[#dfeee7] p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-4">
              <div className="flex h-[62px] w-[62px] items-center justify-center rounded-full border-4 border-white bg-[#dfeee7] text-[#1a5d45] shadow-[inset_0_0_0_1px_rgba(14,62,42,0.08)]">
                <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#f0f5f2] text-[#1a5d45]">
                  <BookOpen size={18} />
                </div>
              </div>

              <div>
                <h1 className="text-[20px] font-extrabold leading-none tracking-[-0.04em] text-[#1d2d29]">Chào buổi sáng, Đạt</h1>
                <p className="mt-1 text-[13px] text-[#4d655d]">Hôm nay mình cần dành thời gian cho những việc quan trọng nhất.</p>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#d5e6da] bg-white/70 px-4 py-3 text-center shadow-sm backdrop-blur-sm">
              <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#677a73]">Thứ Tư</div>
              <div className="mt-1 text-[34px] font-black leading-none text-[#1d2d29]">17</div>
              <div className="mt-1 text-[11px] text-[#687a73]">tháng 9, 2026</div>
              <div className="mt-2 flex items-center justify-center gap-1 text-[12px] text-[#4d655d]">
                <Circle size={10} fill="currentColor" strokeWidth={0} />
                28°C
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((card) => (
              <div key={card.label} className={`rounded-[18px] border border-[#e6ece8] p-4 ${card.tone}`}>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 text-current shadow-sm">
                    {card.label.includes("hôm") ? <Check size={16} /> : card.label.includes("Deadline") ? <Target size={16} /> : card.label.includes("Tập trung") ? <Gauge size={16} /> : <Trophy size={16} />}
                  </div>
                  <span className="rounded-full bg-white/60 px-2 py-1 text-[10px] font-bold text-current">+12%</span>
                </div>
                <div className="text-[26px] font-extrabold leading-none">{card.value}</div>
                <div className="mt-2 text-[13px] font-semibold">{card.label}</div>
                <div className="mt-1 text-[11px] opacity-80">{card.note}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-[1.5fr_1fr]">
            <div className="rounded-[22px] border border-[#e6ece8] bg-white p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)]">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-[18px] font-extrabold text-[#1b2b24]">Thời gian học tuần này</h2>
                  <div className="mt-1 text-[12px] text-[#6a7d77]">12 giờ 40 phút</div>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-medium text-[#4f685f]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1a5d45]" />
                  <span>Học</span>
                </div>
              </div>

              <div className="mt-4 flex h-[130px] items-end justify-center gap-[10px] px-2 pt-2">
                {weekBars.map((value, index) => (
                  <div key={index} className="flex w-[10%] flex-col items-center justify-end gap-2">
                    <div
                      className={`w-[22px] rounded-t-[8px] transition-all duration-200 ${index === 6 ? "bg-[#1a5d45]" : "bg-[#dfeee7]"}`}
                      style={{ height: `${value}px` }}
                    />
                    <span className="text-[10px] font-medium text-[#6c7d77]">{chartDays[index]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[22px] border border-[#e6ece8] bg-white p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)]">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[18px] font-extrabold text-[#1b2b24]">Mức độ tập trung</h2>
              </div>

              <div className="flex items-center justify-center gap-5">
                <div className="relative flex h-[120px] w-[120px] items-center justify-center rounded-full bg-[conic-gradient(#1a5d45_0_78%,#e8efe9_78%_100%)]">
                  <div className="flex h-[78px] w-[78px] items-center justify-center rounded-full bg-white text-[28px] font-black text-[#1b2b24]">78%</div>
                </div>

                <div className="space-y-3 text-[12px] text-[#4c655f]">
                  {[
                    { label: "Focus", value: "8h 20m", color: "bg-[#1a5d45]" },
                    { label: "Nghỉ", value: "1h 10m", color: "bg-[#8ab3e9]" },
                    { label: "Khác", value: "40m", color: "bg-[#f0c470]" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                      <span className="font-medium">{item.label}</span>
                      <span className="ml-auto font-semibold text-[#1b2b24]">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 text-center text-[12px] text-[#667b74]">
                <span className="font-semibold text-[#1a5d45]">+8%</span> so với tuần trước
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-[1.2fr_1fr]">
            <div className="rounded-[22px] border border-[#e6ece8] bg-white p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)]">
              <h2 className="text-[18px] font-extrabold text-[#1b2b24]">Hoạt động gần đây</h2>
              <div className="mt-4 space-y-3">
                {activity.map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl bg-[#f7faf8] p-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dfeee7] text-[#1a5d45]">
                      {index === 0 ? <Check size={12} /> : index === 1 ? <Zap size={12} /> : <Sparkles size={12} />}
                    </div>
                    <span className="text-[13px] text-[#3d504a]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[22px] border border-[#e6ece8] bg-white p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)]">
              <h2 className="text-[18px] font-extrabold text-[#1b2b24]">Môn học gần đây</h2>
              <div className="mt-4 space-y-4">
                {subjectCards.map((item) => (
                  <div key={item.name}>
                    <div className="mb-1 flex items-center justify-between text-[13px] font-medium text-[#2d413c]">
                      <span>{item.name}</span>
                      <span>{item.percent}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#edf2ef]">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-4">
            {quickActions.map((action, index) => (
              <div key={action.label} className={`rounded-[18px] border border-[#e6ece8] p-3 ${index % 2 === 0 ? "bg-[#dfeee7]" : index === 1 ? "bg-[#eaf3ff]" : index === 2 ? "bg-[#fdf3ea]" : "bg-[#f3f0ff]"}`}>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#1a5d45] shadow-sm">
                  <action.icon size={18} />
                </div>
                <div className="text-[13px] font-semibold text-[#1d2d29]">{action.label}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="w-[300px] shrink-0 space-y-4">
          <div className="rounded-[22px] border border-[#e6ece8] bg-white p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)]">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[16px] font-extrabold text-[#1b2b24]">Lịch hôm nay</h3>
              <button className="text-[12px] font-semibold text-[#1a5d45]">Xem tất cả →</button>
            </div>

            <div className="rounded-xl bg-[#f4f6f5] p-2 text-center">
              <div className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-[#6e7f79]">Tháng 9, 2026</div>
              <div className="grid grid-cols-7 gap-1 text-[11px] font-semibold text-[#697d77]">
                {['T2','T3','T4','T5','T6','T7','CN'].map((d) => <div key={d} className="py-1">{d}</div>)}
                {Array.from({ length: 35 }, (_, i) => (
                  <div key={i} className={`flex h-7 items-center justify-center rounded-md ${i === 16 ? "bg-[#1a5d45] text-white" : i === 7 || i === 12 || i === 20 ? "bg-[#e4efe6] text-[#1d2d29]" : "text-[#616d69]"}`}>
                    {i + 1 <= 30 ? i + 1 : ""}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border border-[#e6ece8] bg-white p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)]">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[16px] font-extrabold text-[#1b2b24]">Công việc sắp tới</h3>
              <button className="text-[12px] font-semibold text-[#1a5d45]">Xem tất cả →</button>
            </div>
            <div className="space-y-3">
              {[
                { title: "Ôn ngữ pháp tiếng Nhật", date: "Hôm nay · 19:00", tag: "Cao" },
                { title: "Bài tập lập trình mạng", date: "20/09 · 23:59", tag: "Cao" },
                { title: "Bài tập AI", date: "22/09 · 18:00", tag: "TB" },
              ].map((item) => (
                <div key={item.title} className="flex items-center justify-between rounded-xl bg-[#f7faf8] p-3">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-semibold text-[#1b2b24]">{item.title}</div>
                    <div className="mt-1 text-[11px] text-[#62776f]">{item.date}</div>
                  </div>
                  <span className={`whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-bold ${item.tag === "Cao" ? "bg-[#f8e1e1] text-[#b54653]" : "bg-[#e7ebff] text-[#4f68c9]"}`}>
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] bg-[#0f5e44] p-4 text-white shadow-[0_18px_32px_rgba(15,94,68,0.22)]">
            <div className="mb-3 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#d5efe1]">
              <Sparkles size={12} />
              AIOSTUDY AI
            </div>
            <h3 className="text-[22px] font-extrabold leading-[1.2] text-white">Bạn còn 7 ngày để ôn thi Tiếng Nhật.</h3>
            <p className="mt-2 text-[12px] leading-5 text-[#d9efe4]">AI sẽ chia nhỏ mục tiêu của bạn thành các bước phù hợp để giữ nhịp học đều đặn.</p>
            <button className="mt-4 inline-flex rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm">Tạo kế hoạch →</button>
            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-[12px] text-[#dcf5e8]">
              Gợi ý hôm nay: Hãy hoàn thành bài 10 phút trước khi bắt đầu Focus Mode.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
