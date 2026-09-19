import {
  Focus,
  Maximize2,
  Pause,
  Play,
  Settings2,
  Volume2,
} from "../../assets/icons";
import PageShell from "../../components/common/PageShell";

const nextTasks = [
  "Luyện nghe nhạc",
  "Làm quiz từ vựng",
  "Đọc bài 13",
];

const focusSounds = ["Mưa nhẹ", "Quán cà phê", "Không âm thanh"];

export default function FocusPage() {
  return (
    <PageShell maxWidth="1280px" className="bg-[#f5f7f5]">
      <div className="flex gap-4">
        <section className="flex-1 rounded-[18px] border border-[#e7ece8] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h1 className="text-[18px] font-black tracking-[-0.04em] text-[#1d2b27] sm:text-[22px]">
                Focus Mode
              </h1>
              <p className="mt-1 text-[12px] text-[#5f6d69] sm:text-[13px]">
                Tập trung vào việc quan trọng nhất thời điểm này.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[#5d6d68]">
              {[Volume2, Maximize2, Settings2].map((Icon, index) => (
                <button
                  key={index}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfeae3] bg-white/80 transition hover:bg-[#edf5ef]"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 flex w-full max-w-[700px] flex-col items-center">
            <div className="flex h-[230px] w-[230px] items-center justify-center rounded-full border-[10px] border-[#1d8d63] bg-[#f8faf8] shadow-[0_12px_24px_rgba(29,141,99,0.08)]">
              <div className="flex h-[155px] w-[155px] items-center justify-center rounded-full bg-[#f8faf8]">
                <div className="text-center">
                  <div className="text-[42px] font-black tracking-[-0.07em] leading-none text-[#1d2b27]">24:32</div>
                  <div className="mt-2 text-[14px] font-medium text-[#687a74]">Phiên tập trung</div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <div className="text-[14px] font-medium text-[#1d2b27]">Ôn ngữ pháp tiếng Nhật – Bài 12</div>
              <span className="inline-flex items-center rounded-full border border-[#d6eadc] bg-[#edf7ef] px-2.5 py-1 text-[10px] font-semibold text-[#186d49]">
                Tiếng Nhật
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {["25 phút", "50 phút", "Tùy chỉnh"].map((item, index) => (
                <button
                  key={item}
                  className={`rounded-[10px] border px-3.5 py-2 text-[12px] font-semibold transition ${
                    index === 0
                      ? "border-[#dfeae3] bg-[#edf6ef] text-[#1d6f52]"
                      : "border-[#dfeae3] bg-white text-[#465a55] hover:bg-[#f3f7f4]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button className="flex items-center gap-2 rounded-xl bg-[#1a8c5e] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_8px_18px_rgba(26,140,94,0.18)] transition hover:bg-[#167e52]">
                <Play size={14} fill="currentColor" />
                Bắt đầu / Tiếp tục
              </button>
              <button className="flex items-center gap-2 rounded-xl border border-[#dfeae3] bg-white px-5 py-3 text-[14px] font-semibold text-[#465a55] transition hover:bg-[#f3f7f4]">
                <Pause size={14} />
                Tạm dừng
              </button>
              <button className="rounded-xl border border-[#dfeae3] bg-white px-5 py-3 text-[14px] font-semibold text-[#465a55] transition hover:bg-[#f3f7f4]">
                Kết thúc
              </button>
            </div>
          </div>

          <div className="mt-8 rounded-[18px] border border-[#dfe5df] bg-[#f4f7f4] p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-[15px] font-extrabold text-[#1f2a26]">Tiến độ hôm nay</h2>
              <span className="text-[12px] font-semibold text-[#1d6f52]">75 / 120 phút</span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#e4eae6]">
              <div className="h-full w-[62.5%] rounded-full bg-[#1a8c5e]" />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { value: "3 phiên", label: "hoàn thành" },
                { value: "1 giờ 15 phút", label: "tập trung" },
                { value: "7 ngày", label: "chuỗi" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-[#e2e8e3] bg-white px-3 py-3 text-center">
                  <div className="text-[18px] font-extrabold tracking-[-0.04em] text-[#1f2a26]">{stat.value}</div>
                  <div className="mt-1 text-[11px] text-[#5d6d68]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="w-[290px] shrink-0 space-y-4">
          <div className="rounded-[18px] border border-[#e3e9e4] bg-[#f8faf8] p-4">
            <h2 className="text-[17px] font-extrabold text-[#1f2a26]">Việc tiếp theo</h2>
            <div className="mt-4 space-y-3">
              {nextTasks.map((task, index) => (
                <div key={task} className="flex items-center gap-3 text-[14px] text-[#3c4a46]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#dfeae3] bg-white text-[10px] font-semibold text-[#1d6f52]">
                    {index + 1}
                  </span>
                  <span>{task}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[18px] border border-[#e3e9e4] bg-[#f8faf8] p-4">
            <h3 className="text-[17px] font-extrabold text-[#1f2a26]">Âm thanh tập trung</h3>
            <div className="mt-4 space-y-3">
              {focusSounds.map((sound, index) => (
                <label key={sound} className="flex cursor-pointer items-center gap-3 text-[14px] text-[#3c4a46]">
                  <input
                    type="radio"
                    checked={index === 0}
                    readOnly
                    className="h-4 w-4 accent-[#1a8c5e]"
                  />
                  <span>{sound}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-[18px] border border-[#ddd7ff] bg-[#f2eeff] p-4">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5f53c7]">
              <Focus size={12} />
              Nhắc nhở nhẹ
            </div>
            <p className="mt-3 text-[15px] font-semibold leading-6 text-[#2b2a42]">
              Chỉ cần tập trung thêm 25 phút.
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
