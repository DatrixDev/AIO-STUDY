import PageShell from "../../components/common/PageShell";

const weeklyChart = [2, 3, 2.5, 4.2, 3.8, 5.1, 4.3];

const subjectBreakdown = [
  { label: "Tiếng Nhật", value: 40, color: "#1f7a4f" },
  { label: "Lập trình mạng", value: 30, color: "#4c7ef3" },
  { label: "AI", value: 20, color: "#b38af7" },
  { label: "CSDL", value: 10, color: "#f2b94b" },
];

const progressBySubject = [
  { name: "Tiếng Nhật", pct: 86, color: "#1f7a4f" },
  { name: "Lập trình mạng", pct: 74, color: "#4c7ef3" },
  { name: "AI", pct: 63, color: "#b38af7" },
  { name: "CSDL", pct: 51, color: "#f2b94b" },
];

const heatmap = [
  [0, 0, 1, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 0, 0],
  [1, 1, 2, 2, 1, 1, 0],
  [1, 2, 2, 3, 2, 1, 0],
  [0, 1, 2, 3, 2, 1, 0],
  [0, 1, 1, 2, 1, 1, 0],
  [0, 0, 1, 1, 1, 0, 0],
];

const insights = [
  "Bạn học hiệu quả nhất từ 19:00–21:00.",
  "Môn Tiếng Nhật đang có tiến độ tốt.",
  "Bạn có 2 deadline cần ưu tiên trong tuần này.",
];

const metricCards = [
  { label: "Tổng thời gian học", value: "24 giờ 30 phút", delta: "+18%" },
  { label: "Task hoàn thành", value: "18 / 24", delta: "75%" },
  { label: "Deadline đúng hạn", value: "92%", delta: "↑ 4%" },
  { label: "Mức tập trung TB", value: "78%", delta: "Ổn định" },
];

