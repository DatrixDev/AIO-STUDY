type QuickActionCardProps = {
  label: string;
  icon: any;
  isActive?: boolean;
  onClick?: () => void;
  tone?: string;
};

export default function QuickActionCard({
  label,
  icon: Icon,
  isActive = false,
  onClick,
  tone = "bg-[#dfeee7]",
}: QuickActionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[18px] border p-3 text-left transition-all ${isActive ? "border-[#1a5d45] bg-[#dfeee7] shadow-sm" : "border-[#e6ece8]"} ${tone}`}
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#1a5d45] shadow-sm">
        <Icon size={18} />
      </div>
      <div className="text-[13px] font-semibold text-[#1d2d29]">{label}</div>
    </button>
  );
}
