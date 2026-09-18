type StatCardProps = {
  label: string;
  value: string;
  note: string;
  tone: string;
  icon: any;
};

export default function StatCard({ label, value, note, tone, icon: Icon }: StatCardProps) {
  return (
    <div className={`rounded-[18px] border border-[#e6ece8] p-4 ${tone}`}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 text-current shadow-sm">
          <Icon size={16} />
        </div>
        <span className="rounded-full bg-white/60 px-2 py-1 text-[10px] font-bold text-current">+12%</span>
      </div>
      <div className="text-[26px] font-extrabold leading-none">{value}</div>
      <div className="mt-2 text-[13px] font-semibold">{label}</div>
      <div className="mt-1 text-[11px] opacity-80">{note}</div>
    </div>
  );
}
