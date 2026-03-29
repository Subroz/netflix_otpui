import { useState } from "react";
import { Tv, LogIn, Link2, KeyRound, Copy, Check, ExternalLink, Loader2 } from "lucide-react";

type ResultType = "code" | "link" | null;

interface Result {
  type: ResultType;
  value: string;
  label: string;
  timestamp: string | null;
}

interface ApiResponse {
  success: boolean;
  type: "code" | "link" | null;
  value: string | null;
  timestamp: string | null;
  message?: string;
}

const API_BASE = (import.meta.env.VITE_API_URL as string) || "";

async function fetchFromApi(endpoint: string): Promise<ApiResponse> {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) throw new Error(`Server error ${res.status}`);
  return res.json();
}

export default function Index() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleFetch = async (endpoint: string, label: string, key: string) => {
    if (!email.trim()) {
      setError("Please enter a Netflix email address.");
      return;
    }
    if (!isValidEmail(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(key);
    setResult(null);
    setError(null);
    setCopied(false);

    try {
      const data = await fetchFromApi(`${endpoint}?email=${encodeURIComponent(email.trim())}`);
      if (data.success && data.value) {
        setResult({ type: data.type, value: data.value, label, timestamp: data.timestamp });
      } else {
        setError(data.message || "Not found. Check the email and try again.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection failed. Is the backend running?");
    } finally {
      setLoading(null);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const actions = [
    {
      key: "household",
      icon: Tv,
      label: "Household Code",
      description: "Numeric TV / household code",
      endpoint: "/api/household-code",
      color: "from-red-700 to-red-900",
      hoverColor: "hover:from-red-600 hover:to-red-800",
    },
    {
      key: "household-link",
      icon: Link2,
      label: "Household Link",
      description: "Household access link",
      endpoint: "/api/household-link",
      color: "from-red-700 to-red-900",
      hoverColor: "hover:from-red-600 hover:to-red-800",
    },
    {
      key: "signin",
      icon: LogIn,
      label: "Sign-in Code",
      description: "Login verification code",
      endpoint: "/api/signin-code",
      color: "from-red-700 to-red-900",
      hoverColor: "hover:from-red-600 hover:to-red-800",
    },
    {
      key: "reset",
      icon: KeyRound,
      label: "Reset Password",
      description: "Password reset link",
      endpoint: "/api/reset-link",
      color: "from-zinc-700 to-zinc-900",
      hoverColor: "hover:from-zinc-600 hover:to-zinc-800",
    },
  ];

  return (
    <div className="min-h-screen bg-[#141414] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-[#E50914] text-5xl font-black tracking-tight leading-none">N</span>
          </div>
          <h1 className="text-white text-2xl font-bold tracking-wide mb-1">
            Code Fetcher
          </h1>
          <p className="text-zinc-500 text-sm">
            Enter a Netflix email to retrieve verification codes
          </p>
        </div>

        {/* Email Input */}
        <div className="mb-6">
          <label className="block text-zinc-400 text-xs font-medium uppercase tracking-widest mb-2">
            Netflix Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(null); setResult(null); }}
            onKeyDown={(e) => e.key === "Enter" && actions[0] && handleFetch(actions[0].endpoint, actions[0].label, actions[0].key)}
            placeholder="example@email.com"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition-colors text-sm"
          />
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-3 mb-6">
          {actions.map((action) => {
            const Icon = action.icon;
            const isLoading = loading === action.key;
            return (
              <button
                key={action.key}
                onClick={() => handleFetch(action.endpoint, action.label, action.key)}
                disabled={!!loading}
                className={`flex items-center gap-4 w-full px-5 py-4 rounded-xl bg-gradient-to-r ${action.color} ${action.hoverColor} transition-all duration-200 text-white disabled:opacity-50 disabled:cursor-not-allowed group`}
              >
                <div className="flex-shrink-0">
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-sm">{action.label}</div>
                  <div className="text-xs text-white/60">{action.description}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Result Display */}
        {result && (
          <div className="fade-in bg-zinc-900 border border-zinc-700 rounded-xl p-5 mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-zinc-400 text-xs font-medium uppercase tracking-widest">
                {result.label}
              </span>
              {result.timestamp && (
                <span className="text-zinc-600 text-xs">{result.timestamp}</span>
              )}
            </div>

            {result.type === "code" ? (
              <>
                <div className="text-3xl font-bold text-white tracking-widest my-3 font-mono">
                  {result.value}
                </div>
                <button
                  onClick={() => copyToClipboard(result.value)}
                  className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {copied ? (
                    <><Check className="w-4 h-4 text-green-400" /><span className="text-green-400">Copied!</span></>
                  ) : (
                    <><Copy className="w-4 h-4" /><span>Copy code</span></>
                  )}
                </button>
              </>
            ) : (
              <>
                <p className="text-zinc-400 text-sm my-3">
                  Your link is ready. Click below to open it.
                </p>
                <a
                  href={result.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#E50914] hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Link
                </a>
              </>
            )}
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="fade-in bg-red-950/50 border border-red-900/60 rounded-xl p-4 mb-4">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-zinc-700 text-xs mt-8">
          Codes expire quickly — use them immediately
        </p>
      </div>
    </div>
  );
}
