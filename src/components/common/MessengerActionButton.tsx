import type { ComponentType, MouseEventHandler, ReactNode } from "react";

type MessengerActionButtonProps = {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  count?: number;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  children?: ReactNode;
};

export default function MessengerActionButton({
  icon: Icon,
  label,
  count,
  onClick,
  className = "",
  children,
}: MessengerActionButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={[
        "relative flex h-9 w-9 items-center justify-center rounded-full border border-[#e7ece8] bg-white text-[#4b5d57] shadow-[0_1px_0_rgba(0,0,0,0.02)] transition hover:bg-[#edf7ef]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Icon size={16} />
      {typeof count === "number" && count > 0 ? (
        <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d75f58] px-1 text-[9px] font-bold text-white">
          {count}
        </span>
      ) : null}
      {children}
    </button>
  );
}
