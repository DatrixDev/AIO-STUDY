import { Check, Clock, Sparkles, Target, Zap } from "../../assets/icons";
import PageShell from "../../components/common/PageShell";

const summary = [
  { title: "Chuỗi dài nhất", value: "14 ngày", tone: "bg-[#edf7ef]" },
  { title: "Chuỗi hiện tại", value: "7 ngày", tone: "bg-[#f5f0ff]" },
  { title: "Tỷ lệ hoàn thành tuần", value: "82%", tone: "bg-[#eef5ff]" },
  { title: "Thói quen cần chú ý", value: "Ngủ trước 23:00", tone: "bg-[#fff4ea]" },
];

const heatmap = [
  [0, 0, 0, 1, 1, 0, 0],
  [0, 1, 1, 2, 2, 1, 0],
  [0, 1, 2, 3, 2, 1, 0],
  [1, 2, 3, 4, 3, 1, 0],
  [0, 1, 2, 3, 4, 2, 0],
  [0, 1, 2, 2, 3, 1, 0],
  [0, 1, 1, 2, 3, 2, 0],
  [0, 0, 1, 2, 2, 1, 0],
];

const rows = ["Tuần 1", "Tuần 2", "Tuần 3", "Tuần 4", "Tuần 5", "Tuần 6", "Tuần 7", "Tuần 8"];

const todayHabits = [
  { title: "Học 2 giờ mỗi ngày", detail: "2 / 2 giờ", complete: true, accent: "#1a8c5e" },
  { title: "Ôn từ vựng tiếng Nhật", detail: "40 / 50 từ", complete: true, accent: "#1a8c5e" },
  { title: "Ngủ trước 23:00", detail: "Chưa thành", complete: false, accent: "#f29b56" },
  { title: "Không dùng mạng xã hội khi học", detail: "90 phút", complete: true, accent: "#1a8c5e" },
];

const habitCards = [
  { name: "Học tập", percent: 82, color: "#1a8c5e" },
  { name: "Từ vựng", percent: 71, color: "#4f76e7" },
  { name: "Giấc ngủ", percent: 57, color: "#ef9a49" },
];

