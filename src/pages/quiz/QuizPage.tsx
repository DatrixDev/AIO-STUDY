import { ChevronLeft, ChevronRight } from "../../assets/icons";
import PageShell from "../../components/common/PageShell";

const optionState = [
  { label: "Mong muốn hoặc nhu cầu bản thân", active: true },
  { label: "Mô tả hành vi hàng ngày", active: false },
  { label: "Lời khuyên cho người khác", active: false },
  { label: "Khả năng có thể làm gì", active: false },
];

const navigator = [
  { index: 1, state: "done" },
  { index: 2, state: "done" },
  { index: 3, state: "current" },
  { index: 4, state: "pending" },
  { index: 5, state: "pending" },
  { index: 6, state: "pending" },
  { index: 7, state: "pending" },
  { index: 8, state: "pending" },
  { index: 9, state: "pending" },
  { index: 10, state: "pending" },
];

const flashcards = [
  { kanji: "たべたい", meaning: "Muốn ăn", note: "Nhấn để lật thẻ" },
  { kanji: "いきたい", meaning: "Muốn đi", note: "Nhấn để lật thẻ" },
  { kanji: "のみたい", meaning: "Muốn uống", note: "Nhấn để lật thẻ" },
];

const recentResults = [
  { title: "Từ vựng N4 – Bài 11", score: "9 / 10", time: "07:48", topic: "Từ vựng" },
  { title: "Ngữ pháp ~ている", score: "7 / 10", time: "08:12", topic: "Ngữ pháp" },
  { title: "Mẫu câu ~ませんか", score: "8 / 10", time: "06:35", topic: "Mẫu câu" },
];

