type CalendarEventItem = {
  id?: string;
  label: string;
  tone: "green" | "amber" | "blue" | "red";
};

type CalendarDayCellProps = {
  day: number | null;
  isToday: boolean;
  isSelected: boolean;
  items?: CalendarEventItem[];
  onClick: (day: number, event?: CalendarEventItem | null) => void;
};

const toneClasses: Record<string, string> = {
  green: "bg-[#dff4e9] text-[#1f7a4f]",
  amber: "bg-[#fff0cf] text-[#af6d00]",
  blue: "bg-[#dfeaff] text-[#3e66d8]",
  red: "bg-[#ffe0e0] text-[#b33232]",
};

export default function CalendarDayCell({ day, isToday, isSelected, items = [], onClick }: CalendarDayCellProps) {
  if (day === null) {
    return <div className="min-h-[118px] w-full rounded-[14px] border border-transparent bg-transparent p-2" />;
  }

  return (
    <button
      type="button"
      onClick={() => onClick(day)}
      className={`min-h-[118px] w-full rounded-[14px] border p-2 text-left transition-all ${
        isSelected
          ? "border-[#1f7a4f] bg-[#eef8f2] shadow-[0_6px_18px_rgba(31,122,79,0.08)]"
          : "border-[#edf1ee] bg-[#fdfefd]"
      } ${isToday ? "ring-2 ring-[#1f7a4f]/20" : ""}`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className={`text-[12px] font-semibold ${isToday ? "text-[#1f7a4f]" : "text-[#2f3c38]"}`}>
          {day}
        </span>
        {isToday && <span className="h-2 w-2 rounded-full bg-[#1f7a4f]" />}
      </div>

      <div className="space-y-1.5">
        {items.map((item, index) => (
          <button
            key={`${day}-${index}`}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onClick(day, item);
            }}
            className={`w-full rounded-[8px] px-2 py-1 text-left text-[10px] font-semibold transition hover:opacity-90 ${toneClasses[item.tone]}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </button>
  );
}
