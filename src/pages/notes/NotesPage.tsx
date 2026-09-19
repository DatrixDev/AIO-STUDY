import {
  Bold,
  FileText,
  Image,
  Link2,
  List,
  ListTodo,
  Quote,
  Search,
  Sparkles,
  Star,
  Tags,
  Type,
  Wand2,
} from "../../assets/icons";
import PageShell from "../../components/common/PageShell";
import SearchBar from "../../components/common/SearchBar";

const folders = [
  "Tất cả ghi chú",
  "Yêu thích",
  "Gần đây",
  "Tiếng Nhật",
  "AI",
  "Lập trình mạng",
  "Cơ sở dữ liệu",
];

const notes = [
  {
    title: "Ngữ pháp tiếng Nhật – 〜たい",
    preview: "Động từ thể ます bỏ ます + たいです...",
    subject: "Tiếng Nhật",
    time: "08:30",
    active: true,
  },
  {
    title: "Tổng hợp thuật toán AI",
    preview: "DFS, BFS và ứng dụng trong giải quyết bài toán.",
    subject: "AI",
    time: "Hôm qua",
    active: false,
  },
  {
    title: "TCP vs UDP",
    preview: "So sánh cơ chế kết nối, tốc độ và độ tin cậy.",
    subject: "Lập trình mạng",
    time: "16/09",
    active: false,
  },
  {
    title: "Tư vấn N4 – Bài 12",
    preview: "Những từ dùng trong số học và giao tiếp hằng ngày.",
    subject: "Tiếng Nhật",
    time: "12/09",
    active: false,
  },
];

const relatedNotes = [
  "Mẫu câu 〜たい để diễn tả mong muốn",
  "Cách học từ vựng N4 hiệu quả",
  "Tổng kết các lỗi thường gặp trong câu",
];

const history = [
  "Chỉnh sửa lần cuối: 08:30",
  "Tạo ghi chú: 16/09",
  "Đã liên kết với task: Bài 12",
];

const toolbar = [
  { label: "H1", icon: Type },
  { label: "B", icon: Bold },
  { label: "•", icon: List },
  { label: "✓", icon: ListTodo },
  { label: "❝", icon: Quote },
  { label: "Img", icon: Image },
  { label: "</>", icon: FileText },
];

