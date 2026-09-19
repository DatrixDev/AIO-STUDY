import type { ComponentType, InputHTMLAttributes } from "react";

type SearchBarProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ComponentType<{ size?: number; className?: string }>;
  containerClassName?: string;
  inputClassName?: string;
};

export default function SearchBar({
  icon: Icon,
  containerClassName = "",
  inputClassName = "",
  className = "",
  ...props
}: SearchBarProps) {
  return (
    <div
      className={[
        "relative flex w-full items-center overflow-hidden rounded-[999px] border border-[#e7ece8] bg-[#f8faf8] shadow-[0_1px_0_rgba(0,0,0,0.02)]",
        containerClassName,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {Icon ? (
        <div className="ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-[#1f7a4f] text-white shadow-sm">
          <Icon className="pointer-events-none" size={18} />
        </div>
      ) : null}
      <input
        type="text"
        className={[
          "w-full border-none bg-transparent px-3 py-3 text-[15px] font-medium text-[#1b2b24] placeholder:text-[#7d8f8a] outline-none",
          Icon ? "pl-3" : "pl-4",
          className,
          inputClassName,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    </div>
  );
}
