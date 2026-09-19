import {
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  MessageSquareText,
  Moon,
  MoreHorizontal,
  Plus,
  Search,
  Target,
  Users,
} from "lucide-react";
import PageShell from "../../components/common/PageShell";

type Priority = "Cao" | "Trung bình" | "Thấp";

type ColumnTask = {
  id: number;
  title: string;
  subject: string;
  priority: Priority;
  due: string;
  duration: string;
  avatars?: string[];
  progress?: number;
  checked?: boolean;
  mood?: "green" | "red" | "blue" | "amber";
  stage: "Cần làm" | "Đang thực hiện" | "Chờ phản hồi" | "Hoàn thành";
};

const columns = [
  { name: "Cần làm", count: 3 },
  { name: "Đang thực hiện", count: 2 },
  { name: "Chờ phản hồi", count: 2 },
  { name: "Hoàn thành", count: 1 },
];

const tasks: ColumnTask[] = [
  {
    id: 1,
    title: "Ôn 50 từ vựng N4",
    subject: "Tiếng Nhật",
    priority: "Cao",
    due: "20/09",
    duration: "2 giờ",
    progress: 35,
    mood: "green",
    stage: "Cần làm",
    checked: false,
  },
  {
    id: 2,
    title: "Thiết kế giao diện StudyFlow",
    subject: "UI/UX",
    priority: "Trung bình",
    due: "24/09",
    duration: "3 giờ",
    mood: "blue",
    stage: "Cần làm",
    avatars: ["Đ", "V", "M"],
    checked: false,
  },
  {
    id: 3,
    title: "Làm slide thuyết trình AI",
    subject: "AI",
    priority: "Thấp",
    due: "18/09",
    duration: "1 giờ",
    mood: "amber",
    stage: "Chờ phản hồi",
    checked: false,
  },
  {
    id: 4,
    title: "Hoàn thiện báo cáo TCP/UDP",
    subject: "Lập trình mạng",
    priority: "Cao",
    due: "19/09",
    duration: "2 giờ",
    progress: 72,
    mood: "red",
    stage: "Đang thực hiện",
    avatars: ["Đ", "V"],
    checked: true,
  },
  {
    id: 5,
    title: "Ôn tập kiến thức API",
    subject: "AI",
    priority: "Trung bình",
    due: "21/09",
    duration: "1.5 giờ",
    mood: "blue",
    stage: "Đang thực hiện",
    checked: false,
  },
  {
    id: 6,
    title: "Gửi bản nháp cho mentor",
    subject: "Nhóm",
    priority: "Thấp",
    due: "17/09",
    duration: "30 phút",
    mood: "green",
    stage: "Chờ phản hồi",
    avatars: ["Đ", "V", "M"],
    checked: false,
  },
  {
    id: 7,
    title: "Tổng hợp kết quả thực hành",
    subject: "CSDL",
    priority: "Trung bình",
    due: "16/09",
    duration: "2 giờ",
    mood: "green",
    stage: "Hoàn thành",
    checked: true,
  },
];

const teamMembers = [
  { name: "Đạt", completed: 5, accent: "bg-[#1f7a4f]" },
  { name: "Vy", completed: 4, accent: "bg-[#6b7cf7]" },
  { name: "Minh", completed: 3, accent: "bg-[#f0b95b]" },
];

const priorityClasses: Record<Priority, string> = {
  Cao: "bg-[#fceaea] text-[#d14f5a]",
  "Trung bình": "bg-[#edf3ff] text-[#4c6fe7]",
  Thấp: "bg-[#edf7ef] text-[#1f7a4f]",
};
const moodClasses: Record<string, string> = {
  green: "bg-[#eaf7ee] text-[#1f7a4f] border-[#d5ebdc]",
  red: "bg-[#fdecec] text-[#d14f5a] border-[#f4d3d3]",
  blue: "bg-[#edf3ff] text-[#4c6fe7] border-[#dfe8ff]",
  amber: "bg-[#fff4df] text-[#c1831d] border-[#f6e0af]",
};