export default function QuizPage() {
  return (
    <PageShell maxWidth="1280px" className="bg-[#f5f7f5]">
      <div className="mx-auto">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h1 className="text-[18px] font-black tracking-[-0.04em] text-[#1d2b27] sm:text-[22px]">Quiz AI</h1>
            <p className="mt-1 text-[12px] text-[#5f6d69] sm:text-[13px]">
              Tạo câu hỏi ôn tập từ ghi chú và nội dung môn học.
            </p>
          </div>

          <button className="inline-flex items-center gap-2 rounded-xl bg-[#1d6f52] px-3 py-2 text-[13px] font-semibold text-white shadow-sm">
            <span className="text-lg leading-none">+</span>
            Tạo quiz mới
          </button>
        </div>

        <div className="rounded-[18px] border border-[#e2e8e3] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div className="grid gap-4 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr_140px]">
            <div className="rounded-xl border border-[#e3e8e4] bg-white px-3 py-2 text-[13px] text-[#3f4d49]">
              <div className="mb-1 text-[11px] uppercase tracking-[0.08em] text-[#6d7b78]">Nguồn</div>
              <div className="font-medium">Ghi chú: Ngữ pháp tiếng Nhật – Bài 12</div>
            </div>

            <div className="rounded-xl border border-[#e3e8e4] bg-white px-3 py-2">
              <div className="mb-1 text-[11px] uppercase tracking-[0.08em] text-[#6d7b78]">Môn học</div>
              <select className="w-full bg-transparent text-[13px] font-medium text-[#1d2b27] outline-none">
                <option>Tiếng Nhật</option>
              </select>
            </div>

            <div className="rounded-xl border border-[#e3e8e4] bg-white px-3 py-2">
              <div className="mb-1 text-[11px] uppercase tracking-[0.08em] text-[#6d7b78]">Độ khó</div>
              <select className="w-full bg-transparent text-[13px] font-medium text-[#1d2b27] outline-none">
                <option>Trung bình</option>
              </select>
            </div>

            <div className="rounded-xl border border-[#e3e8e4] bg-white px-3 py-2">
              <div className="mb-1 text-[11px] uppercase tracking-[0.08em] text-[#6d7b78]">Số câu</div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[#1d2b27]">10</span>
                <span className="text-[11px] text-[#6d7b78]">câu</span>
              </div>
            </div>

            <button className="rounded-xl bg-[#1d6f52] px-4 py-3 text-[13px] font-semibold text-white shadow-sm">
              Tạo quiz bằng AI
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {['Trắc nghiệm', 'Đúng/Sai', 'Flashcard', 'Tự luận ngắn'].map((type, index) => (
              <button
                key={type}
                className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition ${
                  index === 0 ? "border-[#d6eadc] bg-[#edf7ef] text-[#1a5d45]" : "border-[#dfeae3] bg-white text-[#465a55]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[1.7fr_0.8fr]">
          <div className="rounded-[18px] border border-[#e2e8e3] bg-[#f8faf8] p-5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-[15px] font-bold text-[#1d2b27]">Câu 3 / 10</div>
              <div className="text-[12px] text-[#5f6d69]">Mẫu 〜たい dùng để biểu đạt ý nghĩa gì?</div>
            </div>

            <div className="rounded-[16px] border border-[#e3e8e4] bg-white p-4">
              <div className="mb-4 text-[28px] font-black leading-tight tracking-[-0.05em] text-[#1d2b27]">
                Mẫu 〜たい dùng để biểu đạt ý nghĩa gì?
              </div>

              <div className="space-y-3">
                {optionState.map((option, index) => (
                  <button
                    key={option.label}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
                      option.active
                        ? "border-[#d8e9dd] bg-[#edf7ef] text-[#1d2b27]"
                        : "border-[#e3e8e4] bg-white text-[#33413d] hover:bg-[#f2f8f3]"
                    }`}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#cfe0d4] bg-white text-[12px] font-bold text-[#1d6f52]">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-[15px] font-medium">{option.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <button className="inline-flex items-center gap-2 rounded-xl border border-[#dfeae3] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#465a55]">
                  <ChevronLeft size={14} />
                  Câu trước
                </button>
                <button className="rounded-xl bg-[#1d6f52] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm">
                  Kiểm tra đáp án
                </button>
                <button className="inline-flex items-center gap-2 rounded-xl border border-[#dfeae3] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#465a55]">
                  Câu tiếp
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-[18px] border border-[#e2e8e3] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
              <div className="mb-3 text-[15px] font-bold text-[#1d2b27]">Tiến độ quiz</div>
              <div className="grid grid-cols-5 gap-2">
                {navigator.map((item) => (
                  <div
                    key={item.index}
                    className={`flex h-9 items-center justify-center rounded-lg text-[13px] font-semibold ${
                      item.state === "done"
                        ? "bg-[#dfeee7] text-[#1a5d45]"
                        : item.state === "current"
                          ? "bg-[#1d6f52] text-white"
                          : "bg-[#f1f4f2] text-[#4c5a56]"
                    }`}
                  >
                    {item.index}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[18px] border border-[#e2e8e3] bg-[#f3f0ff] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
              <div className="text-[12px] uppercase tracking-[0.08em] text-[#6b6d79]">Điểm hiện tại</div>
              <div className="mt-2 text-[30px] font-black tracking-[-0.05em] text-[#1d2b27]">8/10</div>
              <div className="mt-2 text-[12px] text-[#545a62]">Rất tốt! Bạn đã nắm vững mẫu câu ~たい.</div>
            </div>
          </aside>
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
          <div className="rounded-[18px] border border-[#e2e8e3] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[18px] font-extrabold text-[#1d2b27]">Flashcard ôn tập</h2>
              <span className="text-[12px] text-[#5f6d69]">Lật thẻ để ôn lại</span>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {flashcards.map((card) => (
                <div key={card.kanji} className="rounded-[16px] border border-[#dfeae3] bg-[#edf7ef] p-4 text-center shadow-sm">
                  <div className="text-[32px] font-black tracking-[-0.05em] text-[#1d2b27]">{card.kanji}</div>
                  <div className="mt-3 text-[13px] font-medium text-[#1d6f52]">{card.meaning}</div>
                  <div className="mt-2 text-[11px] text-[#64756f]">{card.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[18px] border border-[#e2e8e3] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[18px] font-extrabold text-[#1d2b27]">Kết quả gần đây</h2>
              <span className="text-[12px] text-[#5f6d69]">3 bài</span>
            </div>

            <div className="space-y-3">
              {recentResults.map((item) => (
                <div key={item.title} className="rounded-[14px] border border-[#e3e8e4] bg-white p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-semibold text-[#1d2b27]">{item.title}</div>
                    <span className="rounded-full bg-[#edf7ef] px-2 py-0.5 text-[11px] font-semibold text-[#1a5d45]">{item.score}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[12px] text-[#5d6d68]">
                    <span>{item.time}</span>
                    <span>{item.topic}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
