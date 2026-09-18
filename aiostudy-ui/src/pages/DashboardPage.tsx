import {
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Flame,
  LayoutDashboard,
  MessageSquareText,
  Moon,
  Plus,
  Search,
  Sparkles,
  Target,
  Timer,
} from "lucide-react";

const sidebarItems = [
  { label: "Tổng quan", icon: LayoutDashboard, active: true },
  { label: "Lịch học", icon: CalendarDays, active: false },
  { label: "Công việc", icon: CheckCircle2, active: false },
  { label: "Smart Planner", icon: Sparkles, active: false },
  { label: "Focus Mode", icon: Timer, active: false },
  { label: "Ghi chú", icon: MessageSquareText, active: false },
  { label: "Quiz AI", icon: BookOpen, active: false },
  { label: "Thói quen", icon: Flame, active: false },
  { label: "Phân tích", icon: Target, active: false },
  { label: "Cài đặt", icon: Moon, active: false },
];

const quickStats = [
  { label: "Việc hôm nay", value: "5", sub: "2 việc đã hoàn thành", color: "bg-[#eaf7ee] text-[#1f7a4f]", accent: "bg-[#1f7a4f]" },
  { label: "Deadline sắp tới", value: "3", sub: "Gần nhất: 20/09", color: "bg-[#f8f0df] text-[#c48624]", accent: "bg-[#f0b64d]" },
  { label: "Thời gian tập trung", value: "2h 30m", sub: "+20% so với tuần trước", color: "bg-[#eaf3ff] text-[#355ed8]", accent: "bg-[#6aa6ff]" },
  { label: "Chuỗi học tập", value: "7 ngày", sub: "Đang duy trì tốt", color: "bg-[#fff0f2] text-[#d54a6a]", accent: "bg-[#f26b8d]" },
];

const weekData = [32, 48, 28, 56, 42, 78, 24];
const weekLabels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

const subjectProgress = [
  { label: "Tiếng Nhật N4", percent: 78, color: "bg-[#1f7a4f]" },
  { label: "Lập trình mạng", percent: 64, color: "bg-[#5a7ce8]" },
  { label: "AI cơ bản", percent: 52, color: "bg-[#8b6ae9]" },
];

const tasks = [
  { title: "Hoàn thành bài tập AI", time: "10 phút trước", done: true },
  { title: "Focus 25 phút · Tiếng Nhật", time: "1 giờ trước", done: false },
  { title: "Đập quiz từ ghi chú", time: "Hôm qua", done: true },
];

const calendarDates = [
  [1, 2, 3, 4, 5, 6, 7],
  [8, 9, 10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19, 20, 21],
  [22, 23, 24, 25, 26, 27, 28],
  [29, 30, null, null, null, null, null],
];