export default function TasksPage() {
  const taskMap = columns.reduce(
    (acc, column) => {
      acc[column.name] = tasks.filter((item) => item.stage === column.name);
      return acc;
    },
    {} as Record<string, ColumnTask[]>,
  );

  return (
    <PageShell maxWidth="1280px" className="border-[#dfeae5] bg-[#f7faf8] text-[#1f2d28]">
      <div className="mx-auto">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.75fr)_330px]">
          <div className="space-y-5">
            <header className="flex w-full items-center gap-3 rounded-[22px] border border-[#dfeae5] bg-[#f7faf7] px-3 py-2.5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
              <div className="min-w-0 flex-1">
                <div className="relative w-full">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7b8a82]" size={16} />
                  <input
                    type="text"
                    placeholder="Tìm công việc..."
                    className="w-full rounded-[999px] border border-[#e3ece6] bg-white py-2.5 pl-9 pr-3 text-[15px] text-[#1f2d28] placeholder:text-[#7d8d86] outline-none focus:border-[#1f7a4f]"
                  />
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e9e4] bg-white text-[#4d5e59] hover:bg-[#edf6ef]" aria-label="Thông báo">
                  <Bell size={16} />
                </button>
                <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e9e4] bg-white text-[#4d5e59] hover:bg-[#edf6ef]" aria-label="Chế độ tối">
                  <Moon size={16} />
                </button>
                <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e9e4] bg-white text-[#4d5e59] hover:bg-[#edf6ef]" aria-label="Tin nhắn">
                  <MessageSquareText size={16} />
                </button>
                <button className="flex items-center gap-2 rounded-full border border-[#e2e9e4] bg-white px-2 py-1.5 text-sm font-semibold text-[#233c32]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1f7a4f] text-[11px] text-white">Đ</span>
                  Đạt
                  <ChevronDown size={14} className="text-[#63756d]" />
                </button>
              </div>
            </header>

            <div className="rounded-[20px] bg-transparent px-1 py-1">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h1 className="text-[42px] font-extrabold leading-none tracking-[-0.05em] text-[#1b2a25]">Công việc</h1>
                  <p className="mt-2 text-[15px] text-[#607168]">Sắp xếp việc học, bài tập và tiến độ nhóm.</p>
                </div>

                <div className="flex items-center gap-2">
                  <button className="rounded-xl border border-[#dfeae5] bg-white px-3 py-2 text-[13px] font-semibold text-[#2b3d36] shadow-sm">Tất cả</button>
                  <button className="rounded-xl border border-[#dfeae5] bg-white px-3 py-2 text-[13px] font-semibold text-[#485f58]">Cá nhân</button>
                  <button className="rounded-xl border border-[#dfeae5] bg-white px-3 py-2 text-[13px] font-semibold text-[#485f58]">Nhóm</button>
                  <button className="rounded-xl border border-[#dfeae5] bg-white px-3 py-2 text-[13px] font-semibold text-[#485f58]">Hôm nay</button>
                  <button className="rounded-xl border border-[#dfeae5] bg-white px-3 py-2 text-[13px] font-semibold text-[#485f58]">Gần deadline</button>
                  <button className="inline-flex items-center gap-2 rounded-xl bg-[#1f7a4f] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_12px_20px_rgba(31,122,79,0.2)]">
                    <Plus size={16} />
                    Tạo công việc
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-4">
              {columns.map((column) => (
                <section key={column.name} className="rounded-[22px] border border-[#dfeae5] bg-[#f1f6f2] p-3 shadow-sm">
                  <div className="mb-3 flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[14px] font-bold text-[#1f2d28]">{column.name}</h2>
                      <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#e6efe8] px-1 text-[11px] font-bold text-[#4d675f]">
                        {taskMap[column.name]?.length ?? 0}
                      </span>
                    </div>
                    <button className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dfeae5] bg-white text-[#2d413b] hover:bg-[#edf6ef]">
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {taskMap[column.name]?.map((task) => (
                      <article
                        key={task.id}
                        className="rounded-[18px] border border-[#dfeae5] bg-white p-3 shadow-[0_8px_18px_rgba(27,43,36,0.02)]"
                      >
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <button className={`flex h-4 w-4 items-center justify-center rounded-full border ${task.checked ? "bg-[#1f7a4f] border-[#1f7a4f] text-white" : "border-[#bcc9c2] bg-white text-transparent"}`}>
                            <Check size={10} />
                          </button>
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${priorityClasses[task.priority]}`}>
                            {task.priority}
                          </span>
                        </div>

                        <div className="mb-2 text-[14px] font-semibold leading-5 text-[#1f2d28]">{task.title}</div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`inline-flex rounded-full border px-2 py-1 text-[10px] font-bold ${moodClasses[task.mood ?? "green"]}`}>
                            {task.subject}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-[#62746d]">
                          <div className="flex items-center gap-1.5">
                            <CalendarDays size={12} />
                            {task.due}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock3 size={12} />
                            {task.duration}
                          </div>
                        </div>

                        {task.avatars && (
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex -space-x-2">
                              {task.avatars.map((member, index) => (
                                <div
                                  key={`${task.id}-${member}-${index}`}
                                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#dfeae5] text-[10px] font-bold text-[#1f2d28]"
                                >
                                  {member}
                                </div>
                              ))}
                            </div>
                            <button className="text-[#586d67] hover:text-[#1f2d28]" aria-label="More options">
                              <MoreHorizontal size={14} />
                            </button>
                          </div>
                        )}

                        {typeof task.progress === "number" && (
                          <div className="mt-3">
                            <div className="mb-1 flex items-center justify-between text-[10px] font-semibold text-[#607168]">
                              <span>Tiến độ</span>
                              <span>{task.progress}%</span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#edf1ee]">
                              <div
                                className={`h-full rounded-full ${task.mood === "green" ? "bg-[#1f7a4f]" : task.mood === "red" ? "bg-[#d14f5a]" : task.mood === "blue" ? "bg-[#4c6fe7]" : "bg-[#c1831d]"}`}
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>

          <aside className="space-y-5 pt-2">
            <section className="rounded-[22px] border border-[#dfeae5] bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-[15px] font-extrabold text-[#1f2d28]">Tiến độ tuần này</h3>
                <button className="text-[12px] font-semibold text-[#1f7a4f]">Xem tất cả →</button>
              </div>

              <div className="mb-3 text-[18px] font-extrabold leading-none text-[#1f2d28]">12/18</div>
              <div className="text-[12px] text-[#597065]">công việc hoàn thành</div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#edf3ee]">
                <div className="h-full w-[66.7%] rounded-full bg-[#1f7a4f]" />
              </div>
            </section>

            <section className="rounded-[22px] border border-[#dfeae5] bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-[15px] font-extrabold text-[#1f2d28]">Thành viên nhóm</h3>
              </div>
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div key={member.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white ${member.accent}`}>
                        {member.name.slice(0, 1)}
                      </div>
                      <span className="text-[13px] font-semibold text-[#1f2d28]">{member.name}</span>
                    </div>
                    <span className="text-[12px] font-medium text-[#647b73]">{member.completed} việc</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[22px] border border-[#f0d4d7] bg-[#faeeef] p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-[15px] font-extrabold text-[#1f2d28]">Công việc quá hạn</h3>
                <span className="rounded-full bg-[#f7d9dc] px-2 py-1 text-[10px] font-bold text-[#d14f5a]">1</span>
              </div>
              <div className="rounded-[14px] bg-[#f7dfe1] p-3 text-[13px] font-semibold text-[#a73e4c]">
                Nộp bản nháp báo cáo TCP/UDP
              </div>
            </section>

            <section className="rounded-[22px] border border-[#dfeae5] bg-[#fffaf8] p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target size={14} className="text-[#1f7a4f]" />
                  <h3 className="text-[15px] font-extrabold text-[#1f2d28]">Task detail</h3>
                </div>
                <button className="text-[#647b73] hover:text-[#1f2d28]">
                  <MoreHorizontal size={14} />
                </button>
              </div>

              <div className="rounded-[16px] bg-[#f4f8f5] p-3">
                <div className="text-[13px] font-semibold text-[#1f2d28]">Hoàn thiện báo cáo TCP/UDP</div>
                <div className="mt-2 text-[12px] leading-5 text-[#5f7269]">
                  Soạn lại phần mô tả kiến trúc mạng, cập nhật sơ đồ và chuẩn bị slide cho buổi thuyết trình nhóm.
                </div>

                <div className="mt-3 space-y-2 text-[12px]">
                  <div className="flex items-center justify-between text-[#4f645f]">
                    <span>Checklist</span>
                    <span className="font-semibold text-[#1f2d28]">3/5</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      "So sánh TCP/UDP",
                      "Viết mô tả kiến trúc",
                      "Chụp ảnh sơ đồ",
                      "Đặt tiêu đề",
                    ].map((item, index) => (
                      <label key={item} className="flex items-center gap-2 text-[#455d57]">
                        <input type="checkbox" checked={index < 3} readOnly className="h-3.5 w-3.5 accent-[#1f7a4f]" />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 text-[12px] text-[#526760]">
                <div className="flex items-center justify-between rounded-xl bg-[#f7faf8] p-2.5">
                  <span className="flex items-center gap-2"><Users size={12} /> Giản quyền</span>
                  <span className="font-semibold text-[#1f2d28]">3 người</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#f7faf8] p-2.5">
                  <span className="flex items-center gap-2"><MessageSquareText size={12} /> Bình luận</span>
                  <span className="font-semibold text-[#1f2d28]">7</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#f7faf8] p-2.5">
                  <span className="flex items-center gap-2"><CalendarDays size={12} /> Hạn nộp</span>
                  <span className="font-semibold text-[#1f2d28]">19/09</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#647b73]">Activity</div>
                <div className="space-y-2 text-[12px] text-[#536a62]">
                  <div className="rounded-xl bg-[#f3faf5] p-2">Đạt đã cập nhật 2 checklist mới.</div>
                  <div className="rounded-xl bg-[#f3faf5] p-2">Vy đã thêm bình luận trong file báo cáo.</div>
                  <div className="rounded-xl bg-[#f3faf5] p-2">Minh gửi file sơ đồ hiện trạng.</div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
