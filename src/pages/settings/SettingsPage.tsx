import PageShell from "../../components/common/PageShell";

const navItems = [
  "Hồ sơ",
  "Thông báo",
  "Focus Mode",
  "AI & Smart Planner",
  "Giao diện",
  "Bảo mật",
];

const notificationRows = [
  { label: "Deadline reminder", detail: "Nhắc nhở trước 1 ngày", enabled: true },
  { label: "Daily study reminder", detail: "Nhắc học vào 19:00", enabled: true },
  { label: "Habit reminder", detail: "Bật nhắc nhở thói quen", enabled: false },
];

const focusRows = [
  { label: "Pomodoro mặc định", value: "25 phút" },
  { label: "Nghỉ ngắn", value: "5 phút" },
  { label: "Nghỉ dài", value: "15 phút" },
  { label: "Âm thanh tập trung", value: "Mưa" },
];

const aiRows = [
  { label: "Tự động tạo buổi ôn tập", enabled: true },
  { label: "Gợi ý kế hoạch học tập", enabled: true },
  { label: "Tạo quiz từ ghi chú", enabled: false },
];

const appearanceRows = [
  { label: "Chế độ hiển thị", value: "Sáng" },
  { label: "Cỡ chữ", value: "Mặc định" },
];

const securityRows = [
  { label: "Đổi mật khẩu", value: "Cập nhật" },
  { label: "Hoạt động đăng nhập", value: "Xem lịch sử" },
  { label: "Xác thực 2 bước", enabled: true },
];

