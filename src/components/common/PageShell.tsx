import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  className?: string;
  header?: ReactNode;
  maxWidth?: string;
};

export default function PageShell({
  children,
  className = "",
  header,
  maxWidth = "1280px",
}: PageShellProps) {
  return (
    <div className="min-h-screen bg-[#edf1ee] p-3 text-[#1b2b24] sm:p-4 lg:p-5">
      <div
        className={[
          "mx-auto overflow-hidden rounded-[20px] border border-[#dfe9e2] bg-[#f5f7f5] p-4 shadow-[0_10px_24px_rgba(22,64,49,0.04)] transition-all duration-200 sm:p-5",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ maxWidth }}
      >
        {header ? <div className="mb-5">{header}</div> : null}
        {children}
      </div>
    </div>
  );
}
