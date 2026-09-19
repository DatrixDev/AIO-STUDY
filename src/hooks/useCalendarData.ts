import { useMemo, useState } from "react";
import {
  calendarDays,
  calendarDeadlines,
  calendarFilters,
  todayEvents,
  type CalendarDay,
  type CalendarEventItem,
  type CalendarTone,
} from "../mock/calendar";

const toneMap: Record<string, CalendarTone[]> = {
  "Lịch học": ["green"],
  Deadline: ["red"],
  "Thi cử": ["amber"],
  "Nhóm học": ["blue"],
};

const ensureItemId = (item: CalendarEventItem, day: number) => ({
  ...item,
  id: item.id ?? `${day}-${item.label}-${item.tone}-${Math.random().toString(36).slice(2, 9)}`,
});

export function useCalendarData() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEventItem & { day: number } | null>(null);
  const [activeFilter, setActiveFilter] = useState<(typeof calendarFilters)[number]>("Tất cả");
  const [monthCursor, setMonthCursor] = useState(() => new Date(2026, 8, 1));
  const [eventDays, setEventDays] = useState<CalendarDay[]>(
    calendarDays.map((day) => ({
      ...day,
      items: day.items?.map((item) => ensureItemId(item, day.day)),
    })),
  );

  const today = new Date();

  const openModal = (day?: number, event?: CalendarEventItem | null) => {
    setSelectedDate(day ?? null);
    setSelectedEvent(event && day ? { ...event, id: event.id ?? `${day}-${event.label}-${event.tone}`, day } : null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const addEvent = (payload: {
    id?: string;
    title: string;
    type: "Lịch học" | "Deadline" | "Thi cử" | "Nhóm học";
    date: number;
    time: string;
    color: CalendarTone;
  }) => {
    const item = {
      id: payload.id ?? `${payload.date}-${payload.title}-${payload.time}-${Math.random().toString(36).slice(2, 8)}`,
      label: `${payload.title} · ${payload.time}`,
      tone: payload.color,
    };

    setEventDays((prev) => {
      const existingIndex = prev.findIndex((day) => day.day === payload.date);

      if (payload.id) {
        return prev.map((day) => {
          if (day.day !== payload.date) return day;
          return {
            ...day,
            items: (day.items ?? []).map((existingItem) =>
              existingItem.id === payload.id ? item : existingItem,
            ),
          };
        });
      }

      if (existingIndex >= 0) {
        const next = [...prev];
        const day = { ...next[existingIndex] };
        day.items = [...(day.items ?? []), item];
        next[existingIndex] = day;
        return next;
      }

      return [...prev, { day: payload.date, items: [item] }];
    });

    closeModal();
  };

  const deleteEvent = (eventId?: string, dayNumber?: number) => {
    if (!eventId || dayNumber === undefined) return;

    setEventDays((prev) =>
      prev.map((day) => {
        if (day.day !== dayNumber) return day;
        return {
          ...day,
          items: (day.items ?? []).filter((item) => item.id !== eventId),
        };
      }),
    );

    closeModal();
  };

  const visibleDays = useMemo(() => {
    if (activeFilter === "Tất cả") return eventDays;

    return eventDays.map((day) => ({
      ...day,
      items: day.items?.filter((item) => toneMap[activeFilter]?.includes(item.tone)),
    }));
  }, [activeFilter, eventDays]);

  const monthGrid = useMemo(() => {
    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const leadingDays = (firstDay.getDay() + 6) % 7;

    const cells: Array<{ day: number | null; items: CalendarDay["items"] }> = [];

    for (let i = 0; i < leadingDays; i += 1) {
      cells.push({ day: null, items: [] });
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const matched = visibleDays.find((entry) => entry.day === day);
      cells.push({ day, items: matched?.items ?? [] });
    }

    while (cells.length % 7 !== 0) {
      cells.push({ day: null, items: [] });
    }

    return cells;
  }, [monthCursor, visibleDays]);

  const monthLabel = new Intl.DateTimeFormat("vi-VN", {
    month: "long",
    year: "numeric",
  }).format(monthCursor);

  return {
    calendarFilters,
    activeFilter,
    setActiveFilter,
    calendarDays: monthGrid,
    todayEvents,
    calendarDeadlines,
    isModalOpen,
    selectedDate,
    selectedEvent,
    monthCursor,
    monthLabel,
    todayDate: today,
    setMonthCursor,
    openModal,
    closeModal,
    addEvent,
    deleteEvent,
    goToToday: () => setMonthCursor(new Date(today.getFullYear(), today.getMonth(), 1)),
    goToPreviousMonth: () => setMonthCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)),
    goToNextMonth: () => setMonthCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)),
  };
}
