import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tv, LogIn, Link2, KeyRound, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import ActionButton from "@/components/ActionButton";
import CodeDisplay from "@/components/CodeDisplay";
import LinkDisplay from "@/components/LinkDisplay";
import ApiConfig from "@/components/ApiConfig";

type ResultType = "code" | "link" | null;

interface Result {
  type: ResultType;
  value: string;
  label: string;
}

const Index = () => {
  const [apiUrl, setApiUrl] = useState(() =>
    localStorage.getItem("netflix-api-url") || "https://your-fastapi-backend.onrender.com"
  );
  const [loading, setLoading] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  const saveApiUrl = (url: string) => {
    setApiUrl(url);
    localStorage.setItem("netflix-api-url", url);
    toast.success("API URL updated");
  };

  const fetchData = useCallback(async (endpoint: string, label: string, resultType: ResultType, key: string) => {
    setLoading(key);
    setResult(null);
    setError(null);

    try {
      const res = await fetch(`${apiUrl}${endpoint}`);
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      const data = await res.json();

      if (data.success) {
        const value = data.code || data.link || "";
        setResult({ type: resultType, value, label });

        if (resultType === "code" && value) {
          await navigator.clipboard.writeText(value);
          toast.success("Code copied to clipboard!");
        }
      } else {
        setError(data.message || "No result found");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection failed. Check your API URL.");
    } finally {
      setLoading(null);
    }
  }, [apiUrl]);

  const actions = [
    {
      key: "household-code",
      icon: Tv,
      label: "Household Code",
      description: "Get the latest TV verification code",
      variant: "primary" as const,
      onClick: () => fetchData("/api/latest-code?type=household", "Household Code", "code", "household-code"),
    },
    {
      key: "signin-code",
      icon: LogIn,
      label: "Sign-in Code",
      description: "Get the latest sign-in verification code",
      variant: "primary" as const,
      onClick: () => fetchData("/api/latest-code?type=signin", "Sign-in Code", "code", "signin-code"),
    },
    {
      key: "household-link",
      icon: Link2,
      label: "Household Link",
      description: "Get the household update link",
      variant: "secondary" as const,
      onClick: () => fetchData("/api/latest-link?type=household", "Household Link", "link", "household-link"),
    },
    {
      key: "reset-link",
      icon: KeyRound,
      label: "Password Reset",
      description: "Get the password reset link",
      variant: "secondary" as const,
      onClick: () => fetchData("/api/latest-link?type=reset", "Password Reset", "link", "reset-link"),
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />

      <ApiConfig apiUrl={apiUrl} onSave={saveApiUrl} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-lg flex flex-col items-center"
      >
        {/* Logo / Title */}
        <h1 className="font-display text-5xl sm:text-6xl tracking-wide text-primary mb-1">
          NETFLIX
        </h1>
        <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-10">
          Code & Link Fetcher
        </p>

        {/* Action Buttons */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
          {actions.map((action, i) => (
            <motion.div
              key={action.key}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <ActionButton
                icon={action.icon}
                label={action.label}
                description={action.description}
                onClick={action.onClick}
                loading={loading === action.key}
                variant={action.variant}
              />
            </motion.div>
          ))}
        </div>

        {/* Result Display */}
        <AnimatePresence mode="wait">
          {result && result.type === "code" && (
            <CodeDisplay key="code" code={result.value} label={result.label} />
          )}
          {result && result.type === "link" && (
            <LinkDisplay key="link" link={result.value} label={result.label} />
          )}
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 px-5 py-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive"
            >
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-sm">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Footer */}
      <p className="absolute bottom-4 text-xs text-muted-foreground/50">
        Configure your API endpoint via the ⚙️ icon
      </p>
    </div>
  );
};

export default Index;
