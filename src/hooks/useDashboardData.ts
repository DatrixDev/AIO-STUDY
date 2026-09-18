import { useMemo, useState } from "react";
import {
  Bell,
  BookOpen,
  CalendarCheck2,
  Check,
  Compass,
  GraduationCap,
  MoonStar,
  Search,
  Sparkles,
  Target,
  TimerReset,
  Zap,
} from "../assets/icons";

export type DashboardSummaryCard = {
  label: string;
  value: string;
  note: string;
  tone: string;
};

export type DashboardSubjectCard = {
  name: string;
  percent: number;
  color: string;
};

export type DashboardQuickAction = {
  label: string;
  icon: any;
};

export type DashboardTask = {
  title: string;
  date: string;
  tag: "Cao" | "TB";
  done: boolean;
};

const summaryCards: DashboardSummaryCard[] = [
  { label: "Việc hôm nay", value: "5", note: "2 việc đã hoàn thành", tone: "bg-[#dfeee7] text-[#1a5d45]" },
  { label: "Deadline sắp tới", value: "3", note: "Gần nhất: 20/09", tone: "bg-[#eef2ff] text-[#4e5fd8]" },
  { label: "Thời gian tập trung", value: "2h 30m", note: "Đạt 20% so với tuần trước", tone: "bg-[#fef2ea] text-[#cf7a2d]" },
  { label: "Chuỗi học tập", value: "7 ngày", note: "Cùng duy trì để đạt mục tiêu", tone: "bg-[#f5f1ff] text-[#7b5fe4]" },
];

const weekBars = [32, 40, 54, 34, 70, 48, 96];
const chartDays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

const subjectCards: DashboardSubjectCard[] = [
  { name: "Tiếng Nhật N4", percent: 78, color: "bg-[#1a5d45]" },
  { name: "Lập trình mạng", percent: 64, color: "bg-[#4e7af6]" },
  { name: "AI cơ bản", percent: 52, color: "bg-[#7b5fe4]" },
];

const quickActions: DashboardQuickAction[] = [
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

const activityIcons = [Check, Zap, Sparkles];

const initialTasks: DashboardTask[] = [
  { title: "Ôn ngữ pháp tiếng Nhật", date: "Hôm nay · 19:00", tag: "Cao", done: false },
  { title: "Bài tập lập trình mạng", date: "20/09 · 23:59", tag: "Cao", done: false },
  { title: "Bài tập AI", date: "22/09 · 18:00", tag: "TB", done: true },
];

const headerActions = [
  { label: "Thông báo", icon: Bell },
  { label: "Đêm", icon: MoonStar },
  { label: "Khám phá", icon: Compass },
];

const welcome = {
  title: "Chào buổi sáng, Đạt",
  subtitle: "Hôm nay mình cần dành thời gian cho những việc quan trọng nhất.",
  icon: BookOpen,
};

const focusBreakdown = [
  { label: "Focus", value: "8h 20m", color: "bg-[#1a5d45]" },
  { label: "Nghỉ", value: "1h 10m", color: "bg-[#8ab3e9]" },
  { label: "Khác", value: "40m", color: "bg-[#f0c470]" },
];

const todayBadge = {
  weekday: "Thứ Tư",
  day: "17",
  month: "tháng 9, 2026",
};

export function useDashboardData() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedQuickAction, setSelectedQuickAction] = useState("Tạo công việc");
  const [tasks, setTasks] = useState(initialTasks);
  const [showAllTasks, setShowAllTasks] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);

  const addTask = (title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;

    setTasks((current) => {
      if (current.some((task) => task.title.toLowerCase() === trimmed.toLowerCase())) {
        return current;
      }

      return [
        {
          title: trimmed,
          date: "Hôm nay · 20:00",
          tag: "TB",
          done: false,
        },
        ...current,
      ];
    });
  };

  const filteredTasks = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return tasks;

    return tasks.filter((task) => `${task.title} ${task.date}`.toLowerCase().includes(query));
  }, [searchTerm, tasks]);

  const visibleTasks = showAllTasks ? filteredTasks : filteredTasks.slice(0, 2);
  const completedTasks = tasks.filter((task) => task.done).length;

  const toggleTask = (title: string) => {
    setTasks((current) =>
      current.map((task) => (task.title === title ? { ...task, done: !task.done } : task)),
    );
  };

  const quickActionDescriptions: Record<string, string> = {
    "Tạo công việc": "Tạo task mới cho học tập và các công việc quan trọng của ngày.",
    "Bắt đầu Focus": "Mode tập trung đã sẵn sàng, hãy bắt đầu nhịp học 25 phút tiếp theo.",
    "Thêm lịch học": "Lịch học đã được chuẩn bị với khung thời gian phù hợp cho tuần này.",
    "Tạo Quiz AI": "Quiz AI sẽ tạo bộ câu hỏi theo tiến độ học của bạn.",
  };

  const currentQuickActionText = quickActionDescriptions[selectedQuickAction] ?? "Bạn đang ở chế độ làm việc đang chọn.";

  return {
    summaryCards,
    weekBars,
    chartDays,
    subjectCards,
    quickActions,
    activity,
    activityIcons,
    headerActions,
    todayBadge,
    searchPlaceholder: "Tìm kiếm học tập, công việc...",
    searchIcon: Search,
    welcome,
    focusBreakdown,
    tasks,
    filteredTasks,
    visibleTasks,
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
  };
}
