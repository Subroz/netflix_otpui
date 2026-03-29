import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface CodeDisplayProps {
  code: string;
  label: string;
}

const CodeDisplay = ({ code, label }: CodeDisplayProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-3"
    >
      <p className="text-sm text-muted-foreground uppercase tracking-widest">{label}</p>
      <div
        className="relative cursor-pointer group"
        onClick={handleCopy}
      >
        <div className="font-display text-6xl sm:text-8xl tracking-[0.3em] text-primary code-glow px-8 py-4 rounded-xl bg-secondary/50 border border-border">
          {code}
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/60 rounded-xl">
          {copied ? (
            <Check className="w-8 h-8 text-green-400" />
          ) : (
            <Copy className="w-8 h-8 text-foreground" />
          )}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        {copied ? "Copied!" : "Click to copy"}
      </p>
    </motion.div>
  );
};

export default CodeDisplay;