const profileFields = [
  { label: "Họ tên", value: "Võ Quốc Đạt" },
  { label: "Trường/lớp", value: "Đại học Bách Khoa" },
  { label: "Chuyên ngành", value: "Công nghệ thông tin" },
  { label: "Múi giờ", value: "GMT+7 · Việt Nam" },
];

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <button
      type="button"
      className={`relative h-6 w-11 rounded-full transition-all ${enabled ? "bg-[#1f7a4f]" : "bg-[#dfe7e2]"}`}
      aria-label="toggle"
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${enabled ? "left-6" : "left-1"}`}
      />
    </button>
  );
}

export default function SettingsPage() {
  return (
    <PageShell maxWidth="1280px" className="bg-[#f5f7f5]">
      <div className="mx-auto">
        <div className="mb-4 flex items-center justify-between gap-3 rounded-[18px] border border-[#e7ece8] bg-[#f8faf8] px-3 py-2.5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <div>
            <h1 className="text-[22px] font-black tracking-[-0.04em] text-[#1b2b24]">Cài đặt</h1>
            <p className="mt-1 text-[13px] text-[#61716d]">Tùy chỉnh StudyFlow theo cách học của bạn.</p>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="rounded-[18px] border border-[#dfeae4] bg-[#f8faf8] p-3 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            <nav className="space-y-1">
              {navItems.map((item, index) => (
                <button
                  key={item}
                  type="button"
                  className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition ${
                    index === 0
                      ? "bg-[#e5f5ea] text-[#1b5d45]"
                      : "text-[#425751] hover:bg-[#edf3ef]"
                  }`}
                >
                  <span className={`mr-2 h-2.5 w-2.5 rounded-full ${index === 0 ? "bg-[#1d6f52]" : "bg-[#c5d3cd]"}`} />
                  {item}
                </button>
              ))}
            </nav>
          </aside>

          <main className="space-y-5">
            <section className="rounded-[18px] border border-[#dfeae4] bg-white p-4 shadow-[0_8px_20px_rgba(35,64,50,0.02)]">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#dfeee7] text-[26px] font-black text-[#1b5d45]">
                    Đ
                  </div>
                  <div>
                    <div className="text-[20px] font-black text-[#1b2b24]">Võ Quốc Đạt</div>
                    <div className="text-[13px] text-[#5b7169]">daoquocdat@edu.vn</div>
                  </div>
                </div>

                <button className="rounded-xl border border-[#dfeae4] bg-white px-4 py-2 text-[12px] font-semibold text-[#1d5b45] shadow-sm">
                  Thay đổi ảnh đại diện
                </button>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {profileFields.map((field) => (
                  <label key={field.label} className="block">
                    <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#5f6d69]">
                      {field.label}
                    </span>
                    <input
                      type="text"
                      value={field.value}
                      readOnly
                      className="w-full rounded-xl border border-[#dfeae4] bg-[#f9faf9] px-3 py-2.5 text-[13px] font-medium text-[#2e413b] outline-none"
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className="rounded-[18px] border border-[#dfeae4] bg-white p-4 shadow-[0_8px_20px_rgba(35,64,50,0.02)]">
              <div className="mb-4 text-[18px] font-extrabold text-[#1b2b24]">Tùy chỉnh học tập</div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-[14px] border border-[#e2e9e4] bg-[#f7faf8] p-3">
                  <div className="mb-3 text-[15px] font-bold text-[#1b2b24]">Thông báo</div>
                  <div className="space-y-3">
                    {notificationRows.map((item) => (
                      <div key={item.label} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5">
                        <div>
                          <div className="text-[13px] font-semibold text-[#2b413d]">{item.label}</div>
                          <div className="text-[11px] text-[#61746d]">{item.detail}</div>
                        </div>
                        <Toggle enabled={item.enabled} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[14px] border border-[#e2e9e4] bg-[#f7faf8] p-3">
                  <div className="mb-3 text-[15px] font-bold text-[#1b2b24]">Focus Mode</div>
                  <div className="space-y-3">
                    {focusRows.map((item) => (
                      <div key={item.label} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5">
                        <span className="text-[13px] font-medium text-[#2b413d]">{item.label}</span>
                        <button className="rounded-lg border border-[#dfeae4] bg-[#f8faf8] px-2.5 py-1.5 text-[12px] font-semibold text-[#2e413b]">
                          {item.value}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[14px] border border-[#e2e9e4] bg-[#f7faf8] p-3">
                  <div className="mb-3 text-[15px] font-bold text-[#1b2b24]">AI & Smart Planner</div>
                  <div className="space-y-3">
                    {aiRows.map((item) => (
                      <div key={item.label} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5">
                        <span className="text-[13px] font-medium text-[#2b413d]">{item.label}</span>
                        <Toggle enabled={item.enabled} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[14px] border border-[#e2e9e4] bg-[#f7faf8] p-3">
                  <div className="mb-3 text-[15px] font-bold text-[#1b2b24]">Giao diện</div>
                  <div className="space-y-3">
                    {appearanceRows.map((item) => (
                      <div key={item.label} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5">
                        <span className="text-[13px] font-medium text-[#2b413d]">{item.label}</span>
                        <button className="rounded-lg border border-[#dfeae4] bg-[#f8faf8] px-2.5 py-1.5 text-[12px] font-semibold text-[#2e413b]">
                          {item.value}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[14px] border border-[#e2e9e4] bg-[#f7faf8] p-3 lg:col-span-2">
                  <div className="mb-3 text-[15px] font-bold text-[#1b2b24]">Bảo mật</div>
                  <div className="space-y-3">
                    {securityRows.map((item) => (
                      <div key={item.label} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5">
                        <span className="text-[13px] font-medium text-[#2b413d]">{item.label}</span>
                        {typeof item.enabled === "boolean" ? (
                          <Toggle enabled={item.enabled} />
                        ) : (
                          <button className="rounded-lg border border-[#dfeae4] bg-[#f8faf8] px-2.5 py-1.5 text-[12px] font-semibold text-[#2e413b]">
                            {item.value}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-[18px] border border-[#f2c9c9] bg-[#fdf1f1] p-4 shadow-[0_8px_20px_rgba(35,64,50,0.02)]">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-[15px] font-bold text-[#b53d48]">Xóa tài khoản</div>
                  <div className="text-[12px] text-[#8a5056]">Tạo tài khoản sẽ xóa vĩnh viễn tất cả dữ liệu học tập của bạn.</div>
                </div>
                <button className="rounded-xl border border-[#e8b5ba] bg-[#fff8f8] px-4 py-2 text-[12px] font-bold text-[#b53d48] shadow-sm">
                  Xóa tài khoản
                </button>
              </div>
            </section>
          </main>
        </div>
      </div>
    </PageShell>
  );
}
