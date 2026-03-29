import { useState } from "react";
import { Settings, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ApiConfigProps {
  apiUrl: string;
  onSave: (url: string) => void;
}

const ApiConfig = ({ apiUrl, onSave }: ApiConfigProps) => {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState(apiUrl);

  const handleSave = () => {
    onSave(url);
    setOpen(false);
  };

  return (
    <div className="absolute top-4 right-4">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition-colors"
      >
        <Settings className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-80 p-4 rounded-xl bg-card border border-border shadow-2xl z-50"
          >
            <p className="text-sm font-semibold text-foreground mb-2">API Base URL</p>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://your-api.onrender.com"
              className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={handleSave}
              className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Check className="w-4 h-4" />
              Save
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ApiConfig;