export default function NotesPage() {
  return (
    <PageShell maxWidth="1280px" className="bg-[#f5f7f5]">
      <div className="flex gap-4">
        <aside className="w-[300px] rounded-[18px] border border-[#e1e8e3] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1b5d45] text-[13px] font-bold text-white">S</span>
              <span className="text-[17px] font-extrabold tracking-[0.08em] text-[#1d2d29]">AIOSTUDY</span>
            </div>
          </div>

          <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#75857c]">Không gian học tập</div>

          <nav className="space-y-1">
            {folders.map((folder, index) => {
              const active = index === 0 || index === 3;
              return (
                <button
                  key={folder}
                  className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left text-[14px] transition ${
                    active ? "bg-[#dfeee7] text-[#1a5d45] font-semibold" : "text-[#3b4a46] hover:bg-[#edf4ee]"
                  }`}
                >
                  <span className={`mr-2 h-2.5 w-2.5 rounded-full ${active ? "bg-[#1a5d45]" : "bg-[#9aa8a1]"}`} />
                  {folder}
                </button>
              );
            })}
          </nav>

          <div className="mt-6 rounded-[16px] border border-[#dfe7e1] bg-[#ebf5ee] p-3">
            <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1f6a4d]">Mục tiêu</div>
            <div className="mt-2 text-[15px] font-bold text-[#1d2b27]">Học để tiến xa hơn.</div>
            <div className="mt-2 text-[12px] text-[#53655f]">Bạn đã giữ chuỗi 7 ngày</div>
          </div>
        </aside>

        <section className="w-[460px] rounded-[18px] border border-[#e1e8e3] bg-[#f8faf8] p-3 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div className="mb-3">
            <SearchBar
              icon={Search}
              value="Tìm kiếm ghi chú..."
              readOnly
              containerClassName="rounded-[999px] border-[#e3e8e4] bg-[#f8faf8]"
              inputClassName="text-[15px] text-[#6a7d78]"
            />
          </div>

          <div className="mb-3 flex items-center justify-between">
            <h1 className="text-[24px] font-black tracking-[-0.04em] text-[#1d2b27]">Ghi chú</h1>
            <button className="inline-flex items-center gap-2 rounded-xl bg-[#1d6f52] px-3 py-2 text-[13px] font-semibold text-white shadow-sm">
              <span className="text-lg leading-none">+</span>
              Ghi chú mới
            </button>
          </div>

          <div className="mb-3 flex items-center justify-between rounded-xl border border-[#e3e8e4] bg-white px-3 py-2.5">
            <span className="text-[13px] font-semibold text-[#31443d]">Ghi chú của bạn</span>
            <span className="rounded-full bg-[#edf5f0] px-2 py-0.5 text-[10px] font-semibold text-[#1d6f52]">24 ghi chú</span>
          </div>

          <div className="space-y-2">
            {notes.map((note) => (
              <div
                key={note.title}
                className={`rounded-[16px] border p-3 transition ${
                  note.active ? "border-[#d8e9dd] bg-[#edf7ef]" : "border-[#e3e8e4] bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold text-[#1d2b27]">{note.title}</div>
                    <div className="mt-1 text-[11.5px] text-[#5d6d68]">{note.preview}</div>
                  </div>
                  <Star size={14} className={note.active ? "fill-[#f7c857] text-[#f7c857]" : "text-[#97a6a1]"} />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-full border border-[#dfeae3] bg-[#f5faf6] px-2 py-1 font-medium text-[#1d6f52]">
                    {note.subject}
                  </span>
                  <span className="text-[#667b74]">{note.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <main className="flex-1 rounded-[18px] border border-[#e1e8e3] bg-[#f8faf8] p-5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[12px] text-[#5d6d68]">
              <span>Ghi chú</span>
              <span>/</span>
              <span>Tiếng Nhật</span>
              <span>/</span>
              <span className="font-semibold text-[#1d2b27]">Bài 12</span>
            </div>

            <div className="flex items-center gap-2 text-[#5d6d68]">
              <button className="rounded-lg border border-[#dfeae3] bg-white px-2 py-1 text-[12px] font-medium">Hôm nay</button>
              <button className="rounded-lg border border-[#dfeae3] bg-white px-2 py-1 text-[12px] font-medium">Task liên kết</button>
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#e0e6e2] pb-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[#dfeae3] bg-[#eef7f0] px-2 py-1 text-[11px] font-semibold text-[#1d6f52]">#N4</span>
              <div className="text-[14px] font-medium text-[#5d6d68]">Ghi chú cá nhân</div>
            </div>
            <div className="flex items-center gap-2 text-[12px] text-[#5d6d68]">
              <span>08:30</span>
              <span>•</span>
              <span>Đã lưu</span>
            </div>
          </div>

          <h2 className="text-[28px] font-black tracking-[-0.05em] text-[#1d2b27]">Ngữ pháp tiếng Nhật – 〜たい</h2>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-[12px] text-[#5d6d68]">
            <span className="rounded-full border border-[#dfeae3] bg-white px-2.5 py-1">Cập nhật hôm nay</span>
            <span className="rounded-full border border-[#dfeae3] bg-white px-2.5 py-1">Task liên kết: Bài 12</span>
            <span className="rounded-full border border-[#dfeae3] bg-white px-2.5 py-1">#N4</span>
          </div>

          <div className="mt-4 flex items-center gap-2 border-b border-[#e3e8e4] pb-3">
            {toolbar.map(({ label, icon: Icon }) => (
              <button key={label} className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e3e8e4] bg-white text-[#435950] hover:bg-[#f1f7f2]">
                <Icon size={14} />
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-5 text-[15px] leading-7 text-[#1d2b27]">
            <div>
              <p>
                <span className="font-semibold">1. Cấu trúc</span>
              </p>
              <p className="mt-2">Động từ thể ます bỏ ます + たいです</p>
            </div>

            <div className="rounded-xl border border-[#dfeae3] bg-[#edf7ef] p-4 text-[#1d2b27]">
              <p className="font-semibold">Ví dụ:</p>
              <p className="mt-2">• うどんを食べたいです。</p>
              <p>• 旅行に行きたいです。</p>
            </div>

            <div>
              <p>
                <span className="font-semibold">2. Ví dụ</span>
              </p>
              <p className="mt-2">きょう、はんにこへ行きたいです。</p>
              <p>Hôm nay tôi muốn đi học tiếng Nhật.</p>
              <p className="mt-2">しゅうまつ、ともだちにあいたいです。</p>
              <p>Cuối tuần tôi muốn gặp bạn bè.</p>
            </div>

            <div className="rounded-xl border border-[#e6d9bf] bg-[#faf3e7] p-4 text-[#4d3a1a]">
              <p className="font-semibold">Ghi nhớ</p>
              <p className="mt-2">Dùng 〜たい để nói mong muốn, điều mình muốn làm.</p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-[#e3e8e4] bg-white p-3">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#73827d]">Ghi chú liên quan</div>
              <div className="mt-2 space-y-2 text-[13px] text-[#2a3e39]">
                {relatedNotes.map((item) => (
                  <div key={item}>• {item}</div>
                ))}
              </div>
            </div>

            <div className="w-[220px] rounded-xl border border-[#e3e8e4] bg-[#f5faf6] p-3">
              <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#73827d]">Lịch sử chỉnh sửa</div>
              <div className="mt-2 space-y-2 text-[12px] text-[#2a3e39]">
                {history.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            </div>
          </div>
        </main>

        <aside className="w-[240px] rounded-[18px] border border-[#e1e8e3] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div className="space-y-3">
            <button className="flex w-full items-center justify-between rounded-xl border border-[#dfeae3] bg-[#edf6ef] px-3 py-2.5 text-left text-[13px] font-semibold text-[#1d6f52]">
              <span className="flex items-center gap-2"><Sparkles size={14} /> Tạo Quiz AI</span>
            </button>
            <button className="flex w-full items-center justify-between rounded-xl border border-[#dfeae3] bg-white px-3 py-2.5 text-left text-[13px] font-semibold text-[#3f524d]">
              <span className="flex items-center gap-2"><Wand2 size={14} /> Tóm tắt bằng AI</span>
            </button>
            <button className="flex w-full items-center justify-between rounded-xl border border-[#dfeae3] bg-white px-3 py-2.5 text-left text-[13px] font-semibold text-[#3f524d]">
              <span className="flex items-center gap-2"><Link2 size={14} /> Liên kết Task</span>
            </button>
          </div>

          <div className="mt-6 rounded-[16px] border border-[#e3e8e4] bg-[#f4faf5] p-3">
            <div className="mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b7b75]">
              <Tags size={12} />
              Topic liên quan
            </div>
            <div className="flex flex-wrap gap-2 text-[11px]">
              {['#N4', '#Ngữ pháp', '#Mẫu câu', '#Học từ vựng'].map((tag) => (
                <span key={tag} className="rounded-full border border-[#dfeae3] bg-white px-2 py-1 text-[#1d6f52]">{tag}</span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