const agenda = [
  { title: "Ôn ngữ pháp tiếng Nhật", time: "Hôm nay · 19:00", tag: "Cao" },
  { title: "Báo Cáo Lập trình mạng", time: "20/09 · 23:59", tag: "Cao" },
  { title: "Bài tập AI", time: "22/09 · 18:00", tag: "TB" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[#edf3ee] text-[#1d2d27]">
      <aside className="flex w-[240px] flex-col border-r border-[#dfeae5] bg-[#f6faf7] px-4 py-5">
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1f7a4f] text-[11px] font-bold text-white shadow-sm">
            S
          </div>
          <span className="text-[14px] font-extrabold tracking-[0.12em] text-[#1d2d27]">AIOSTUDY</span>
        </div>

        <div className="mb-5 px-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#76877f]">Không gian học tập</div>

        <nav className="space-y-1.5">
          {sidebarItems.map(({ label, icon: Icon, active }) => (
            <button
              key={label}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-semibold transition ${
                active ? "bg-[#1f7a4f] text-white shadow-[0_10px_18px_rgba(31,122,79,0.15)]" : "text-[#425a53] hover:bg-[#edf6ef]"
              }`}
            >
              <Icon size={15} strokeWidth={2.2} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-[22px] border border-[#d8eadd] bg-[#e6f5eb] p-4 text-[#1b2d27] shadow-sm">
          <div className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#3d6d5a]">Mục tiêu</div>
          <div className="mt-2 text-[20px] font-extrabold leading-none">Học để</div>
          <div className="mt-1 text-[20px] font-extrabold leading-none">tiến xa hơn.</div>
          <div className="mt-3 text-[11px] text-[#4d685f]">Bạn đã giữ chuỗi 7 ngày</div>
          <button className="mt-4 w-full rounded-xl bg-[#1f7a4f] px-3 py-2 text-sm font-semibold text-white shadow-sm">
            Tiếp tục →
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-[1280px]">
          <header className="flex items-center justify-between gap-4 rounded-[18px] border border-[#dfeae5] bg-[#f7faf7] px-4 py-3 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <div className="relative w-full max-w-[500px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7b8a82]" size={16} />
              <input
                type="text"
                placeholder="Tìm kiếm học tập, công việc..."
                className="w-full rounded-xl border border-[#e3ece6] bg-white py-2.5 pl-9 pr-3 text-[13px] text-[#1d2d27] placeholder:text-[#7d8d86] outline-none focus:border-[#1f7a4f]"
              />
            </div>

            <div className="flex items-center gap-3">
              <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e9e4] bg-white text-[#4d5e59] hover:bg-[#edf6ef]" aria-label="Thông báo">
                <Bell size={16} />
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e9e4] bg-white text-[#4d5e59] hover:bg-[#edf6ef]" aria-label="Cài đặt">
                <Moon size={16} />
              </button>
              <button className="flex items-center gap-2 rounded-full border border-[#e2e9e4] bg-white px-2 py-1.5 text-sm font-semibold text-[#233c32]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1f7a4f] text-[11px] text-white">Đ</span>
                Đạt
                <ChevronDown size={14} className="text-[#63756d]" />
              </button>
            </div>
          </header>

          <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.8fr)_340px]">
            <div className="space-y-5">
              <section className="rounded-[22px] border border-[#dfeae5] bg-[#dfeee8] p-5 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-[18px] border border-[#b9d8c4] bg-[#edf8f1] text-[#1f7a4f]">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f7a4f] text-white">
                        <Sparkles size={18} />
                      </div>
                    </div>
                    <div>
                      <h1 className="text-[26px] font-extrabold leading-none tracking-[-0.04em] text-[#1d2d27]">Chào buổi sáng, Đạt!</h1>
                      <p className="mt-2 text-sm text-[#446055]">Hôm nay mình cùng hoàn thành những mục tiêu nhỏ nhé.</p>
                    </div>
                  </div>

                  <div className="rounded-[16px] border border-[#d5e7dc] bg-[#f1f9f4] p-3 text-right shadow-sm">
                    <div className="text-[12px] font-semibold text-[#5f766d]">Thứ Tư</div>
                    <div className="text-[18px] font-extrabold text-[#1d2d27]">17</div>
                    <div className="text-[11px] text-[#5f766d]">tháng 9, 2026</div>
                    <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#edf7ef] px-2 py-0.5 text-[10px] font-semibold text-[#1f7a4f]">
                      <div className="h-2 w-2 rounded-full bg-[#1f7a4f]" />
                      28°C
                    </div>
                  </div>
                </div>
              </section>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {quickStats.map((item) => (
                  <div key={item.label} className="rounded-[18px] border border-[#dfeae5] bg-white p-4 shadow-sm">
                    <div className="mb-4 flex items-start justify-between">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                        {item.label.includes("Việc") ? <CheckCircle2 size={18} /> : item.label.includes("Deadline") ? <Clock3 size={18} /> : item.label.includes("Thời gian") ? <Timer size={18} /> : <Flame size={18} />}
                      </div>
                      <div className={`h-2.5 w-2.5 rounded-full ${item.accent}`} />
                    </div>
                    <div className="text-[26px] font-extrabold leading-none text-[#1d2d27]">{item.value}</div>
                    <div className="mt-2 text-[13px] font-semibold text-[#1d2d27]">{item.label}</div>
                    <div className="mt-1 text-[11px] text-[#6c7e77]">{item.sub}</div>
                  </div>
                ))}
              </div>

              <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
                <section className="rounded-[20px] border border-[#dfeae5] bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-[17px] font-extrabold text-[#1d2d27]">Thời gian học tuần này</h2>
                    <span className="text-[12px] text-[#5f766d]">12 giờ 40 phút</span>
                  </div>

                  <div className="flex h-32 items-end gap-3">
                    {weekData.map((value, index) => (
                      <div key={weekLabels[index]} className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex h-full w-full items-end justify-center">
                          <div
                            className="w-full max-w-[22px] rounded-t-[10px] bg-gradient-to-t from-[#1f7a4f] to-[#6cc89d] shadow-sm"
                            style={{ height: `${value}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-semibold text-[#616f6a]">{weekLabels[index]}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-[20px] border border-[#dfeae5] bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-[17px] font-extrabold text-[#1d2d27]">Mức độ tập trung</h2>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="relative h-32 w-32">
                      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                        <circle cx="80" cy="80" r="62" fill="none" stroke="#e7efe9" strokeWidth="14" />
                        <circle cx="80" cy="80" r="62" fill="none" stroke="#1f7a4f" strokeWidth="14" strokeDasharray="389.56" strokeDashoffset="84.5" strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-[26px] font-extrabold leading-none text-[#1d2d27]">78%</div>
                          <div className="mt-1 text-[11px] font-semibold text-[#65776e]">Tập trung</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 space-y-3">
                      {[
                        { label: "Focus", value: "8h 20m", color: "bg-[#1f7a4f]" },
                        { label: "Nghỉ", value: "1h 10m", color: "bg-[#5a7ce8]" },
                        { label: "Khác", value: "40m", color: "bg-[#f2b45d]" },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center justify-between text-[12px] font-semibold">
                          <div className="flex items-center gap-2 text-[#5d736c]">
                            <span className={`inline-block h-2.5 w-2.5 rounded-full ${row.color}`} />
                            {row.label}
                          </div>
                          <span className="text-[#1d2d27]">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>

              <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                <section className="rounded-[20px] border border-[#dfeae5] bg-white p-5 shadow-sm">
                  <h2 className="mb-4 text-[17px] font-extrabold text-[#1d2d27]">Hoạt động gần đây</h2>
                  <div className="space-y-4">
                    {tasks.map((task) => (
                      <div key={task.title} className="flex items-center gap-3">
                        <div className={`flex h-5 w-5 items-center justify-center rounded-full ${task.done ? "bg-[#1f7a4f] text-white" : "border-2 border-[#dfeae5] text-transparent"}`}>
                          {task.done && <CheckCircle2 size={12} />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className={`text-[14px] font-semibold ${task.done ? "text-[#536b63] line-through" : "text-[#1d2d27]"}`}>
                            {task.title}
                          </div>
                          <div className="text-[11px] text-[#6d7d77]">{task.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-[20px] border border-[#dfeae5] bg-white p-5 shadow-sm">
                  <h2 className="mb-4 text-[17px] font-extrabold text-[#1d2d27]">Môn học gần đây</h2>
                  <div className="space-y-4">
                    {subjectProgress.map((subject) => (
                      <div key={subject.label}>
                        <div className="mb-1 flex items-center justify-between text-[13px] font-semibold text-[#233d35]">
                          <span>{subject.label}</span>
                          <span className="text-[#5d756d]">{subject.percent}%</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-[#edf2ee]">
                          <div className={`h-full rounded-full ${subject.color}`} style={{ width: `${subject.percent}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <section className="rounded-[20px] border border-[#dfeae5] bg-transparent">
                <h2 className="mb-3 text-[17px] font-extrabold text-[#1d2d27]">Thao tác nhanh</h2>
                <div className="grid gap-3 sm:grid-cols-4">
                  {[
                    { label: "Tạo công việc", color: "bg-[#1f7a4f]" },
                    { label: "Bắt đầu Focus", color: "bg-[#1f7a4f]" },
                    { label: "Thêm lịch học", color: "bg-[#1f7a4f]" },
                    { label: "Tạo Quiz AI", color: "bg-[#1f7a4f]" },
                  ].map((action) => (
                    <button key={action.label} className="rounded-[16px] border border-[#dfeae5] bg-[#eef7f1] p-3 text-left shadow-sm transition hover:bg-[#e6f5eb]">
                      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1f7a4f] text-white">
                        <Plus size={18} />
                      </div>
                      <div className="text-[12px] font-semibold text-[#1d2d27]">{action.label}</div>
                    </button>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-5">
              <section className="rounded-[20px] border border-[#dfeae5] bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[16px] font-extrabold text-[#1d2d27]">Lịch hôm nay</h3>
                  <button className="text-[12px] font-semibold text-[#1f7a4f]">Xem tất cả →</button>
                </div>
                <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#687b74]">Tháng 9, 2026</div>

                <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#677b75]">
                  {['T2','T3','T4','T5','T6','T7','CN'].map((day) => (
                    <div key={day} className="py-1">{day}</div>
                  ))}
                </div>

                <div className="mt-2 space-y-1">
                  {calendarDates.map((row, rowIndex) => (
                    <div key={rowIndex} className="grid grid-cols-7 gap-1">
                      {row.map((date, index) => (
                        <button
                          key={`${rowIndex}-${index}`}
                          className={`flex h-8 items-center justify-center rounded-lg text-[12px] font-semibold ${
                            date === 17 ? "bg-[#1f7a4f] text-white" : date ? "bg-transparent text-[#2e433d] hover:bg-[#edf6ef]" : "text-transparent"
                          }`}
                        >
                          {date ?? ""}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[20px] border border-[#dfeae5] bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[16px] font-extrabold text-[#1d2d27]">Công việc sắp tới</h3>
                  <button className="text-[12px] font-semibold text-[#1f7a4f]">Xem tất cả →</button>
                </div>

                <div className="space-y-3">
                  {agenda.map((item) => (
                    <div key={item.title} className="flex items-center justify-between rounded-[12px] bg-[#f5f9f6] p-2.5">
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13px] font-semibold text-[#233c34]">{item.title}</div>
                        <div className="mt-1 text-[11px] text-[#687e76]">{item.time}</div>
                      </div>
                      <span className={`ml-2 rounded-full px-2 py-1 text-[10px] font-bold ${item.tag === "Cao" ? "bg-[#ffe6e8] text-[#d3485f]" : "bg-[#eaf3ff] text-[#3b6fe6]"}`}>
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="overflow-hidden rounded-[22px] bg-[#0d5d49] p-5 text-white shadow-[0_14px_28px_rgba(13,93,73,0.25)]">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white/90">
                  <Sparkles size={12} /> AIOSTUDY AI
                </div>
                <h3 className="text-[28px] font-extrabold leading-tight">Bạn còn 7 ngày để ôn Tiếng Nhật.</h3>
                <p className="mt-3 text-[13px] leading-6 text-white/80">AI sẽ chia nhỏ mục tiêu thành các phiên học phù hợp với bạn — bao gồm ôn từ vựng, làm quiz và nghỉ ngơi hợp lý.</p>
                <button className="mt-5 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0d5d49] shadow-sm">
                  Tạo kế hoạch →
                </button>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
