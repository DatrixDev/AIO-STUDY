import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

export const sharedMotionTransition = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1] as const,
};

type AnimatedPanelProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
};

export default function AnimatedPanel({ children, className, ...props }: AnimatedPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={sharedMotionTransition}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