export default function HabitsPage() {
  return (
    <PageShell maxWidth="1280px" className="border-[#1a8c5e] bg-[#f5f7f5]">
      <div className="mx-auto rounded-[18px] border-[3px] border-[#1a8c5e] bg-[#f5f7f5] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-[18px] font-black tracking-[-0.04em] text-[#1d2b27] sm:text-[20px]">Thói quen</h1>
            <p className="mt-1 text-[12px] text-[#5f6d69] sm:text-[13px]">Duy trì những việc nhỏ để tạo tiến bộ lớn.</p>
          </div>

          <button className="inline-flex items-center gap-2 rounded-xl bg-[#1d6f52] px-3 py-2 text-[13px] font-semibold text-white shadow-sm">
            <span className="text-lg leading-none">+</span>
            Thêm thói quen
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {summary.map((item) => (
            <div key={item.title} className={`rounded-[14px] border border-[#e3e8e4] p-3 ${item.tone}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-[#5a6e68]">{item.title}</span>
                <span className="text-[#1d6f52]">
                  {item.title.includes("Chuỗi") ? <Zap size={14} /> : item.title.includes("Tỷ lệ") ? <Target size={14} /> : <Clock size={14} />}
                </span>
              </div>
              <div className="mt-3 text-[18px] font-black tracking-[-0.04em] text-[#1d2b27]">{item.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[2fr_1.1fr]">
          <div className="rounded-[18px] border border-[#e3e8e4] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[18px] font-extrabold text-[#1d2b27]">Tiến độ tháng 9</h2>
              <div className="flex gap-2 text-[10px] text-[#5a6e68]">
                <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-[#eef3ee]" /> Ít hoạt động</span>
                <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-[#7bc8a7]" /> Hoàn thành tốt</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <div className="grid min-w-[520px] grid-cols-[70px_repeat(7,minmax(0,1fr))] gap-2">
                <div />
                {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day) => (
                  <div key={day} className="text-center text-[11px] font-medium text-[#60706b]">{day}</div>
                ))}

                {rows.map((row, rowIndex) => (
                  <>
                    <div key={`${row}-label`} className="py-1 text-[11px] font-medium text-[#60706b]">{row}</div>
                    {heatmap[rowIndex].map((value, index) => (
                      <div
                        key={`${row}-${index}`}
                        className="h-7 rounded-[6px] border border-[#edf2ee]"
                        style={{
                          backgroundColor:
                            value === 0 ? '#eef3ee' :
                            value === 1 ? '#d9f0e4' :
                            value === 2 ? '#bfe5d0' :
                            value === 3 ? '#8ed1a9' : '#3fa96f',
                        }}
                      />
                    ))}
                  </>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[18px] border border-[#e3e8e4] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <h2 className="text-[18px] font-extrabold text-[#1d2b27]">Thói quen hôm nay</h2>
            <div className="mt-4 space-y-3">
              {todayHabits.map((habit) => (
                <div key={habit.title} className="flex items-center gap-3 rounded-[14px] border border-[#e3e8e4] bg-white p-3">
                  <button
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2"
                    style={{
                      borderColor: habit.complete ? habit.accent : '#dfeae3',
                      backgroundColor: habit.complete ? habit.accent : '#eef3ee',
                    }}
                  >
                    {habit.complete && <Check size={14} className="text-white" />}
                  </button>

                  <div className="flex-1">
                    <div className="text-[14px] font-semibold text-[#1d2b27]">{habit.title}</div>
                    <div className="text-[11px] text-[#606f6a]">{habit.detail}</div>
                  </div>

                  <span className="rounded-full bg-[#edf7ef] px-2 py-1 text-[10px] font-semibold text-[#1a5d45]">
                    {habit.complete ? 'Hoàn thành' : 'Chưa'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[1.6fr_0.9fr]">
          <div className="rounded-[18px] border border-[#e3e8e4] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[18px] font-extrabold text-[#1d2b27]">Thói quen của bạn</h2>
              <span className="text-[12px] text-[#5f6d69]">Theo dõi tiến độ</span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {habitCards.map((habit) => (
                <div key={habit.name} className="rounded-[16px] border border-[#e3e8e4] bg-white p-4 text-center">
                  <div className="mx-auto flex h-[90px] w-[90px] items-center justify-center rounded-full border-[8px]" style={{ borderColor: `${habit.color}22`, background: `conic-gradient(${habit.color} ${habit.percent}%, #edf2ee 0)` }}>
                    <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-white text-[18px] font-black text-[#1d2b27]">{habit.percent}%</div>
                  </div>
                  <div className="mt-3 text-[15px] font-bold text-[#1d2b27]">{habit.name}</div>
                  <div className="mt-1 text-[12px] text-[#5d6d68]">{habit.name === 'Học tập' ? 'Tiến độ tuần' : habit.name === 'Từ vựng' ? 'Tiến độ tuần' : 'Giấc ngủ'}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[18px] border border-[#dcefe2] bg-[#eaf7ee] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
              <div className="mb-2 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#1d6f52]">
                <Sparkles size={12} />
                Bản đang làm tốt
              </div>
              <p className="text-[18px] font-bold leading-7 text-[#1d2b27]">
                Bạn đã duy trì học tập 7 ngày liên tiếp. Cố gắng thêm hôm nay nhé!
              </p>
            </div>

            <div className="rounded-[18px] border border-[#e3e8e4] bg-[#f8faf8] p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-[15px] font-bold text-[#1d2b27]">Lịch sử</div>
                <button className="rounded-full border border-[#dfeae3] bg-white px-2 py-1 text-[11px] font-semibold text-[#1d6f52]">Thiết lập nhắc nhở</button>
              </div>

              <div className="rounded-[12px] border border-[#e3e8e4] bg-white p-3">
                <div className="flex items-center justify-between text-[12px] text-[#5d6d68]">
                  <span>Tuần này</span>
                  <span className="font-semibold text-[#1d6f52]">Thiết lập nhắc nhở</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[#edf2ee]">
                  <div className="h-full w-[70%] rounded-full bg-[#1a8c5e]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
