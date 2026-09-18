import { useState } from "react";
import { ChevronDown, Circle } from "../../assets/icons";
import QuickActionCard from "../../components/dashboard/QuickActionCard";
import StatCard from "../../components/dashboard/StatCard";
import { useDashboardData } from "../../hooks/useDashboardData";

export default function DashboardPage() {
  const {
    summaryCards,
    weekBars,
    chartDays,
    subjectCards,
    quickActions,
    activity,
    activityIcons,
    headerActions,
    searchPlaceholder,
    welcome,
    focusBreakdown,
    searchIcon: Search,
    todayBadge,
    visibleTasks,
    tasks,
    completedTasks,
    selectedQuickAction,
    setSelectedQuickAction,
    searchTerm,
    setSearchTerm,
    toggleTask,
    addTask,
    targetIcon: Target,
    showAllTasks,
    setShowAllTasks,
    isNightMode,
    setIsNightMode,
    notificationCount,
    setNotificationCount,
    currentQuickActionText,
  } = useDashboardData();

  const [quickDraft, setQuickDraft] = useState("");
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [selectedCalendarDay, setSelectedCalendarDay] = useState(17);
  const [calendarMonthCursor, setCalendarMonthCursor] = useState(new Date(2026, 8, 1));
  const [showAllCalendar, setShowAllCalendar] = useState(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [selectedCalendarEvent, setSelectedCalendarEvent] = useState<number>(0);

  const calendarEvents: Record<string, { title: string; time: string; type: string; note: string; tone: string }[]> = {
    "2026-9-17": [
      { title: "Ôn ngữ pháp N4", time: "08:30", type: "Lịch học", note: "Học từ vựng + ngữ pháp cơ bản", tone: "bg-[#dff4e9] text-[#1f7a4f]" },
      { title: "Focus 25 phút", time: "20:00", type: "Focus", note: "Làm bài luyện nghe tiếng Nhật", tone: "bg-[#dfeaff] text-[#3e66d8]" },
    ],
    "2026-9-18": [{ title: "Lập trình mạng", time: "19:00", type: "Deadline", note: "Nộp bài lab tuần 3", tone: "bg-[#ffe0e0] text-[#b33232]" }],
    "2026-9-20": [
      { title: "Bài tập AI", time: "18:00", type: "Bài tập", note: "Hoàn thiện task 2", tone: "bg-[#fff0cf] text-[#af6d00]" },
      { title: "Ôn từ vựng", time: "21:00", type: "Lịch học", note: "Luyện từ vựng 30 từ mới", tone: "bg-[#dff4e9] text-[#1f7a4f]" },
    ],
    "2026-9-22": [{ title: "Quiz tiếng Nhật", time: "17:30", type: "Thi cử", note: "Câu hỏi theo chủ đề N4", tone: "bg-[#f3ebff] text-[#6a47d5]" }],
    "2026-9-25": [{ title: "Học hội thoại", time: "08:00", type: "Lịch học", note: "Mở bài hội thoại 5 phút", tone: "bg-[#dff4e9] text-[#1f7a4f]" }],
  };

  const getEventKey = (day: number, month: number, year: number) => `${year}-${month + 1}-${day}`;

  const currentEventKey = getEventKey(selectedCalendarDay, calendarMonthCursor.getMonth(), calendarMonthCursor.getFullYear());
  const currentDayEvents = calendarEvents[currentEventKey] ?? [];
  const activeCalendarEvent = currentDayEvents[selectedCalendarEvent] ?? currentDayEvents[0];

  const monthLabel = new Intl.DateTimeFormat("vi-VN", { month: "long", year: "numeric" }).format(calendarMonthCursor);
  const firstDayOfMonth = new Date(calendarMonthCursor.getFullYear(), calendarMonthCursor.getMonth(), 1);
  const firstWeekdayIndex = (firstDayOfMonth.getDay() + 6) % 7;

  const monthGridDays = Array.from({ length: 42 }, (_, index) => {
    const dayNumber = index - firstWeekdayIndex + 1;
    const actualDate = new Date(calendarMonthCursor.getFullYear(), calendarMonthCursor.getMonth(), dayNumber);
    const inCurrentMonth = actualDate.getMonth() === calendarMonthCursor.getMonth();

    return {
      dayNumber: actualDate.getDate(),
      inCurrentMonth,
      date: actualDate,
      key: getEventKey(actualDate.getDate(), actualDate.getMonth(), actualDate.getFullYear()),
    };
  });

  const WelcomeIcon = welcome.icon;

  const handleHeaderAction = (label: string) => {
    if (label === "Đêm") {
      setIsNightMode((value) => !value);
      return;
    }

    if (label === "Thông báo") {
      setNotificationCount((count) => (count > 0 ? count - 1 : 0));
      setSelectedQuickAction("Tạo công việc");
      return;
    }

    setSelectedQuickAction("Bắt đầu Focus");
  };

  return (
    <div className={`min-h-screen p-4 text-[#1b2b24] ${isNightMode ? "bg-[#18201d] text-white" : "bg-[#f5f5f3]"}`}>
      <div className="flex gap-5">
        <div className="min-w-0 flex-1">
          <header className="mb-4 flex items-center justify-between rounded-[18px] border border-[#e7ece8] bg-[#f8faf8] px-4 py-3 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <div className="relative w-full max-w-[520px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7d8f8a]" size={16} />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-xl border border-[#e6ece7] bg-white py-2.5 pl-9 pr-3 text-[13px] placeholder:text-[#7d8f8a] focus:outline-none focus:ring-2 focus:ring-[#dfeee7]"
              />
            </div>

            <div className="ml-4 flex items-center gap-3">
              {headerActions.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => handleHeaderAction(label)}
                  className={`relative flex h-9 w-9 items-center justify-center rounded-full border bg-white text-[#4b5d57] hover:bg-[#edf7ef] ${isNightMode ? "border-[#2a3b38] bg-[#1d2a28] text-[#d8f7eb]" : "border-[#e7ece8]"}`}
                >
                  <Icon size={16} />
                  {label === "Thông báo" && notificationCount > 0 ? (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d75f58] px-1 text-[9px] font-bold text-white">
                      {notificationCount}
                    </span>
                  ) : null}
                </button>
              ))}
              <button className={`flex items-center gap-2 rounded-full border bg-white px-2 py-1.5 text-sm font-semibold text-[#233d35] ${isNightMode ? "border-[#2a3b38] bg-[#1d2a28] text-[#edfdf5]" : "border-[#e7ece8]"}`}>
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
                  <WelcomeIcon size={18} />
                </div>
              </div>

              <div>
                <h1 className="text-[20px] font-extrabold leading-none tracking-[-0.04em] text-[#1d2d29]">{welcome.title}</h1>
                <p className="mt-1 text-[13px] text-[#4d655d]">{welcome.subtitle}</p>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#d5e6da] bg-white/70 px-4 py-3 text-center shadow-sm backdrop-blur-sm">
              <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#677a73]">{todayBadge.weekday}</div>
              <div className="mt-1 text-[34px] font-black leading-none text-[#1d2d29]">{todayBadge.day}</div>
              <div className="mt-1 text-[11px] text-[#687a73]">{todayBadge.month}</div>
              <div className="mt-2 flex items-center justify-center gap-1 text-[12px] text-[#4d655d]">
                <Circle size={10} fill="currentColor" strokeWidth={0} />
                28°C
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((card) => {
              const Icon =
                card.label.includes("hôm")
                  ? Circle
                  : card.label.includes("Deadline")
                    ? Target
                    : card.label.includes("Tập trung")
                      ? Circle
                      : Target;

              return <StatCard key={card.label} {...card} icon={Icon} />;
            })}
          </div>

          <div className={`mt-3 rounded-[16px] border px-3 py-2 text-[12px] ${isNightMode ? "border-[#2a3b38] bg-[#1d2a28] text-[#d7f5e8]" : "border-[#e6ece8] bg-[#f7faf8] text-[#4a6159]"}`}>
            {currentQuickActionText}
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
                  {focusBreakdown.map((item) => (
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
                {activity.map((item, index) => {
                  const ActivityIcon = activityIcons[index];

                  return (
                    <div key={item} className="flex items-center gap-3 rounded-xl bg-[#f7faf8] p-3">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dfeee7] text-[#1a5d45]">
                        <ActivityIcon size={12} />
                      </div>
                      <span className="text-[13px] text-[#3d504a]">{item}</span>
                    </div>
                  );
                })}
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
              <QuickActionCard
                key={action.label}
                label={action.label}
                icon={action.icon}
                isActive={selectedQuickAction === action.label}
                onClick={() => {
                  setSelectedQuickAction(action.label);
                  if (action.label === "Tạo công việc") {
                    setQuickDraft("");
                    setShowAllTasks(true);
                  }
                  if (action.label === "Bắt đầu Focus") {
                    setFocusMinutes(25);
                  }
                }}
                tone={index % 2 === 0 ? "bg-[#dfeee7]" : index === 1 ? "bg-[#eaf3ff]" : index === 2 ? "bg-[#fdf3ea]" : "bg-[#f3f0ff]"}
              />
            ))}
          </div>

          {selectedQuickAction ? (
            <div className={`mt-4 rounded-[22px] border p-4 ${isNightMode ? "border-[#2a3b38] bg-[#1d2a28]" : "border-[#e7ece8] bg-white"}`}>
              {selectedQuickAction === "Tạo công việc" ? (
                <div>
                  <div className={`mb-2 text-[13px] font-semibold ${isNightMode ? "text-[#d9efe4]" : "text-[#1a5d45]"}`}>
                    Thêm công việc mới
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={quickDraft}
                      onChange={(event) => setQuickDraft(event.target.value)}
                      placeholder="Nhập tên công việc..."
                      className={`flex-1 rounded-xl border px-3 py-2.5 text-[13px] outline-none ${isNightMode ? "border-[#35514a] bg-[#1a2b27] text-white placeholder:text-[#9bb7af]" : "border-[#dfe9e4] bg-[#f7faf8] text-[#1f2d2a] placeholder:text-[#7d8f8a]"}`}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        addTask(quickDraft);
                        setQuickDraft("");
                        setShowAllTasks(true);
                      }}
                      className="rounded-xl bg-[#1a5d45] px-4 py-2.5 text-[12px] font-semibold text-white"
                    >
                      Thêm
                    </button>
                  </div>
                </div>
              ) : null}

              {selectedQuickAction === "Bắt đầu Focus" ? (
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className={`text-[13px] font-semibold ${isNightMode ? "text-[#d9efe4]" : "text-[#1a5d45]"}`}>
                      Focus Mode đã sẵn sàng
                    </div>
                    <div className={`mt-1 text-[12px] ${isNightMode ? "text-[#dfeae8]" : "text-[#60776f]"}`}>
                      {focusMinutes} phút học tập liên tục
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFocusMinutes((value) => (value === 25 ? 50 : 25))}
                    className="rounded-xl bg-[#1a5d45] px-4 py-2 text-[12px] font-semibold text-white"
                  >
                    {focusMinutes === 25 ? "Bắt đầu 25p" : "Bắt đầu 50p"}
                  </button>
                </div>
              ) : null}

              {selectedQuickAction === "Thêm lịch học" ? (
                <div>
                  <div className={`mb-2 text-[13px] font-semibold ${isNightMode ? "text-[#d9efe4]" : "text-[#1a5d45]"}`}>
                    Lịch học đã được tạo
                  </div>
                  <div className={`rounded-xl px-3 py-2 text-[12px] ${isNightMode ? "bg-[#23352f] text-[#dfeae8]" : "bg-[#f7faf8] text-[#536b64]"}`}>
                    Buổi học Tiếng Nhật N4 - 19:00, Hôm nay • Phần ngữ pháp + từ vựng
                  </div>
                </div>
              ) : null}

              {selectedQuickAction === "Tạo Quiz AI" ? (
                <div>
                  <div className={`mb-2 text-[13px] font-semibold ${isNightMode ? "text-[#d9efe4]" : "text-[#1a5d45]"}`}>
                    Quiz AI đang chuẩn bị
                  </div>
                  <div className={`rounded-xl px-3 py-2 text-[12px] ${isNightMode ? "bg-[#23352f] text-[#dfeae8]" : "bg-[#f7faf8] text-[#536b64]"}`}>
                    Tạo bộ 8 câu hỏi theo mức N4 và theo tiến độ học của bạn.
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <aside className="w-[300px] shrink-0 space-y-4">
          <div className={`rounded-[22px] border p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)] ${isNightMode ? "border-[#2a3b38] bg-[#1d2a28]" : "border-[#e6ece8] bg-white"}`}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className={`text-[16px] font-extrabold ${isNightMode ? "text-white" : "text-[#1b2b24]"}`}>Lịch hôm nay</h3>
              <button
                type="button"
                onClick={() => {
                  setCalendarMonthCursor(new Date(2026, 8, selectedCalendarDay));
                  setSelectedCalendarEvent(0);
                  setIsCalendarModalOpen(true);
                  setShowAllCalendar(true);
                }}
                className={`text-[12px] font-semibold ${isNightMode ? "text-[#d9efe4]" : "text-[#1a5d45]"}`}
              >
                {showAllCalendar ? "Thu gọn →" : "Xem tất cả →"}
              </button>
            </div>

            <div className={`rounded-xl p-2 text-center ${isNightMode ? "bg-[#23352f]" : "bg-[#f4f6f5]"}`}>
              <div className={`mb-3 text-[12px] font-medium uppercase tracking-[0.08em] ${isNightMode ? "text-[#dfeae8]" : "text-[#6e7f79]"}`}>{monthLabel}</div>
              <div className="grid grid-cols-7 gap-1 text-[11px] font-semibold text-[#697d77]">
                {['T2','T3','T4','T5','T6','T7','CN'].map((d) => <div key={d} className="py-1">{d}</div>)}
                {monthGridDays.map((item, index) => {
                  const dateNumber = item.dayNumber;
                  const hasEvent = Boolean(calendarEvents[item.key]);
                  const isSelected = item.inCurrentMonth && dateNumber === selectedCalendarDay && item.date.getMonth() === calendarMonthCursor.getMonth() && item.date.getFullYear() === calendarMonthCursor.getFullYear();

                  return (
                    <button
                      key={`mini-${index}`}
                      type="button"
                      onClick={() => {
                        setSelectedCalendarDay(dateNumber);
                        setSelectedCalendarEvent(0);
                        if (!item.inCurrentMonth) {
                          setCalendarMonthCursor(new Date(item.date.getFullYear(), item.date.getMonth(), 1));
                        }
                      }}
                      className={`flex h-7 items-center justify-center rounded-md text-[11px] ${
                        item.inCurrentMonth
                          ? isSelected
                            ? "bg-[#1a5d45] text-white"
                            : hasEvent
                              ? isNightMode
                                ? "bg-[#2b4a43] text-[#eafff3]"
                                : "bg-[#e4efe6] text-[#1d2d29]"
                              : isNightMode
                                ? "text-[#dfeae8]"
                                : "text-[#616d69]"
                          : "opacity-30"
                      }`}
                    >
                      {item.inCurrentMonth ? dateNumber : ""}
                    </button>
                  );
                })}
              </div>
            </div>

            {showAllCalendar ? (
              <div className={`mt-3 rounded-xl p-3 ${isNightMode ? "bg-[#23352f]" : "bg-[#f7faf8]"}`}>
                <div className={`mb-2 text-[12px] font-semibold ${isNightMode ? "text-[#d9efe4]" : "text-[#1a5d45]"}`}>
                  Sự kiện ngày {selectedCalendarDay}
                </div>
                <div className="space-y-2">
                  {(currentDayEvents.length ? currentDayEvents : [{ title: "Không có lịch học nào", time: "-", type: "Trống", note: "Không có sự kiện", tone: "bg-[#edf2ef] text-[#526964]" }]).map((event, index) => (
                    <button
                      key={`${selectedCalendarDay}-${event.title}-${index}`}
                      type="button"
                      onClick={() => {
                        setSelectedCalendarEvent(index);
                        setIsCalendarModalOpen(true);
                      }}
                      className={`w-full rounded-lg px-2 py-1.5 text-left text-[11px] ${event.tone} ${isNightMode ? "opacity-95" : ""}`}
                    >
                      {event.title} · {event.time}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

<div className={`rounded-[22px] border p-4 shadow-[0_2px_0_rgba(0,0,0,0.02)] ${isNightMode ? "border-[#2a3b38] bg-[#1d2a28]" : "border-[#e6ece8] bg-white"}`}>
              <div className="mb-3 flex items-center justify-between">
                <h3 className={`text-[16px] font-extrabold ${isNightMode ? "text-white" : "text-[#1b2b24]"}`}>Công việc sắp tới</h3>
                <button
                  type="button"
                  onClick={() => setShowAllTasks((value) => !value)}
                  className={`text-[12px] font-semibold ${isNightMode ? "text-[#d9efe4]" : "text-[#1a5d45]"}`}
                >
                  {showAllTasks ? "Thu gọn →" : "Xem tất cả →"}
                </button>
              </div>
              <div className="space-y-3">
                {visibleTasks.length > 0 ? (
                  visibleTasks.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => toggleTask(item.title)}
                      className={`flex w-full items-center justify-between rounded-xl p-3 text-left transition hover:bg-[#eef5f1] ${isNightMode ? "bg-[#23352f]" : "bg-[#f7faf8]"}`}
                      aria-pressed={item.done}
                    >
                      <div className="min-w-0 flex-1">
                        <div className={`truncate text-[13px] font-semibold ${item.done ? "text-[#758a83] line-through" : isNightMode ? "text-white" : "text-[#1b2b24]"}`}>
                          {item.title}
                        </div>
                        <div className={`mt-1 text-[11px] ${item.done ? "text-[#8aa19b]" : isNightMode ? "text-[#d7e4e1]" : "text-[#62776f]"}`}>{item.date}</div>
                      </div>
                      <span className={`whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-bold ${item.tag === "Cao" ? "bg-[#f8e1e1] text-[#b54653]" : "bg-[#e7ebff] text-[#4f68c9]"}`}>
                        {item.tag}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className={`rounded-xl p-3 text-[12px] ${isNightMode ? "bg-[#23352f] text-[#d7e4e1]" : "bg-[#f7faf8] text-[#62776f]"}`}>
                    Không tìm thấy công việc phù hợp.
                  </div>
                )}
              </div>
              <div className={`mt-3 text-[11px] font-medium ${isNightMode ? "text-[#dfeae8]" : "text-[#617870]"}`}>
                Đã hoàn thành {completedTasks}/{tasks.length} công việc
            </div>
          </div>

          <div className="rounded-[22px] bg-[#0f5e44] p-4 text-white shadow-[0_18px_32px_rgba(15,94,68,0.22)]">
            <div className="mb-3 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#d5efe1]">
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white/20">✦</span>
              AIOSTUDY AI
            </div>
            <h3 className="text-[22px] font-extrabold leading-[1.2] text-white">Bạn còn 7 ngày để ôn thi Tiếng Nhật.</h3>
            <p className="mt-2 text-[12px] leading-5 text-[#d9efe4]">AI sẽ chia nhỏ mục tiêu của bạn thành các bước phù hợp để giữ nhịp học đều đặn.</p>
            <button
              type="button"
              onClick={() => setSelectedQuickAction("Bắt đầu Focus")}
              className="mt-4 inline-flex rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm"
            >
              Tạo kế hoạch →
            </button>
            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-[12px] text-[#dcf5e8]">
              Gợi ý hôm nay: Hãy hoàn thành bài 10 phút trước khi bắt đầu Focus Mode.
            </div>
          </div>
        </aside>
      </div>

      {isCalendarModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102017]/40 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-[860px] rounded-[28px] border border-[#dfeae5] bg-white p-4 shadow-[0_24px_60px_rgba(14,32,25,0.2)]">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#5d736c]">Lịch học</div>
                <h3 className="text-[22px] font-extrabold text-[#1b2b24]">Chọn ngày và xem sự kiện</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCalendarModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eff4f1] text-[#405b54]"
              >
                ✕
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.3fr_0.9fr]">
              <div className="rounded-[22px] border border-[#dfeae5] bg-[#f9fbfa] p-3">
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-[14px] font-bold text-[#233d35]">{monthLabel}</div>
                  <div className="flex gap-2 text-[#547065]">
                    <button
                      type="button"
                      onClick={() => setCalendarMonthCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))}
                      className="rounded-lg bg-white px-2 py-1 text-[12px] font-semibold"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalendarMonthCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))}
                      className="rounded-lg bg-white px-2 py-1 text-[12px] font-semibold"
                    >
                      →
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-bold text-[#62746e]">
                  {['T2','T3','T4','T5','T6','T7','CN'].map((day) => (
                    <div key={day} className="py-2">{day}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {monthGridDays.map((cell, index) => {
                    const key = cell.key;
                    const hasEvent = Boolean(calendarEvents[key]);
                    const isSelected = cell.inCurrentMonth && cell.dayNumber === selectedCalendarDay && cell.date.getMonth() === calendarMonthCursor.getMonth() && cell.date.getFullYear() === calendarMonthCursor.getFullYear();

                    return (
                      <button
                        key={`calendar-${index}`}
                        type="button"
                        onClick={() => {
                          setSelectedCalendarDay(cell.dayNumber);
                          setSelectedCalendarEvent(0);
                          if (!cell.inCurrentMonth) {
                            setCalendarMonthCursor(new Date(cell.date.getFullYear(), cell.date.getMonth(), 1));
                          }
                        }}
                        className={`relative flex h-[78px] flex-col items-center justify-start rounded-[14px] border p-2 text-[11px] ${
                          cell.inCurrentMonth
                            ? isSelected
                              ? "border-[#1a5d45] bg-[#dfeee7] text-[#1b2b24]"
                              : hasEvent
                                ? "border-[#dfeae5] bg-white text-[#1b2b24]"
                                : "border-[#edf1ef] bg-[#fcfdfc] text-[#667c75]"
                            : "invisible"
                        }`}
                      >
                        <span className="font-bold">{cell.inCurrentMonth ? cell.dayNumber : ""}</span>
                        {hasEvent && cell.inCurrentMonth ? <span className="mt-2 h-2 w-2 rounded-full bg-[#1a5d45]" /> : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[22px] border border-[#dfeae5] bg-[#f9fbfa] p-4">
                <div className="mb-3 text-[14px] font-bold text-[#233d35]">Sự kiện ngày {selectedCalendarDay}</div>

                <div className="space-y-3">
                  {(currentDayEvents.length ? currentDayEvents : [{ title: "Không có sự kiện", time: "-", type: "Trống", note: "Ngày này còn trống", tone: "bg-[#edf2ef] text-[#526964]" }]).map((event, index) => (
                    <button
                      key={`${selectedCalendarDay}-${event.title}-${index}`}
                      type="button"
                      onClick={() => setSelectedCalendarEvent(index)}
                      className={`w-full rounded-[14px] border p-3 text-left ${selectedCalendarEvent === index ? "border-[#1a5d45] bg-[#eef7f1]" : "border-[#e7efec] bg-white"}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-bold text-[#1b2b24]">{event.title}</div>
                          <div className="mt-1 text-[11px] text-[#5d736c]">{event.time} • {event.type}</div>
                        </div>
                        <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${event.tone}`}>{event.type}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {activeCalendarEvent ? (
                  <div className="mt-4 rounded-[16px] border border-[#dfeae5] bg-white p-3">
                    <div className={`inline-flex rounded-full px-2 py-1 text-[10px] font-bold ${activeCalendarEvent.tone}`}>
                      {activeCalendarEvent.type}
                    </div>
                    <h4 className="mt-3 text-[18px] font-extrabold text-[#1b2b24]">{activeCalendarEvent.title}</h4>
                    <div className="mt-1 text-[12px] text-[#5d736c]">{activeCalendarEvent.time}</div>
                    <p className="mt-3 text-[12px] leading-5 text-[#516865]">{activeCalendarEvent.note}</p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
