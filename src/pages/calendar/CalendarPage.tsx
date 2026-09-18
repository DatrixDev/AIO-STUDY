import {
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleDashed,
  MessageSquareText,
  Moon,
  Plus,
  Search,
  X,
} from "../../assets/icons";
import { useState } from "react";

const filters = ["Tất cả", "Lịch học", "Deadline", "Thi cử", "Nhóm học"];

const calendarDays = [
  { day: 1, items: [{ label: "Tiếng Nhật N4 · 08:00", tone: "green" }] },
  { day: 2 },
  { day: 3, items: [{ label: "Thi CSDL", tone: "amber" }] },
  { day: 4 },
  { day: 5, items: [{ label: "Họp nhóm AI", tone: "blue" }] },
  { day: 6 },
  { day: 7 },
  { day: 8, items: [{ label: "Nộp báo cáo mạng", tone: "red" }] },
  { day: 9 },
  { day: 10 },
  { day: 11 },
  { day: 12, items: [{ label: "Họp nhóm AI", tone: "blue" }] },
  { day: 13 },
  { day: 14 },
  { day: 15 },
  { day: 16 },
  { day: 17, items: [{ label: "Tiếng Nhật N4 · 08:00", tone: "green" }] },
  { day: 18 },
  { day: 19 },
  { day: 20, items: [{ label: "Nộp báo cáo mạng", tone: "red" }] },
  { day: 21 },
  { day: 22 },
  { day: 23 },
  { day: 24, items: [{ label: "Thi CSDL", tone: "amber" }] },
  { day: 25 },
  { day: 26 },
  { day: 27 },
  { day: 28, items: [{ label: "Họp nhóm AI", tone: "blue" }] },
  { day: 29 },
  { day: 30 },
];

const todayEvents = [
  { time: "08:00", title: "Tiếng Nhật N4", location: "Phòng A203", color: "bg-[#d7f4e3] text-[#1f7a4f]" },
  { time: "13:30", title: "Họp nhóm AI", location: "Online", color: "bg-[#dfe9ff] text-[#355ed8]" },
  { time: "19:00", title: "Ôn CSDL", location: "Focus mode", color: "bg-[#ffefcc] text-[#b56d00]" },
];

const deadlines = [
  { title: "Báo cáo Lập trình mạng", left: "Còn 3 ngày", tone: "bg-[#dff4ea] text-[#1f7a4f]" },
  { title: "Bài tập AI", left: "Còn 7 ngày", tone: "bg-[#f4f0ff] text-[#5a47a8]" },
];

