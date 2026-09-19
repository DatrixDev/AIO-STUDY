import { motion } from "framer-motion";

import { sharedMotionTransition } from "../common/AnimatedPanel";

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
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={sharedMotionTransition}
      className={`cursor-pointer rounded-[18px] border p-3 text-left transition-all ${isActive ? "border-[#1a5d45] bg-[#dfeee7] shadow-sm" : "border-[#e6ece8]"} ${tone}`}
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#1a5d45] shadow-sm">
        <Icon size={18} />
      </div>
      <div className="text-[13px] font-semibold text-[#1d2d29]">{label}</div>
    </motion.button>
  );
}
