import {
  BarChart3,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  ListTodo,
  Sparkles,
  Target,
  TimerReset,
} from "../../assets/icons";
import PageShell from "../../components/common/PageShell";

const planRows = [
  {
    day: "Thứ Tư",
    date: "17/09",
    duration: "2 giờ",
    tasks: [
      { label: "Từ vựng bài 1–3", minutes: 45, tone: "bg-[#dff4e9] text-[#1e7a4d]" },
      { label: "Ngữ pháp 〜たい", minutes: 45, tone: "bg-[#e7f0ff] text-[#4567c8]" },
      { label: "Quiz ôn tập", minutes: 30, tone: "bg-[#fff1cf] text-[#b86f00]" },
    ],
    completed: true,
  },
  {
    day: "Thứ Năm",
    date: "18/09",
    duration: "2 giờ",
    tasks: [
      { label: "Từ vựng bài 4–6", minutes: 45, tone: "bg-[#dff4e9] text-[#1e7a4d]" },
      { label: "Ngữ pháp 〜たい", minutes: 45, tone: "bg-[#e7f0ff] text-[#4567c8]" },
      { label: "Luyện đọc", minutes: 30, tone: "bg-[#f3eafc] text-[#7341b8]" },
    ],
    completed: false,
  },
  {
    day: "Thứ Sáu",
    date: "19/09",
    duration: "2 giờ",
    tasks: [
      { label: "Từ vựng bài 7–9", minutes: 45, tone: "bg-[#dff4e9] text-[#1e7a4d]" },
      { label: "Ngữ pháp 〜たい", minutes: 45, tone: "bg-[#e7f0ff] text-[#4567c8]" },
      { label: "Luyện đề", minutes: 30, tone: "bg-[#fff1cf] text-[#b86f00]" },
    ],
    completed: false,
  },
  {
    day: "Thứ Bảy",
    date: "20/09",
    duration: "2 giờ",
    tasks: [
      { label: "Từ vựng bài 10–12", minutes: 45, tone: "bg-[#dff4e9] text-[#1e7a4d]" },
      { label: "Ngữ pháp 〜たい", minutes: 45, tone: "bg-[#e7f0ff] text-[#4567c8]" },
      { label: "Luyện nghe", minutes: 30, tone: "bg-[#f3eafc] text-[#7341b8]" },
    ],
    completed: false,
  },
  {
    day: "Chủ Nhật",
    date: "21/09",
    duration: "2 giờ",
    tasks: [
      { label: "Tổng ôn từ vựng", minutes: 45, tone: "bg-[#dff4e9] text-[#1e7a4d]" },
      { label: "Ngữ pháp tổng hợp", minutes: 45, tone: "bg-[#e7f0ff] text-[#4567c8]" },
      { label: "Quiz tổng hợp", minutes: 30, tone: "bg-[#fff1cf] text-[#b86f00]" },
    ],
    completed: false,
  },
  {
    day: "Thứ Hai",
    date: "22/09",
    duration: "2 giờ",
    tasks: [
      { label: "Luyện đề N4", minutes: 45, tone: "bg-[#dff4e9] text-[#1e7a4d]" },
      { label: "Sửa sai", minutes: 45, tone: "bg-[#e7f0ff] text-[#4567c8]" },
      { label: "Nghe hiểu", minutes: 30, tone: "bg-[#f3eafc] text-[#7341b8]" },
    ],
    completed: false,
  },
  {
    day: "Thứ Ba",
    date: "23/09",
    duration: "2 giờ",
    tasks: [
      { label: "Ôn tập cuối", minutes: 45, tone: "bg-[#dff4e9] text-[#1e7a4d]" },
      { label: "Ngữ pháp chốt", minutes: 45, tone: "bg-[#e7f0ff] text-[#4567c8]" },
      { label: "Mock test", minutes: 30, tone: "bg-[#fff1cf] text-[#b86f00]" },
    ],
    completed: false,
  },
];

const focusStat = [
  { label: "Mục tiêu", value: "N4", icon: Target, tone: "bg-[#eaf7ee] text-[#1e7a4d]" },
  { label: "Thời lượng", value: "2h/ngày", icon: Clock, tone: "bg-[#edf3ff] text-[#4567c8]" },
  { label: "Hoàn thành", value: "3/14h", icon: BarChart3, tone: "bg-[#fff4df] text-[#b86f00]" },
];

