import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LockKeyhole,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  Zap,
} from "lucide-react";
import LogoImage from "../components/LogoImage.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

const TOKEN_KEY = "challengehub_developer_token";
const PROFILE_KEY = "challengehub_developer_profile";
const API_BASE = "/api/v1/developers";
const PUBLIC_API_BASE =
  "https://challengehub.com.ng/api/v1/developer-api";
const MAIN_SITE = "https://challengehub.com.ng";
const DEVELOPER_SITE = "https://developer.challengehub.com.ng";

const numberFormatter = new Intl.NumberFormat("en-NG");

const formatNumber = (value) =>
  numberFormatter.format(Number(value) || 0);

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-NG", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const timeAgo = (value) => {
  if (!value) return "Never";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Never";

  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;

  return formatDate(value);
};

const readStoredProfile = () => {
  try {
    return JSON.parse(
      window.localStorage.getItem(PROFILE_KEY) || "null"
    );
  } catch {
    return null;
  }
};

const readToken = () => {
  try {
    return window.localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
};

const persistSession = ({ token, developer }) => {
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
    window.localStorage.setItem(
      PROFILE_KEY,
      JSON.stringify(developer || null)
    );
  } catch {
    // Private mode: the session still works for this tab.
  }
};

const clearSession = () => {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(PROFILE_KEY);
  } catch {
    // Ignore storage failures.
  }
};

const request = async (path, { method = "GET", body, token } = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.success === false) {
    const error = new Error(
      payload.message || "Something went wrong. Please try again."
    );
    error.status = response.status;
    throw error;
  }

  return payload.data;
};

