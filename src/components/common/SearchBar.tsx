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
        "relative w-full overflow-hidden rounded-[14px] border border-[#e7ece8] bg-white shadow-[0_1px_0_rgba(0,0,0,0.02)]",
        containerClassName,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {Icon ? (
        <Icon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7d8f8a]" size={15} />
      ) : null}
      <input
        type="text"
        className={[
          "w-full border-none bg-transparent py-2.5 text-[13px] text-[#1b2b24] placeholder:text-[#7d8f8a] outline-none",
          Icon ? "pl-9" : "pl-3",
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
