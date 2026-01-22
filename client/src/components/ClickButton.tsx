import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ClickButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  isLoading?: boolean;
}

export function ClickButton({ label, isLoading, className, ...props }: ClickButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.96 }}
      disabled={isLoading}
      className={cn(
        "relative overflow-hidden group",
        "px-6 py-4 rounded-xl",
        "bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20",
        "text-lg font-medium text-slate-200 hover:text-white",
        "shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30",
        "transition-colors duration-300",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading ? (
          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          label
        )}
      </span>
    </motion.button>
  );
}