function DeveloperHeader({ signedIn, onSignOut }) {
  return (
    <header className="safe-top sticky top-0 z-30 border-b border-[#dfece3] bg-white/95 backdrop-blur-[18px]">
      <div className="mx-auto flex h-[74px] w-[min(1180px,calc(100%-48px))] items-center justify-between gap-4 max-[680px]:h-[68px] max-[680px]:w-[calc(100%-36px)]">
        <a
          className="inline-flex items-center gap-2.5 font-heading text-[19px] font-bold tracking-[-0.8px] text-ink"
          href={MAIN_SITE}
        >
          <LogoImage className="h-[40px] w-[40px] shrink-0 rounded-full border border-line bg-white object-contain p-1" />
          <span>
            Challenge<span className="text-brand">Hub</span>
            <span className="ml-2 hidden rounded-full bg-[#eaf6ed] px-2.5 py-1 align-middle text-[10px] font-bold uppercase tracking-[1.4px] text-brand sm:inline">
              Developers
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <a
            href={`${MAIN_SITE}/support`}
            className="hidden rounded-lg px-3 py-2 text-[11px] font-semibold text-[#4d6a57] transition hover:bg-[#f0f7f2] hover:text-brand sm:inline-flex"
          >
            Support
          </a>
          <a
            href={MAIN_SITE}
            className="hidden rounded-lg px-3 py-2 text-[11px] font-semibold text-[#4d6a57] transition hover:bg-[#f0f7f2] hover:text-brand sm:inline-flex"
          >
            Main website
          </a>
          {signedIn && (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#f0d1d1] bg-white px-3 py-2 text-[11px] font-bold text-[#b42318] transition hover:bg-[#fdf1f0]"
            >
              <LogOut size={14} />
              Sign out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

function CodeBlock({ label, code }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures.
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#173b27] bg-[#0a2114] text-[#d9f7e2]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#8fd2a5]">
          {label}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-semibold text-[#a7d8b7] transition hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[11px] leading-[1.7]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    company: "",
    useCase: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  usePageMeta({
    title: "ChallengeHub Developer Portal — API Keys & Documentation",
    description:
      "Create a ChallengeHub developer account, generate API keys and build with the ChallengeHub education API.",
    path: "/developer",
    canonical: `${DEVELOPER_SITE}/`,
  });

  const isSignup = mode === "signup";

  const update = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setStatus("idle");
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("sending");

    try {
      const payload = isSignup
        ? {
            fullName: form.fullName,
            email: form.email,
            password: form.password,
            company: form.company || undefined,
            useCase: form.useCase || undefined,
          }
        : {
            email: form.email,
            password: form.password,
          };

      const data = await request(
        isSignup ? "/register" : "/login",
        {
          method: "POST",
          body: payload,
        }
      );

      onAuthenticated(data);
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError.message ||
          "Could not sign in. Please try again."
      );
    }
  };

  const fieldClass =
    "w-full rounded-lg border border-[#cbded0] bg-white px-[14px] py-[12px] text-[13px] text-ink outline-none placeholder:text-[#9aab9f] focus:border-brand";

  return (
    <div className="safe-top safe-bottom min-h-screen bg-[#f4f8f5]">
      <DeveloperHeader signedIn={false} />

      <main className="mx-auto grid w-[min(1180px,calc(100%-48px))] items-center gap-12 py-12 max-[900px]:w-[calc(100%-36px)] max-[900px]:gap-10 max-[900px]:py-9 lg:grid-cols-[1.04fr_.96fr]">
        <section className="max-w-[560px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#cce8d3] bg-[#eaf6ed] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-brand">
            <Code2 size={14} />
            Developer API
          </p>

          <h1 className="mt-5 font-heading text-[clamp(36px,5vw,56px)] font-bold leading-[1.06] tracking-[-2px] text-ink">
            Build with{" "}
            <span className="text-brand">ChallengeHub.</span>
          </h1>

          <p className="mt-4 max-w-[520px] text-sm leading-[1.8] text-muted">
            Create a developer account, generate an API key and connect
            ChallengeHub practice data to your product. Keys are scoped,
            tracked and revocable at any time.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              [Zap, "Instant API keys"],
              [ShieldCheck, "Hashed and scoped"],
              [RefreshCw, "Usage tracking"],
              [LockKeyhole, "Revoke anytime"],
            ].map(([Icon, label]) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-[#dfece3] bg-white px-3.5 py-3 text-[11px] font-semibold text-[#294b35] shadow-[0_6px_18px_#184b2808]"
              >
                <Icon size={16} className="shrink-0 text-brand" />
                {label}
              </div>
            ))}
          </div>

          <div className="mt-7">
            <CodeBlock
              label="Verify your API key"
              code={`curl ${PUBLIC_API_BASE}/verify \\
  -H "Authorization: Bearer ch_live_your_key"`}
            />
          </div>

          <p className="mt-4 flex items-center gap-1.5 text-[10px] text-[#7b9083]">
            <Sparkles size={12} className="text-brand" />
            Free to start. No card required.
          </p>
        </section>

        <section className="w-full">
          <div className="rounded-[18px] border border-[#dcebe1] bg-white p-6 shadow-[0_24px_70px_#184b2812] sm:p-7">
            <div className="grid grid-cols-2 rounded-xl bg-[#f2f8f4] p-1">
              {[
                ["login", "Sign in"],
                ["signup", "Create account"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => switchMode(value)}
                  className={`rounded-lg px-3 py-2.5 text-[11px] font-bold transition ${
                    mode === value
                      ? "bg-white text-brand shadow-sm"
                      : "text-[#5d7766] hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-brand">
                {isSignup ? "New developer" : "Welcome back"}
              </p>
              <h2 className="mt-2 font-heading text-[27px] font-bold tracking-[-1.1px] text-ink">
                {isSignup ? "Create your account." : "Sign in to your account."}
              </h2>
              <p className="mt-2 text-[12px] leading-[1.7] text-muted">
                {isSignup
                  ? "One account gives you a dashboard for keys, usage and revocation."
                  : "Open your developer console to manage API keys and usage."}
              </p>
            </div>

            <form onSubmit={submit} className="mt-5">
              {isSignup && (
                <>
                  <label
                    htmlFor="developer-name"
                    className="mb-2 block text-[11px] font-semibold text-[#294b35]"
                  >
                    Full name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8aa092]"
                    />
                    <input
                      id="developer-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.fullName}
                      onChange={update}
                      placeholder="Your full name"
                      className={`${fieldClass} pl-10`}
                    />
                  </div>
                </>
              )}

              <label
                htmlFor="developer-email"
                className={`mb-2 block text-[11px] font-semibold text-[#294b35] ${
                  isSignup ? "mt-4" : ""
                }`}
              >
                Work email
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8aa092]"
                />
                <input
                  id="developer-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@company.com"
                  className={`${fieldClass} pl-10`}
                />
              </div>

              {isSignup && (
                <>
                  <label
                    htmlFor="developer-company"
                    className="mb-2 mt-4 block text-[11px] font-semibold text-[#294b35]"
                  >
                    Company or project{" "}
                    <span className="font-normal text-[#8aa092]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="developer-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={update}
                    placeholder="e.g. Acme Learning"
                    className={fieldClass}
                  />
                </>
              )}

              <label
                htmlFor="developer-password"
                className="mb-2 mt-4 block text-[11px] font-semibold text-[#294b35]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="developer-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={isSignup ? 8 : 1}
                  autoComplete={
                    isSignup ? "new-password" : "current-password"
                  }
                  value={form.password}
                  onChange={update}
                  placeholder={
                    isSignup
                      ? "At least 8 characters"
                      : "Enter your password"
                  }
                  className={`${fieldClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8aa092] transition hover:text-brand"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {isSignup && (
                <>
                  <label
                    htmlFor="developer-use-case"
                    className="mb-2 mt-4 block text-[11px] font-semibold text-[#294b35]"
                  >
                    What are you building?{" "}
                    <span className="font-normal text-[#8aa092]">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="developer-use-case"
                    name="useCase"
                    rows={2}
                    maxLength={500}
                    value={form.useCase}
                    onChange={update}
                    placeholder="A study app, school portal, research project…"
                    className={`${fieldClass} resize-none`}
                  />
                </>
              )}

              {error && (
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#f5c2c0] bg-[#fdf1f0] px-3 py-2.5 text-[11px] leading-[1.6] text-[#b42318]">
                  <AlertCircle size={15} className="mt-0.5 shrink-0" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg border border-brand bg-brand px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_25px_#16844725] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    {isSignup ? "Creating account…" : "Signing in…"}
                  </>
                ) : (
                  <>
                    {isSignup ? "Create developer account" : "Open developer console"}
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>

            <p className="mt-4 text-center text-[10px] leading-[1.7] text-[#7b9083]">
              By continuing you agree to use the API responsibly and keep
              your keys private.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#dfece3] py-5 text-center text-[10px] text-[#7b9083]">
        © {new Date().getFullYear()} ChallengeHub. Build responsibly.
      </footer>
    </div>
  );
}

function StatCard({ label, value, hint, icon: Icon }) {
  return (
    <div className="rounded-xl border border-[#dfece3] bg-white p-4 shadow-[0_6px_18px_#184b2808]">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[9px] font-bold uppercase tracking-[1.4px] text-[#7b9083]">
          {label}
        </p>
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#eaf6ed] text-brand">
          <Icon size={15} />
        </span>
      </div>
      <p className="mt-2 font-heading text-[26px] font-bold tracking-[-1px] text-ink">
        {value}
      </p>
      <p className="mt-0.5 text-[10px] text-[#7b9083]">{hint}</p>
    </div>
  );
}

function KeyRow({ apiKey, onRevoke, revoking }) {
  return (
    <tr className="border-b border-[#eef4f0] last:border-0">
      <td className="py-3 pr-3">
        <p className="text-[12px] font-semibold text-ink">
          {apiKey.name}
        </p>
        <p className="mt-0.5 text-[10px] text-[#8aa092]">
          {formatDate(apiKey.createdAt)}
        </p>
      </td>
      <td className="py-3 pr-3">
        <code className="rounded-md bg-[#f2f8f4] px-2 py-1 text-[10px] font-semibold text-[#294b35]">
          {apiKey.maskedKey}
        </code>
      </td>
      <td className="py-3 pr-3 text-right text-[11px] font-semibold text-[#405b49]">
        {formatNumber(apiKey.requestCount)}
      </td>
      <td className="py-3 pr-3 text-[11px] text-[#5d7766]">
        {timeAgo(apiKey.lastUsedAt)}
      </td>
      <td className="py-3 pr-3">
        <span
          className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.6px] ${
            apiKey.isActive
              ? "bg-[#eaf6ed] text-brand"
              : "bg-[#f3f4f3] text-[#7b9083]"
          }`}
        >
          {apiKey.isActive ? "Active" : "Revoked"}
        </span>
      </td>
      <td className="py-3 text-right">
        {apiKey.isActive && (
          <button
            type="button"
            onClick={() => onRevoke(apiKey)}
            disabled={revoking === apiKey.id}
            className="inline-flex items-center gap-1 rounded-md border border-[#f0d1d1] px-2 py-1 text-[10px] font-bold text-[#b42318] transition hover:bg-[#fdf1f0] disabled:opacity-50"
          >
            {revoking === apiKey.id ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Trash2 size={12} />
            )}
            Revoke
          </button>
        )}
      </td>
    </tr>
  );
}

function Dashboard({ developer, token, onSignOut }) {
  const [profile, setProfile] = useState(developer);
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [createStatus, setCreateStatus] = useState("idle");
  const [createError, setCreateError] = useState("");
  const [newKey, setNewKey] = useState("");
  const [keyCopied, setKeyCopied] = useState(false);
  const [revoking, setRevoking] = useState("");

  usePageMeta({
    title: "Developer Console — ChallengeHub",
    description: "Manage ChallengeHub API keys and usage.",
    path: "/developer",
    canonical: `${DEVELOPER_SITE}/`,
    noindex: true,
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [meData, usageData] = await Promise.all([
        request("/me", { token }),
        request("/usage", { token }),
      ]);

      setProfile(meData.developer);
      setUsage(usageData);
    } catch (loadError) {
      if (loadError.status === 401) {
        onSignOut();
        return;
      }

      setError(
        loadError.message || "Could not load your developer console."
      );
    } finally {
      setLoading(false);
    }
  }, [token, onSignOut]);

  useEffect(() => {
    load();
  }, [load]);

  const activeKeys = useMemo(
    () => (usage?.keys || []).filter((key) => key.isActive).length,
    [usage]
  );

  const createKey = async (event) => {
    event.preventDefault();
    setCreateStatus("sending");
    setCreateError("");

    try {
      const data = await request("/keys", {
        method: "POST",
        token,
        body: { name: keyName },
      });

      setNewKey(data.key);
      setKeyCopied(false);
      setKeyName("");
      setCreateStatus("idle");
      setCreating(false);
      await load();
    } catch (createKeyError) {
      if (createKeyError.status === 401) {
        onSignOut();
        return;
      }

      setCreateStatus("error");
      setCreateError(
        createKeyError.message || "The key could not be created."
      );
    }
  };

  const copyKey = async () => {
    try {
      await navigator.clipboard.writeText(newKey);
      setKeyCopied(true);
      window.setTimeout(() => setKeyCopied(false), 2200);
    } catch {
      // Ignore clipboard failures.
    }
  };

  const revokeKey = async (apiKey) => {
    const confirmed = window.confirm(
      `Revoke "${apiKey.name}"? Any app using this key will stop working immediately.`
    );

    if (!confirmed) return;

    setRevoking(apiKey.id);
    setError("");

    try {
      await request(`/keys/${apiKey.id}`, {
        method: "DELETE",
        token,
      });
      await load();
    } catch (revokeError) {
      if (revokeError.status === 401) {
        onSignOut();
        return;
      }

      setError(revokeError.message || "The key could not be revoked.");
    } finally {
      setRevoking("");
    }
  };

  const fieldClass =
    "w-full rounded-lg border border-[#cbded0] bg-white px-3.5 py-2.5 text-[12px] text-ink outline-none placeholder:text-[#9aab9f] focus:border-brand";

  return (
    <div className="safe-top safe-bottom min-h-screen bg-[#f4f8f5]">
      <DeveloperHeader signedIn onSignOut={onSignOut} />

      <main className="mx-auto w-[min(1180px,calc(100%-48px))] py-7 max-[680px]:w-[calc(100%-36px)]">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-brand">
              Developer console
            </p>
            <h1 className="mt-1.5 font-heading text-[30px] font-bold tracking-[-1.3px] text-ink">
              Welcome{profile?.fullName ? `, ${profile.fullName.split(" ")[0]}` : ""}.
            </h1>
            <p className="mt-1 text-[12px] text-muted">
              {profile?.email}
              {profile?.company ? ` · ${profile.company}` : ""}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setCreating((current) => !current);
              setCreateError("");
              setNewKey("");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand bg-brand px-4 py-2.5 text-[12px] font-bold text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_25px_#16844725]"
          >
            <Plus size={15} />
            Create API key
          </button>
        </section>

        {error && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#f5c2c0] bg-[#fdf1f0] px-4 py-3 text-[11px] text-[#b42318]">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        <section className="mt-5 grid grid-cols-4 gap-3 max-[900px]:grid-cols-2">
          <StatCard
            label="Active keys"
            value={loading && !usage ? "—" : formatNumber(activeKeys)}
            hint={`${formatNumber(usage?.totalKeys || 0)} created in total`}
            icon={KeyRound}
          />
          <StatCard
            label="API requests"
            value={formatNumber(usage?.totalRequests || 0)}
            hint="Across all keys"
            icon={Zap}
          />
          <StatCard
            label="Last used"
            value={timeAgo(usage?.lastUsedAt)}
            hint="Most recent key call"
            icon={RefreshCw}
          />
          <StatCard
            label="Member since"
            value={formatDate(profile?.createdAt)}
            hint={profile?.useCase || "ChallengeHub developer"}
            icon={ShieldCheck}
          />
        </section>

        {creating && (
          <section className="mt-5 rounded-xl border border-[#dcebe1] bg-white p-4 shadow-[0_8px_24px_#184b2808]">
            <h2 className="font-heading text-[15px] font-bold text-ink">
              Create a new API key
            </h2>
            <p className="mt-1 text-[11px] text-muted">
              Give it a name you will recognise later, such as “Production”
              or “Local testing”.
            </p>
            <form
              onSubmit={createKey}
              className="mt-3 flex flex-wrap items-start gap-2"
            >
              <input
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={keyName}
                onChange={(event) => setKeyName(event.target.value)}
                placeholder="Key name"
                className={`${fieldClass} max-w-[320px] flex-1`}
              />
              <button
                type="submit"
                disabled={createStatus === "sending"}
                className="inline-flex items-center gap-1.5 rounded-lg border border-brand bg-brand px-4 py-2.5 text-[11px] font-bold text-white disabled:opacity-60"
              >
                {createStatus === "sending" ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Plus size={14} />
                )}
                Generate key
              </button>
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="rounded-lg border border-line px-3 py-2.5 text-[11px] font-semibold text-[#5d7766]"
              >
                Cancel
              </button>
            </form>
            {createError && (
              <p className="mt-2 text-[11px] text-[#b42318]">
                {createError}
              </p>
            )}
          </section>
        )}

        {newKey && (
          <section className="mt-5 rounded-xl border border-[#b9e3c7] bg-[#effaf2] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[1.3px] text-brand">
                  <CheckCircle2 size={14} />
                  Your new API key
                </p>
                <p className="mt-1 text-[11px] text-[#3f6b50]">
                  Copy it now. For security, we only store a hash and cannot
                  show it again.
                </p>
              </div>
              <button
                type="button"
                onClick={copyKey}
                className="inline-flex items-center gap-1.5 rounded-lg border border-brand bg-brand px-3 py-2 text-[11px] font-bold text-white"
              >
                {keyCopied ? <Check size={14} /> : <Copy size={14} />}
                {keyCopied ? "Copied" : "Copy key"}
              </button>
            </div>
            <code className="mt-3 block overflow-x-auto rounded-lg border border-[#cce8d3] bg-white px-3 py-3 text-[11px] font-semibold text-[#123c24]">
              {newKey}
            </code>
            <button
              type="button"
              onClick={() => setNewKey("")}
              className="mt-3 text-[10px] font-bold text-brand underline underline-offset-2"
            >
              I have saved it
            </button>
          </section>
        )}

        <section className="mt-5 overflow-hidden rounded-xl border border-[#dcebe1] bg-white shadow-[0_8px_24px_#184b2808]">
          <div className="flex items-center justify-between gap-3 border-b border-[#eef4f0] px-4 py-3">
            <div>
              <h2 className="font-heading text-[15px] font-bold text-ink">
                API keys
              </h2>
              <p className="text-[10px] text-[#7b9083]">
                Up to 10 active keys per developer account.
              </p>
            </div>
            <button
              type="button"
              onClick={load}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#cbded0] px-2.5 py-1.5 text-[10px] font-bold text-[#294b35] transition hover:border-brand hover:text-brand disabled:opacity-50"
            >
              <RefreshCw
                size={12}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {loading && !usage ? (
            <div className="flex items-center justify-center gap-2 py-12 text-xs text-muted">
              <Loader2 size={16} className="animate-spin text-brand" />
              Loading keys…
            </div>
          ) : (usage?.keys || []).length === 0 ? (
            <div className="px-4 py-12 text-center">
              <KeyRound className="mx-auto text-[#9cb5a5]" size={28} />
              <p className="mt-3 text-[13px] font-semibold text-ink">
                No API keys yet
              </p>
              <p className="mx-auto mt-1 max-w-[340px] text-[11px] leading-[1.7] text-muted">
                Create your first key to start calling the ChallengeHub
                developer API.
              </p>
              <button
                type="button"
                onClick={() => setCreating(true)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-brand bg-brand px-3.5 py-2 text-[11px] font-bold text-white"
              >
                <Plus size={14} />
                Create API key
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto px-4">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#eef4f0] text-[9px] uppercase tracking-[1px] text-[#8aa092]">
                    <th className="py-2.5 pr-3 font-bold">Name</th>
                    <th className="py-2.5 pr-3 font-bold">Key</th>
                    <th className="py-2.5 pr-3 text-right font-bold">
                      Requests
                    </th>
                    <th className="py-2.5 pr-3 font-bold">Last used</th>
                    <th className="py-2.5 pr-3 font-bold">Status</th>
                    <th className="py-2.5 text-right font-bold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {(usage?.keys || []).map((apiKey) => (
                    <KeyRow
                      key={apiKey.id}
                      apiKey={apiKey}
                      onRevoke={revokeKey}
                      revoking={revoking}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section id="api" className="mt-5 rounded-xl border border-[#dcebe1] bg-white p-5 shadow-[0_8px_24px_#184b2808]">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf6ed] text-brand">
              <Rocket size={19} />
            </span>
            <div>
              <h2 className="font-heading text-[17px] font-bold text-ink">
                Quick start
              </h2>
              <p className="mt-1 text-[11px] leading-[1.7] text-muted">
                Send your key as a Bearer token. The same key works with the
                <code className="mx-1 rounded bg-[#f2f8f4] px-1.5 py-0.5 text-[10px] font-semibold text-[#294b35]">
                  x-api-key
                </code>
                header if you prefer.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[1.2px] text-[#7b9083]">
                Base URL
              </p>
              <code className="block overflow-x-auto rounded-lg border border-[#dfece3] bg-[#f7fbf8] px-3 py-2.5 text-[11px] font-semibold text-[#294b35]">
                {PUBLIC_API_BASE}
              </code>

              <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-[1.2px] text-[#7b9083]">
                Verify a key
              </p>
              <CodeBlock
                label="GET /verify"
                code={`curl ${PUBLIC_API_BASE}/verify \\
  -H "Authorization: Bearer ch_live_your_key"`}
              />
            </div>

            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[1.2px] text-[#7b9083]">
                Exam coverage
              </p>
              <CodeBlock
                label="GET /exams"
                code={`curl ${PUBLIC_API_BASE}/exams \\
  -H "Authorization: Bearer ch_live_your_key"`}
              />

              <div className="mt-4 rounded-xl border border-[#e5f0e8] bg-[#f7fbf8] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#7b9083]">
                  Responses
                </p>
                <p className="mt-2 text-[11px] leading-[1.7] text-[#4d6a57]">
                  Successful calls return{" "}
                  <code className="rounded bg-white px-1 py-0.5 text-[10px] font-semibold">
                    success: true
                  </code>{" "}
                  and a{" "}
                  <code className="rounded bg-white px-1 py-0.5 text-[10px] font-semibold">
                    data
                  </code>{" "}
                  object. Invalid or revoked keys return{" "}
                  <code className="rounded bg-white px-1 py-0.5 text-[10px] font-semibold">
                    401
                  </code>
                  .
                </p>
                <p className="mt-2 text-[11px] leading-[1.7] text-[#4d6a57]">
                  Every request is counted against the key that made it, so
                  your usage dashboard stays accurate.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#eef4f0] pt-4 text-[10px] font-semibold text-[#4d6a57]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-brand" />
              Keys are stored as SHA-256 hashes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap size={14} className="text-brand" />
              Usage counted per key
            </span>
            <span className="inline-flex items-center gap-1.5">
              <LockKeyhole size={14} className="text-brand" />
              Revocation is immediate
            </span>
          </div>
        </section>

        <p className="mt-6 text-center text-[10px] text-[#7b9083]">
          Need help?{" "}
          <a
            href={`${MAIN_SITE}/support`}
            className="font-semibold text-brand underline underline-offset-2"
          >
            Contact ChallengeHub support
          </a>
          .
        </p>
      </main>
    </div>
  );
}

export default function Developer() {
  const [token, setToken] = useState(readToken);
  const [profile, setProfile] = useState(readStoredProfile);

  const authenticated = (data) => {
    persistSession(data);
    setToken(data.token);
    setProfile(data.developer);
  };

  const signOut = useCallback(() => {
    clearSession();
    setToken("");
    setProfile(null);
  }, []);

  if (!token || !profile) {
    return <AuthScreen onAuthenticated={authenticated} />;
  }

  return (
    <Dashboard
      token={token}
      developer={profile}
      onSignOut={signOut}
    />
  );
}