function AnalyticsPage() {
  const chartPath = weeklyChart
    .map((point, index) => {
      const x = 18 + index * 42;
      const y = 110 - point * 18;
      return `${index === 0 ? "M" : "L"}${x} ${y}`;
    })
    .join(" ");

  const areaPath = `${chartPath} L 290 120 L 18 120 Z`;

  return (
    <PageShell maxWidth="1280px" className="bg-[#f5f7f5]">
      <div className="mx-auto">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#e7ece8] bg-[#f8faf8] px-3 py-2.5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div>
            <h1 className="text-[20px] font-black tracking-[-0.04em] text-[#1b2b24]">Phân tích học tập</h1>
            <p className="mt-1 text-[13px] text-[#5d6d67]">Theo dõi thời gian học, tiến độ và các điểm cần cải thiện.</p>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 rounded-xl border border-[#dfeae4] bg-white px-3 py-2 text-[12px] font-semibold text-[#234038] shadow-sm">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#a9b9b0] text-[10px]">◌</span>
              01/09/2026 – 17/09/2026
            </button>
            <button className="rounded-xl border border-[#dfeae4] bg-white px-3 py-2 text-[12px] font-semibold text-[#234038] shadow-sm">
              Tất cả môn
            </button>
            <button className="rounded-xl bg-[#1d6f52] px-4 py-2 text-[12px] font-bold text-white shadow-[0_10px_18px_rgba(29,111,82,0.18)]">
              Xuất báo cáo
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {metricCards.map((card) => (
            <div
              key={card.label}
              className="rounded-[16px] border border-[#e3e8e5] bg-[#f2f7f4] p-3"
            >
              <div className="text-[13px] font-semibold text-[#5a6d68]">{card.label}</div>
              <div className="mt-3 flex items-end justify-between gap-2">
                <div className="text-[22px] font-black tracking-[-0.04em] text-[#1b2b24]">{card.value}</div>
                <span className="rounded-full bg-[#dff4e9] px-2 py-1 text-[10px] font-bold text-[#1a5d45]">
                  {card.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[1.7fr_1fr]">
          <div className="space-y-5">
            <div className="rounded-[18px] border border-[#e3e7e4] bg-white p-4 shadow-[0_8px_24px_rgba(27,57,46,0.02)]">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-[18px] font-extrabold text-[#1b2b24]">Thời gian học theo ngày</h2>
                  <p className="text-[12px] text-[#61746d]">7 ngày gần nhất</p>
                </div>
                <div className="rounded-full bg-[#edf7ef] px-2.5 py-1 text-[11px] font-semibold text-[#1f7a4f]">+18%</div>
              </div>

              <div className="flex h-[210px] items-end gap-3 rounded-[14px] bg-[#f7faf8] px-3 pb-3 pt-2">
                <div className="flex flex-1 flex-col justify-between text-[11px] text-[#7d8a84]">
                  <div className="flex justify-between">
                    <span>6h</span>
                    <span>4h</span>
                    <span>2h</span>
                    <span>0h</span>
                  </div>
                  <svg viewBox="0 0 320 120" className="mt-2 h-[120px] w-full">
                    <defs>
                      <linearGradient id="areaGreen" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#6cd3a2" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#6cd3a2" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>
                    <path d={areaPath} fill="url(#areaGreen)" />
                    <path d={chartPath} fill="none" stroke="#1f7a4f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    {weeklyChart.map((point, index) => {
                      const x = 18 + index * 42;
                      const y = 110 - point * 18;
                      return <circle key={`${point}-${index}`} cx={x} cy={y} r="4" fill="#1f7a4f" />;
                    })}
                  </svg>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-[#687d77]">
                {"T2 T3 T4 T5 T6 T7 CN".split(" ").map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
              <div className="rounded-[18px] border border-[#e3e7e4] bg-white p-4 shadow-[0_8px_24px_rgba(27,57,46,0.02)]">
                <h3 className="text-[17px] font-extrabold text-[#1b2b24]">Tiến độ hoàn thành theo môn</h3>
                <div className="mt-4 space-y-4">
                  {progressBySubject.map((subject) => (
                    <div key={subject.name}>
                      <div className="mb-1 flex items-center justify-between text-[13px] font-semibold text-[#344942]">
                        <span>{subject.name}</span>
                        <span>{subject.pct}%</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-[#edf4ef]">
                        <div
                          className="h-2.5 rounded-full"
                          style={{ width: `${subject.pct}%`, backgroundColor: subject.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[18px] border border-[#e3e7e4] bg-white p-4 shadow-[0_8px_24px_rgba(27,57,46,0.02)]">
                <h3 className="text-[17px] font-extrabold text-[#1b2b24]">Khung giờ học hiệu quả nhất</h3>
                <div className="mt-4 grid grid-cols-7 gap-1.5">
                  {heatmap.flatMap((row, rowIndex) =>
                    row.map((value, colIndex) => {
                      const tone =
                        value === 0
                          ? "bg-[#edf5f0]"
                          : value === 1
                            ? "bg-[#dff4e9]"
                            : value === 2
                              ? "bg-[#aae0bf]"
                              : "bg-[#1f7a4f]";

                      return (
                        <div
                          key={`${rowIndex}-${colIndex}`}
                          className={`h-7 rounded-[6px] ${tone}`}
                        />
                      );
                    })
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] font-semibold text-[#6a7d77]">
                  <span>07h</span>
                  <span>10h</span>
                  <span>13h</span>
                  <span>16h</span>
                  <span>19h</span>
                  <span>21h</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-[18px] border border-[#e3e7e4] bg-white p-4 shadow-[0_8px_24px_rgba(27,57,46,0.02)]">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-[17px] font-extrabold text-[#1b2b24]">Thời gian theo môn</h3>
              </div>

              <div className="flex items-center justify-center gap-4">
                <div
                  className="relative flex h-[150px] w-[150px] items-center justify-center rounded-full"
                  style={{
                    background: "conic-gradient(#1f7a4f 0 40%, #4c7ef3 40% 70%, #b38af7 70% 90%, #f2b94b 90% 100%)",
                  }}
                >
                  <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full bg-white text-[22px] font-black text-[#1b2b24]">
                    24h
                  </div>
                </div>

                <div className="flex-1 space-y-2 text-[12px] font-semibold text-[#364d46]">
                  {subjectBreakdown.map((subject) => (
                    <div key={subject.label} className="flex items-center gap-2">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: subject.color }}
                      />
                      <span className="flex-1">{subject.label}</span>
                      <span>{subject.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#dfeae3] bg-[#eef6ef] p-4 shadow-[0_8px_24px_rgba(27,57,46,0.02)]">
              <h3 className="text-[17px] font-extrabold text-[#1b2b24]">Nhận xét từ AI</h3>
              <div className="mt-4 space-y-3">
                {insights.map((insight) => (
                  <div key={insight} className="flex items-start gap-2 rounded-[12px] bg-white/60 p-2.5 text-[12px] font-medium text-[#2e433b]">
                    <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#dff4e9] text-[10px] text-[#1a5d45]">✓</span>
                    <span>{insight}</span>
                  </div>
                ))}
              </div>

              <button className="mt-4 w-full rounded-xl bg-[#1d6f52] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_18px_rgba(29,111,82,0.18)]">
                Tạo kế hoạch cải thiện
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default AnalyticsPage;
