export type CalendarTone = "green" | "amber" | "blue" | "red";

export type CalendarEventItem = {
  id?: string;
  label: string;
  tone: CalendarTone;
};

export type CalendarDay = {
  day: number;
  items?: CalendarEventItem[];
};

export type CalendarEventCard = {
  time: string;
  title: string;
  location: string;
  color: string;
};

export type CalendarDeadline = {
  title: string;
  left: string;
  tone: string;
};

export const calendarFilters = ["Tất cả", "Lịch học", "Deadline", "Thi cử", "Nhóm học"] as const;

export const calendarDays: CalendarDay[] = [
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

export const todayEvents: CalendarEventCard[] = [
  { time: "08:00", title: "Tiếng Nhật N4", location: "Phòng A203", color: "bg-[#d7f4e3] text-[#1f7a4f]" },
  { time: "13:30", title: "Họp nhóm AI", location: "Online", color: "bg-[#dfe9ff] text-[#355ed8]" },
  { time: "19:00", title: "Ôn CSDL", location: "Focus mode", color: "bg-[#ffefcc] text-[#b56d00]" },
];

export const calendarDeadlines: CalendarDeadline[] = [
  { title: "Báo cáo Lập trình mạng", left: "Còn 3 ngày", tone: "bg-[#dff4ea] text-[#1f7a4f]" },
  { title: "Bài tập AI", left: "Còn 7 ngày", tone: "bg-[#f4f0ff] text-[#5a47a8]" },
];
