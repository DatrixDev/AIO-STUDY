import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "../../assets/icons";

type EventModalProps = {
  isOpen: boolean;
  selectedDate: number | null;
  selectedMonth: Date;
  selectedEvent?: { id?: string; day?: number; label?: string; tone?: "green" | "amber" | "blue" | "red" } | null;
  onClose: () => void;
  onDelete?: (eventId?: string, dayNumber?: number) => void;
  onSave: (payload: {
    id?: string;
    title: string;
    type: "Lịch học" | "Deadline" | "Thi cử" | "Nhóm học";
    date: number;
    time: string;
    color: "green" | "amber" | "blue" | "red";
  }) => void;
};

const colorMap = {
  green: "#dff4e9",
  amber: "#fff0cf",
  blue: "#dfeaff",
  red: "#ffe0e0",
};

export default function EventModal({
  isOpen,
  selectedDate,
  selectedMonth,
  selectedEvent = null,
  onClose,
  onDelete,
  onSave,
}: EventModalProps) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"Lịch học" | "Deadline" | "Thi cử" | "Nhóm học">("Lịch học");
  const [dateValue, setDateValue] = useState("");
  const [time, setTime] = useState("08:00");
  const [color, setColor] = useState<"green" | "amber" | "blue" | "red">("green");

  useEffect(() => {
    if (!isOpen) return;

    const safeDate = selectedDate ?? 1;
    const nextDateString = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), safeDate)
      .toISOString()
      .slice(0, 10);

    const label = selectedEvent?.label ?? "";
    const parsedTitle = label ? label.split(" · ")[0].trim() : "";
    const parsedTime = label ? label.split(" · ").slice(1).join(" · ").trim() : "08:00";
    const mappedType = selectedEvent?.tone === "amber"
      ? "Thi cử"
      : selectedEvent?.tone === "blue"
        ? "Nhóm học"
        : selectedEvent?.tone === "red"
          ? "Deadline"
          : "Lịch học";
    const mappedColor = selectedEvent?.tone ?? "green";

    setTitle(parsedTitle || "");
    setType(mappedType as typeof type);
    setDateValue(nextDateString);
    setTime(parsedTime || "08:00");
    setColor(mappedColor as typeof color);
  }, [isOpen, selectedDate, selectedMonth, selectedEvent]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedDate) return;

    onSave({
      id: selectedEvent?.id,
      title: title.trim() || "Sự kiện mới",
      type,
      date: selectedDate,
      time,
      color,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0f172a]/20 p-4 sm:items-center"
        >
          <motion.form
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="w-full max-w-[560px] rounded-[18px] border border-[#dfeae5] bg-white p-4 shadow-[0_20px_50px_rgba(25,60,46,0.12)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[16px] font-extrabold text-[#1b2b24]">
                {selectedDate ? `Thêm sự kiện • Ngày ${selectedDate}` : "Thêm sự kiện"}
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f4f2] text-[#4d5f5a]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Tên sự kiện</label>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="VD: Tiếng Nhật N4"
                  className="w-full rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Loại</label>
                <select
                  value={type}
                  onChange={(event) => setType(event.target.value as typeof type)}
                  className="w-full rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none"
                >
                  <option>Lịch học</option>
                  <option>Deadline</option>
                  <option>Thi cử</option>
                  <option>Nhóm học</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Ngày giờ</label>
                <div className="flex gap-2">
                  <input
                    type="time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className="flex-1 rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="col-span-2">
                <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Ngày</label>
                <input
                  type="date"
                  value={dateValue}
                  onChange={(event) => setDateValue(event.target.value)}
                  className="w-full rounded-xl border border-[#dfeae5] bg-[#f8faf8] px-3 py-2 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-semibold text-[#4d5f5a]">Màu</label>
                <div className="flex items-center gap-2">
                  {(["green", "red", "amber", "blue"] as const).map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setColor(tone)}
                      aria-label={`Chọn màu ${tone}`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl font-bold transition duration-150 cursor-pointer ring-2"
                      style={{
                        backgroundColor: colorMap[tone],
                        color: tone === "green" ? "#1f7a4f" : tone === "red" ? "#b33232" : tone === "amber" ? "#af6d00" : "#3e66d8",
                        borderColor: color === tone ? "#1f7a4f" : "transparent",
                        boxShadow: color === tone ? "0 0 0 2px rgba(31,122,79,0.12)" : "none",
                        transform: color === tone ? "translateY(-1px)" : "none",
                      }}
                    >
                      {tone[0].toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <div>
                {selectedEvent?.id && onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(selectedEvent.id, selectedEvent.day ?? selectedDate ?? undefined)}
                    className="rounded-xl border border-[#f3c6c6] bg-[#fff5f5] px-3 py-2 text-sm font-semibold text-[#b83a3a]"
                  >
                    Xóa sự kiện
                  </button>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[#dfeae5] bg-white px-4 py-2.5 text-sm font-semibold text-[#465c57]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1f7a4f] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_18px_rgba(31,122,79,0.25)]"
                >
                  {selectedEvent?.id ? "Cập nhật" : "Lưu sự kiện"}
                </button>
              </div>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
