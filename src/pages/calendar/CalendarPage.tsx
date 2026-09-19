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
} from "../../assets/icons";
import CalendarDayCell from "../../components/calendar/CalendarDayCell";
import EventModal from "../../components/calendar/EventModal";
import MessengerActionButton from "../../components/common/MessengerActionButton";
import PageShell from "../../components/common/PageShell";
import SearchBar from "../../components/common/SearchBar";
import { useCalendarData } from "../../hooks/useCalendarData";

export default function CalendarPage() {
  const {
    calendarFilters,
    activeFilter,
    setActiveFilter,
    calendarDays,
    todayEvents,
    calendarDeadlines,
    isModalOpen,
    selectedDate,
    selectedEvent,
    monthLabel,
    todayDate,
    monthCursor,
    openModal,
    closeModal,
    addEvent,
    deleteEvent,
    goToToday,
    goToPreviousMonth,
    goToNextMonth,
  } = useCalendarData();

  const isToday = (day: number | null) => {
    if (day === null) return false;
    return (
      day === todayDate.getDate() &&
      monthCursor.getMonth() === todayDate.getMonth() &&
      monthCursor.getFullYear() === todayDate.getFullYear()
    );
  };

  const isSelected = (day: number | null) => day !== null && selectedDate === day;

  return (
    <PageShell maxWidth="1280px" className="bg-[#f5f7f5]">
      <div className="mx-auto">
        <div className="mb-4 rounded-[18px] border border-[#e7ece8] bg-[#f8faf8] px-3 py-2.5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f7a4f] text-white shadow-sm">
              <CalendarDays size={18} />
            </div>

            <div className="flex-1">
              <SearchBar
                icon={Search}
                placeholder="Tìm kiếm lịch học, deadline..."
                containerClassName="rounded-xl border-[#d8e3dc]"
                inputClassName="text-sm focus:border-[#2f8b64]"
              />
            </div>

            <div className="flex items-center gap-2">
              {[Bell, MessageSquareText, Moon].map((Icon) => (
                <MessengerActionButton key={Icon.toString()} icon={Icon} label="action" />
              ))}
              <button className="ml-1 flex items-center gap-2 rounded-full border border-[#dfeae5] bg-white px-2 py-1.5 text-sm font-semibold">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1f7a4f] text-xs text-white">Đ</span>
                Đạt
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-[26px] border border-[#e7ece8] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h1 className="text-[22px] font-extrabold tracking-[-0.04em] text-[#1b2b24]">Lịch học</h1>
              <p className="mt-1 text-sm text-[#667a72]">Theo dõi lịch học, lịch thi và deadline của bạn.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={goToPreviousMonth}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfeae5] bg-white text-[#485d56]"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="rounded-xl border border-[#dfeae5] bg-white px-4 py-2 text-sm font-semibold text-[#1b2b24] shadow-sm">
                {monthLabel}
              </div>

              <button
                type="button"
                onClick={goToNextMonth}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfeae5] bg-white text-[#485d56]"
              >
                <ChevronRight size={18} />
              </button>

              <button
                type="button"
                onClick={goToToday}
                className="ml-2 rounded-xl border border-[#dfeae5] bg-white px-3 py-2 text-sm font-semibold text-[#233c31]"
              >
                Hôm nay
              </button>

              <button
                type="button"
                onClick={() => openModal()}
                className="flex items-center gap-2 rounded-xl bg-[#1f7a4f] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_18px_rgba(31,122,79,0.25)]"
              >
                <Plus size={16} />
                Thêm sự kiện
              </button>
            </div>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {calendarFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  activeFilter === filter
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
                {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((day) => (
                  <div key={day} className="py-2">
                    {day}
                  </div>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-2">
                {calendarDays.map((cell, index) => (
                  <CalendarDayCell
                    key={cell.day === null ? `empty-${index}` : `day-${cell.day}`}
                    day={cell.day}
                    isToday={isToday(cell.day)}
                    isSelected={isSelected(cell.day)}
                    items={cell.items}
                    onClick={openModal}
                  />
                ))}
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
                  {calendarDeadlines.map((item) => (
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

      <EventModal
        isOpen={isModalOpen}
        selectedDate={selectedDate}
        selectedMonth={monthCursor}
        selectedEvent={selectedEvent}
        onClose={closeModal}
        onDelete={deleteEvent}
        onSave={addEvent}
      />
    </PageShell>
  );
}