export default function PlannerPage() {
  return (
    <PageShell maxWidth="1280px" className="bg-[#f5f7f5]">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#dff4e9] text-[#1e7a4d] shadow-sm">
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="text-[26px] font-black tracking-[-0.06em] text-[#1b2b24]">Smart Planner</h1>
            <p className="mt-1 text-[13px] text-[#61756d]">AI giúp bạn chia nhỏ mục tiêu thành kế hoạch học tập rõ ràng.</p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#d3eadc] bg-[#ebf9f0] px-3 py-1.5 text-[11px] font-semibold text-[#1e7a4d] md:self-auto">
          <span className="h-2 w-2 rounded-full bg-[#1e7a4d]" />
          AI Planner đang hoạt động
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_360px]">
        <div className="space-y-4">
          <section className="rounded-[22px] border border-[#dfeae5] bg-white p-4 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[18px] font-extrabold text-[#1b2b24]">Mục tiêu học tập</h2>
              <button className="rounded-full border border-[#dfeae5] bg-[#f7faf8] px-2.5 py-1 text-[11px] font-semibold text-[#1d5a45]">
                7 ngày nữa
              </button>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ["Mục tiêu", "Thi Tiếng Nhật N4"],
                ["Ngày mục tiêu", "24/09/2026"],
                ["Thời gian còn lại", "7 ngày"],
                ["Tổng thời gian", "14 giờ"],
                ["Mỗi ngày", "2 giờ"],
                ["Mức độ ưu tiên", "Cao"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[14px] bg-[#f4f7f5] p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71847d]">{label}</div>
                  <div className="mt-2 text-[15px] font-bold text-[#1e2e29]">{value}</div>
                </div>
              ))}
            </div>

            <button className="mt-4 inline-flex items-center gap-2 rounded-[12px] bg-[#1f7a4f] px-4 py-2.5 text-[14px] font-bold text-white shadow-[0_10px_18px_rgba(31,122,79,0.2)]">
              <Sparkles size={15} />
              Tạo kế hoạch với AI
            </button>
          </section>

          <section className="rounded-[18px] border border-[#cfead7] bg-[#dff4e9] p-3 shadow-[0_8px_20px_rgba(31,122,79,0.04)]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[560px] text-[15px] font-semibold text-[#1e2f29]">
                AI đề xuất 2 giờ học/ngày, tập trung vào từ vựng, ngữ pháp và luyện đề để bạn duy trì nhịp học đều.
              </div>
              <div className="flex items-center gap-2">
                <button className="rounded-[10px] bg-[#1f7a4f] px-4 py-2 text-[13px] font-semibold text-white shadow-sm">
                  Áp dụng kế hoạch
                </button>
                <button className="rounded-[10px] border border-[#8cc1a7] bg-white/60 px-4 py-2 text-[13px] font-semibold text-[#1d5a45]">
                  Điều chỉnh
                </button>
              </div>
            </div>
          </section>

          <section className="rounded-[20px] border border-[#dfeae5] bg-white p-3 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#edf8f2] text-[#1e7a4d]">
                  <ListTodo size={16} />
                </div>
                <h3 className="text-[18px] font-extrabold text-[#1b2b24]">Kế hoạch 7 ngày</h3>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#edf8f2] px-2.5 py-1 text-[11px] font-semibold text-[#1e7a4d]">
                <TimerReset size={12} />
                2 giờ/ngày
              </div>
            </div>

            <div className="space-y-3">
              {planRows.map((day) => (
                <div key={day.date} className="rounded-[14px] border border-[#e7ece8] bg-[#fbfdfb] p-2.5">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          day.completed ? "border-[#1e7a4d] bg-[#1e7a4d] text-white" : "border-[#b7c2bb] bg-white text-transparent"
                        }`}
                        aria-label={`Đánh dấu ${day.day}`}
                      >
                        {day.completed && <Check size={12} />}
                      </button>
                      <div>
                        <div className="text-[13px] font-bold text-[#1d2d29]">
                          {day.day} · {day.date}
                        </div>
                        <div className="text-[12px] text-[#647a74]">{day.duration}</div>
                      </div>
                    </div>

                    <div className="text-[11px] font-semibold text-[#1e7a4d]">
                      {day.completed ? "Hoàn thành" : "Đang lên lịch"}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {day.tasks.map((task) => (
                      <div key={task.label} className="flex items-center gap-2">
                        <div className={`flex-1 rounded-[8px] px-2.5 py-1.5 text-[12px] font-semibold ${task.tone}`}>
                          {task.label} · {task.minutes} phút
                        </div>
                        <div className="h-2.5 w-14 overflow-hidden rounded-full bg-[#edf2ef]">
                          <div
                            className={`h-full rounded-full ${day.completed ? "bg-[#1e7a4d]" : "bg-[#b7d8c9]"}`}
                            style={{ width: `${day.completed ? 100 : 60}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="rounded-[20px] border border-[#dfeae5] bg-white p-4 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
            <div className="mb-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6f7d78]">
              <BarChart3 size={12} />
              Tiến độ mục tiêu
            </div>
            <div className="text-[28px] font-black text-[#1b2b24]">3/14 giờ</div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#edf2ef]">
              <div className="h-full w-[21%] rounded-full bg-[#1f7a4f]" />
            </div>
          </div>

          {focusStat.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-[18px] border border-[#dfeae5] bg-[#f9faf9] p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.tone}`}>
                    <Icon size={15} />
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#687872]">{item.label}</div>
                    <div className="mt-1 text-[18px] font-black text-[#1b2b24]">{item.value}</div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="rounded-[20px] border border-[#f0e3c9] bg-[#f8efdd] p-4 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
            <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#836530]">
              <CalendarDays size={12} />
              Deadline
            </div>
            <div className="text-[28px] font-black text-[#1b2b24]">7 ngày</div>
            <div className="mt-2 text-[13px] text-[#5d4b2b]">còn lại</div>
          </div>

          <div className="rounded-[20px] border border-[#d8e3f7] bg-[#eef3ff] p-4 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4e5d8d]">Nếu bỏ lỡ hôm nay</div>
            <p className="text-[13px] leading-6 text-[#2d3c50]">
              AI sẽ phân bổ thêm 2 giờ vào 6 ngày còn lại để bạn vẫn giữ tiến độ mục tiêu.
            </p>
          </div>

          <button className="flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#1f7a4f] px-4 py-3 text-[14px] font-bold text-white shadow-[0_10px_18px_rgba(31,122,79,0.18)]">
            Sắp xếp lại kế hoạch
            <ChevronRight size={16} />
          </button>
        </aside>
      </div>
    </PageShell>
  );
}