export default function CalendarPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  const openModal = (day?: number) => {
    setSelectedDate(day ?? null);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-[#f2f6f3] px-6 py-5 text-[#1b2b24]">
      <div className="mx-auto max-w-[1310px]">
        <div className="mb-5 text-[12px] font-medium text-[#7a8c85]">StudyFlow — Lịch học</div>

        <div className="rounded-[18px] border-[2px] border-[#2f8b64] bg-[#f5faf7] p-3 shadow-[0_0_0_1px_rgba(47,139,100,0.08)]">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f7a4f] text-white shadow-sm">
              <CalendarDays size={18} />
            </div>

            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8c85]" size={16} />
              <input
                type="text"
                placeholder="Tìm kiếm lịch học, deadline..."
                className="w-full rounded-xl border border-[#d8e3dc] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1b2b24] placeholder:text-[#7a8c85] outline-none focus:border-[#2f8b64]"
              />
            </div>

            <div className="flex items-center gap-2">
              {[Bell, MessageSquareText, Moon].map((Icon, index) => (
                <button
                  key={index}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfeae5] bg-white text-[#4a615a] hover:bg-[#edf7ef]"
                  aria-label="Action icon"
                >
                  <Icon size={16} />
                </button>
              ))}
              <button className="ml-1 flex items-center gap-2 rounded-full border border-[#dfeae5] bg-white px-2 py-1.5 text-sm font-semibold">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1f7a4f] text-xs text-white">Đ</span>
                Đạt
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[26px] bg-[#f3f5f3] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
          <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h1 className="text-[22px] font-extrabold tracking-[-0.04em] text-[#1b2b24]">Lịch học</h1>
              <p className="mt-1 text-sm text-[#667a72]">Theo dõi lịch học, lịch thi và deadline của bạn.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfeae5] bg-white text-[#485d56]">
                <ChevronLeft size={18} />
              </button>

              <div className="rounded-xl border border-[#dfeae5] bg-white px-4 py-2 text-sm font-semibold text-[#1b2b24] shadow-sm">
                Tháng 9, 2026
              </div>

              <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfeae5] bg-white text-[#485d56]">
                <ChevronRight size={18} />
              </button>

              <button className="ml-2 rounded-xl border border-[#dfeae5] bg-white px-3 py-2 text-sm font-semibold text-[#233c31]">
                Hôm nay
              </button>

              <button
                onClick={() => openModal()}
                className="flex items-center gap-2 rounded-xl bg-[#1f7a4f] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_18px_rgba(31,122,79,0.25)]"
              >
                <Plus size={16} />
                Thêm sự kiện
              </button>
            </div>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {filters.map((filter, index) => (
              <button
                key={filter}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  index === 0
                    ? "border-[#dfeae5] bg-white text-[#203a32]"
                    : index === 1
                      ? "border-[#1f7a4f] bg-[#dfeee6] text-[#1f7a4f]"
                      : "border-[#dfeae5] bg-[#f6f8f6] text-[#576c66]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.7fr)_330px]">
            <section className="rounded-[22px] border border-[#dfeae5] bg-white p-3 shadow-[0_10px_24px_rgba(28,74,55,0.03)]">
              <div className="grid grid-cols-7 gap-2 text-center text-[12px] font-bold text-[#62746e]">
                {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day) => (
                  <div key={day} className="py-2">{day}</div>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-2">
                {Array.from({ length: 35 }, (_, index) => {
                  const value = index + 1;
                  const eventData = calendarDays.find((item) => item.day === value);
                  const isToday = value === 17;

                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => openModal(value)}
                      className={`min-h-[118px] w-full rounded-[14px] border border-[#edf1ee] bg-[#fdfefd] p-2 text-left ${isToday ? "ring-2 ring-[#1f7a4f]/20" : ""}`}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className={`text-[12px] font-semibold ${isToday ? "text-[#1f7a4f]" : "text-[#2f3c38]"}`}>
                          {value}
                        </span>
                        {isToday && <span className="h-2 w-2 rounded-full bg-[#1f7a4f]" />}
                      </div>

                      <div className="space-y-1.5">
                        {eventData?.items?.map((item, idx) => (
                          <div
                            key={`${value}-${idx}`}
                            className={`rounded-[8px] px-2 py-1 text-[10px] font-semibold ${
                              item.tone === "green"
                                ? "bg-[#dff4e9] text-[#1f7a4f]"
                                : item.tone === "amber"
                                  ? "bg-[#fff0cf] text-[#af6d00]"
                                  : item.tone === "blue"
                                    ? "bg-[#dfeaff] text-[#3e66d8]"
                                    : "bg-[#ffe0e0] text-[#b33232]"
                            }`}
                          >
                            {item.label}
                          </div>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <aside className="space-y-5">
              <section className="rounded-[22px] border border-[#dfeae5] bg-white p-4 shadow-[0_10px_24px_rgba(28,74,55,0.03)]">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-[15px] font-extrabold text-[#1b2b24]">Sự kiện hôm nay</h2>
                  <button className="rounded-full bg-[#edf7ef] px-2 py-1 text-[10px] font-bold text-[#1f7a4f]">Hôm nay</button>
                </div>

                <div className="space-y-4 pl-2">
                  {todayEvents.map((event, index) => (
                    <div key={event.time} className="flex gap-3">
                      <div className="flex w-12 flex-col items-center">
                        <span className="text-[11px] font-bold text-[#576d67]">{event.time}</span>
                        {index < todayEvents.length - 1 && <div className="mt-2 h-12 w-px bg-[#dfeae5]" />}
                      </div>

                      <div className={`flex-1 rounded-[12px] px-3 py-2 text-sm font-semibold ${event.color}`}>
                        <div className="font-bold">{event.title}</div>
                        <div className="mt-1 text-[11px] opacity-80">{event.location}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[22px] border border-[#dfeae5] bg-white p-4 shadow-[0_10px_24px_rgba(28,74,55,0.03)]">
                <h2 className="mb-3 text-[15px] font-extrabold text-[#1b2b24]">Deadline sắp tới</h2>
                <div className="space-y-3">
                  {deadlines.map((item) => (
                    <div key={item.title} className="flex items-center justify-between gap-3 rounded-[12px] bg-[#f7f9f7] p-2.5">
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-[#213b32]">{item.title}</div>
                        <div className="mt-1 text-[11px] text-[#677d75]">Bắt đầu từ hôm nay</div>
                      </div>
                      <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${item.tone}`}>{item.left}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[22px] border border-[#dfeae5] bg-[#f0f4ff] p-4 text-[#233c31] shadow-[0_10px_24px_rgba(28,74,55,0.03)]">
                <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#51676f]">
                  <CircleDashed size={14} />
                  Mẹo hôm nay
                </div>
                <p className="mt-3 text-[15px] font-semibold leading-6">
                  Hoàn thành việc khó nhất vào buổi sáng.
                </p>
              </section>
            </aside>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed bottom-8 left-1/2 w-[560px] -translate-x-1/2 rounded-[18px] border border-[#dfeae5] bg-white p-4 shadow-[0_20px_50px_rgba(25,60,46,0.12)]">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[16px] font-extrabold text-[#1b2b24]">
              {selectedDate ? `Thêm sự kiện • Ngày ${selectedDate}` : "Thêm sự kiện"}
            </h3>
            <button
              type="button"
              onClick={closeModal}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f4f2] text-[#4d5f5a]"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Tên sự kiện</label>
            <input defaultValue="Tiếng Nhật N4" className="w-full rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none" />
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Loại</label>
            <select defaultValue="Lịch học" className="w-full rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none">
              <option>Lịch học</option>
              <option>Deadline</option>
              <option>Thi cử</option>
              <option>Nhóm học</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Ngày giờ</label>
            <input defaultValue="17/09/2026 • 08:00" className="w-full rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none" />
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Môn học</label>
            <input defaultValue="Tiếng Nhật" className="w-full rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none" />
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Màu</label>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff4e9] text-[#1f7a4f] font-bold">G</div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffe0e0] text-[#b33232] font-bold">R</div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff0cf] text-[#af6d00] font-bold">A</div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dfeaff] text-[#3e66d8] font-bold">B</div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Nhắc nhở</label>
            <select defaultValue="1 ngày trước" className="w-full rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none">
              <option>1 ngày trước</option>
              <option>3 giờ trước</option>
              <option>1 giờ trước</option>
              <option>Không nhắc</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button className="rounded-xl bg-[#1f7a4f] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_18px_rgba(31,122,79,0.25)]">
            Lưu sự kiện
          </button>
          </div>
        </div>
      )}
    </div>
  );
}
