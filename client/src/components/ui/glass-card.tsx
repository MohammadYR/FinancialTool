import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "hover" | "interactive";
}

export function GlassCard({ children, className, variant = "default", ...props }: GlassCardProps) {
  const variants = {
    default: "glass",
    hover: "glass glass-hover",
    interactive: "glass hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer glass-hover"
  };

  return (
    <motion.div 
      className={cn("rounded-xl p-6", variants[variant], className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
