import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ActionButtonProps {
  icon: LucideIcon;
  label: string;
  description: string;
  onClick: () => void;
  loading?: boolean;
  variant?: "primary" | "secondary";
}

const ActionButton = ({ icon: Icon, label, description, onClick, loading, variant = "secondary" }: ActionButtonProps) => {
  const baseClasses = "relative w-full p-5 rounded-xl border transition-all duration-300 text-left group overflow-hidden";
  const variantClasses = variant === "primary"
    ? "bg-primary/10 border-primary/30 hover:border-primary/60 hover:card-glow"
    : "bg-secondary border-border hover:border-muted-foreground/30 hover:bg-netflix-hover";

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variantClasses}`}
      onClick={onClick}
      disabled={loading}
    >
      {variant === "primary" && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
      )}
      <div className="relative flex items-start gap-4">
        <div className={`p-2.5 rounded-lg ${variant === "primary" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground group-hover:text-foreground"} transition-colors`}>
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Icon className="w-5 h-5" />}
        </div>
        <div>
          <p className="font-semibold text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
    </motion.button>
  );
};

export default ActionButton;
