import { Check, ChevronRight, Sparkles, TimerReset } from "../../assets/icons";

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

export default function PlannerPage() {
  return (
    <div className="min-h-screen bg-[#edf1ee] p-4 text-[#1b2b24]">
      <div className="mx-auto max-w-[1280px] rounded-[22px] border border-[#dfe9e2] bg-[#f4f6f4] p-4 shadow-[0_12px_30px_rgba(30,76,61,0.03)]">
        <div className="mb-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dff4e9] text-[#1e7a4d]">
              <Sparkles size={18} />
            </div>
            <div>
              <h1 className="text-[22px] font-black tracking-[-0.04em] text-[#1b2b24]">Smart Planner</h1>
              <p className="mt-1 text-[13px] text-[#61756d]">AI giúp bạn chia nhỏ mục tiêu thành kế hoạch học tập hợp lý.</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#d3eadc] bg-[#ebf9f0] px-3 py-1.5 text-[11px] font-semibold text-[#1e7a4d]">
            <span className="h-2 w-2 rounded-full bg-[#1e7a4d]" />
            AI Planner đang hoạt động
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.8fr_0.9fr]">
          <div>
            <div className="rounded-[18px] border border-[#dfeae5] bg-white p-4 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
              <h2 className="text-[17px] font-extrabold text-[#1b2b24]">Bạn muốn đạt mục tiêu gì?</h2>

              <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                <div className="rounded-[14px] bg-[#f4f7f5] p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71847d]">Mục tiêu</div>
                  <div className="mt-2 text-[15px] font-bold text-[#1e2e29]">Thi Tiếng Nhật N4</div>
                </div>
                <div className="rounded-[14px] bg-[#f4f7f5] p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71847d]">Ngày mục tiêu</div>
                  <div className="mt-2 text-[15px] font-bold text-[#1e2e29]">24/09/2026</div>
                </div>
                <div className="rounded-[14px] bg-[#f4f7f5] p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71847d]">Thời gian còn lại</div>
                  <div className="mt-2 text-[15px] font-bold text-[#1e2e29]">7 ngày</div>
                </div>
                <div className="rounded-[14px] bg-[#f4f7f5] p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71847d]">Tổng thời gian dự kiến</div>
                  <div className="mt-2 text-[15px] font-bold text-[#1e2e29]">14 giờ</div>
                </div>
                <div className="rounded-[14px] bg-[#f4f7f5] p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71847d]">Thời gian rảnh mỗi ngày</div>
                  <div className="mt-2 text-[15px] font-bold text-[#1e2e29]">2 giờ</div>
                </div>
                <div className="rounded-[14px] bg-[#f4f7f5] p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71847d]">Mức độ ưu tiên</div>
                  <div className="mt-2 text-[15px] font-bold text-[#1e2e29]">Cao</div>
                </div>
              </div>

              <button className="mt-4 rounded-[10px] bg-[#1f7a4f] px-4 py-2.5 text-[14px] font-bold text-white shadow-[0_10px_18px_rgba(31,122,79,0.2)]">
                Tạo kế hoạch với AI
              </button>
            </div>

            <div className="mt-4 rounded-[16px] border border-[#cfead7] bg-[#dff4e9] p-3 shadow-[0_8px_20px_rgba(31,122,79,0.04)]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-[540px] text-[15px] font-semibold text-[#1e2f29]">
                  AI đề xuất 2 giờ học/ngày, tập trung vào từ vựng, ngữ pháp và luyện đề.
                </div>
                <div className="flex items-center gap-2">
                  <button className="rounded-[10px] bg-[#1f7a4f] px-4 py-2 text-[13px] font-semibold text-white shadow-sm">Áp dụng kế hoạch</button>
                  <button className="rounded-[10px] border border-[#8cc1a7] bg-white/60 px-4 py-2 text-[13px] font-semibold text-[#1d5a45]">Điều chỉnh</button>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[18px] border border-[#dfeae5] bg-white p-3 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-[18px] font-extrabold text-[#1b2b24]">Kế hoạch 7 ngày</h3>
                <div className="flex items-center gap-2 rounded-full bg-[#edf8f2] px-2.5 py-1 text-[11px] font-semibold text-[#1e7a4d]">
                  <TimerReset size={12} />
                  2 giờ/ngày
                </div>
              </div>

              <div className="space-y-3">
                {planRows.map((day) => (
                  <div key={day.date} className="rounded-[12px] border border-[#e7ece8] bg-[#fbfdfb] p-2.5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <button className={`flex h-5 w-5 items-center justify-center rounded-full border ${day.completed ? "border-[#1e7a4d] bg-[#1e7a4d] text-white" : "border-[#b7c2bb] bg-white text-transparent"}`}>
                          {day.completed && <Check size={12} />}
                        </button>
                        <div>
                          <div className="text-[13px] font-bold text-[#1d2d29]">{day.day} · {day.date}</div>
                          <div className="text-[12px] text-[#647a74]">{day.duration}</div>
                        </div>
                      </div>

                      <div className="text-[12px] font-semibold text-[#1e7a4d]">{day.completed ? "Hoàn thành" : "Đang lên lịch"}</div>
                    </div>

                    <div className="space-y-1.5">
                      {day.tasks.map((task) => (
                        <div key={task.label} className="flex items-center gap-2">
                          <div className={`flex-1 rounded-[8px] px-2.5 py-1.5 text-[12px] font-semibold ${task.tone}`}>
                            {task.label} · {task.minutes} phút
                          </div>
                          <div className="h-2.5 w-14 overflow-hidden rounded-full bg-[#edf2ef]">
                            <div className={`h-full rounded-full ${day.completed ? "bg-[#1e7a4d]" : "bg-[#b7d8c9]"}`} style={{ width: `${day.completed ? 100 : 60}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-[18px] border border-[#dfeae5] bg-white p-3 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
              <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6f7d78]">Tiến độ mục tiêu</div>
              <div className="text-[26px] font-black text-[#1b2b24]">3/14 giờ</div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#edf2ef]">
                <div className="h-full w-[21%] rounded-full bg-[#1f7a4f]" />
              </div>
            </div>

            <div className="rounded-[18px] border border-[#f0e3c9] bg-[#f8efdd] p-3 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
              <div className="mb-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#836530]">Deadline</div>
              <div className="text-[26px] font-black text-[#1b2b24]">7 ngày</div>
              <div className="mt-2 text-[13px] text-[#5d4b2b]">còn lại</div>
            </div>

            <div className="rounded-[18px] border border-[#d8e3f7] bg-[#eef3ff] p-3 shadow-[0_8px_24px_rgba(29,72,59,0.02)]">
              <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4e5d8d]">Nếu bỏ lỡ hôm nay</div>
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
      </div>
    </div>
  );
}
