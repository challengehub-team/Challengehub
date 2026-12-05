import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Database,
  Eye,
  EyeOff,
  Gift,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  RefreshCw,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";
import LogoImage from "../components/LogoImage.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

const TOKEN_KEY = "challengehub_admin_token";
const ADMIN_KEY = "challengehub_admin_profile";
const API_BASE = "/api/v1/admin";
const MAIN_SITE = "https://challengehub.com.ng";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "growth", label: "Growth", icon: TrendingUp },
  { id: "weekly", label: "Weekly winners", icon: Trophy },
  { id: "learners", label: "Learners", icon: Users },
  { id: "revenue", label: "Revenue", icon: Wallet },
  { id: "broadcast", label: "Broadcast", icon: Send },
];

const METRICS = {
  signups: { label: "Signups", color: "#168447", key: "signups" },
  sessions: { label: "Practice sessions", color: "#2563eb", key: "sessions" },
  requests: { label: "API requests", color: "#7c3aed", key: "requests" },
  answers: { label: "Questions answered", color: "#d97706", key: "answers" },
  revenue: { label: "Revenue", color: "#db2777", key: "revenueKobo" },
};

const numberFormatter = new Intl.NumberFormat("en-NG");

const formatNumber = (value) => numberFormatter.format(Number(value) || 0);

const formatNaira = (kobo) => {
  const amount = (Number(kobo) || 0) / 100;
  return `₦${amount.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
};

const formatDay = (value) => {
  if (!value) return "";
  const [year, month, day] = String(value).split("-").map(Number);
  if (!year || !month || !day) return String(value);
  return new Date(year, month - 1, day).toLocaleDateString("en-NG", {
    month: "short",
    day: "numeric",
  });
};

const formatDateTime = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-NG", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const timeAgo = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDay(date.toISOString().slice(0, 10));
};

const readStoredAdmin = () => {
  try {
    return JSON.parse(window.localStorage.getItem(ADMIN_KEY) || "null");
  } catch {
    return null;
  }
};

function GrowthBadge({ value, suffix = "vs yesterday" }) {
  const number = Number(value) || 0;
  const positive = number > 0;
  const neutral = number === 0;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
        neutral
          ? "bg-[#eef2f0] text-[#677d70]"
          : positive
            ? "bg-[#e8f7ed] text-[#127a41]"
            : "bg-[#fdecec] text-[#b42318]"
      }`}
    >
      <Icon size={12} />
      {neutral ? "0%" : `${positive ? "+" : ""}${number}%`}
      <span className="font-medium opacity-80">{suffix}</span>
    </span>
  );
}

function KpiCard({ icon: Icon, label, value, caption, growth, growthLabel = "vs yesterday", accent = "brand" }) {
  const accents = {
    brand: "border-[#cce8d3] bg-[#eaf6ed] text-brand",
    blue: "border-[#cfe0fb] bg-[#edf4ff] text-[#2563eb]",
    amber: "border-[#f5e3bd] bg-[#fdf6e9] text-[#b45309]",
    pink: "border-[#f6d3e3] bg-[#fdf0f6] text-[#be185d]",
    violet: "border-[#ddd1f7] bg-[#f3effd] text-[#6d28d9]",
  };

  return (
    <div className="rounded-2xl border border-[#e1ebe5] bg-white p-5 shadow-[0_4px_18px_#184b280a]">
      <div className="flex items-start justify-between gap-3">
        <div className={`grid h-10 w-10 place-items-center rounded-xl border ${accents[accent]}`}>
          <Icon size={19} />
        </div>
        {growth !== undefined && <GrowthBadge value={growth} suffix={growthLabel} />}
      </div>
      <p className="mt-4 font-heading text-[27px] font-bold leading-none tracking-[-1px] text-ink">
        {value}
      </p>
      <p className="mt-2 text-[11px] font-bold uppercase tracking-[1.2px] text-[#6b8173]">
        {label}
      </p>
      {caption && <p className="mt-1.5 text-[11px] leading-[1.5] text-[#7b9083]">{caption}</p>}
    </div>
  );
}

function MiniStat({ label, value, previous, suffix = "yesterday" }) {
  return (
    <div className="rounded-xl border border-[#e3ece6] bg-[#fbfdfb] px-4 py-3">
      <p className="text-[10px] font-bold uppercase tracking-[1.1px] text-[#6b8173]">{label}</p>
      <p className="mt-1 font-heading text-[20px] font-bold leading-none text-ink">{value}</p>
      <p className="mt-1.5 text-[10px] text-[#7b9083]">
        {previous} {suffix}
      </p>
    </div>
  );
}

function TrendChart({ days, values, color = "#168447", formatter = formatNumber }) {
  const width = 760;
  const height = 250;
  const pad = { top: 30, right: 20, bottom: 36, left: 20 };
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;
  const max = Math.max(1, ...values);
  const gradientId = `admin-chart-${color.replace("#", "")}`;

  const points = values.map((value, index) => ({
    value,
    day: days[index],
    x:
      pad.left +
      (values.length <= 1 ? innerWidth / 2 : (index * innerWidth) / (values.length - 1)),
    y: pad.top + innerHeight - (value / max) * innerHeight,
  }));

  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    pad.top + innerHeight
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(pad.top + innerHeight).toFixed(1)} Z`;

  const labelEvery = Math.max(1, Math.ceil(points.length / 7));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Daily trend chart">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.26" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
        const y = pad.top + innerHeight * ratio;
        return (
          <line
            key={ratio}
            x1={pad.left}
            x2={width - pad.right}
            y1={y}
            y2={y}
            stroke="#e3ede6"
            strokeDasharray="4 6"
          />
        );
      })}

      <path d={areaPath} fill={`url(#${gradientId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {points.map((point) => (
        <circle
          key={point.day}
          cx={point.x}
          cy={point.y}
          r="3.6"
          fill="#ffffff"
          stroke={color}
          strokeWidth="2"
        >
          <title>{`${formatDay(point.day)}: ${formatter(point.value)}`}</title>
        </circle>
      ))}

      {points.map((point, index) => {
        const isLast = index === points.length - 1;
        if (index % labelEvery !== 0 && !isLast) return null;
        return (
          <text
            key={`label-${point.day}`}
            x={point.x}
            y={height - 12}
            textAnchor={index === 0 ? "start" : isLast ? "end" : "middle"}
            fontSize="10"
            fill="#70857a"
          >
            {formatDay(point.day)}
          </text>
        );
      })}
    </svg>
  );
}

function SectionCard({ id, eyebrow, title, subtitle, action, children, className = "" }) {
  return (
    <section
      id={id}
      className={`safe-scroll rounded-2xl border border-[#e1ebe5] bg-white shadow-[0_4px_18px_#184b280a] ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#eaf1ec] px-5 py-4">
        <div>
          {eyebrow && (
            <p className="text-[10px] font-bold uppercase tracking-[1.4px] text-brand">{eyebrow}</p>
          )}
          <h2 className="mt-1 font-heading text-[17px] font-bold text-ink">{title}</h2>
          {subtitle && <p className="mt-1 text-[11px] leading-[1.6] text-[#78907f]">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function StatusPill({ status }) {
  const value = String(status || "").toLowerCase();
  const styles =
    value === "success"
      ? "bg-[#e8f7ed] text-[#127a41]"
      : value === "pending"
        ? "bg-[#fdf3df] text-[#a16207]"
        : "bg-[#fdecec] text-[#b42318]";
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold capitalize ${styles}`}>
      {value || "unknown"}
    </span>
  );
}

function EmptyRow({ children }) {
  return <p className="py-8 text-center text-xs text-[#7b9083]">{children}</p>;
}

function Sidebar({ admin, active, onNavigate, onSignOut }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-[238px] shrink-0 flex-col border-r border-[#13351f] bg-[#0d2a1a] px-4 py-5 text-white lg:flex">
      <a className="flex items-center gap-2.5 px-2" href={MAIN_SITE}>
        <LogoImage className="h-10 w-10 rounded-full border border-white/20 bg-white object-contain p-1" />
        <span className="font-heading text-[18px] font-bold tracking-[-0.7px]">
          Challenge<span className="text-[#4ade80]">Hub</span>
        </span>
      </a>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
        <p className="text-[9px] font-bold uppercase tracking-[1.4px] text-[#86b697]">Signed in as</p>
        <p className="mt-1 truncate text-[12px] font-semibold text-white">{admin?.fullName || "Admin"}</p>
        <p className="truncate text-[10px] text-[#8fb9a0]">{admin?.email || ""}</p>
      </div>

      <nav className="mt-5 flex flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[12px] font-semibold transition ${
              active === id
                ? "bg-[#168447] text-white shadow-[0_8px_20px_#16844745]"
                : "text-[#a9cbb6] hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-2">
        <a
          href={MAIN_SITE}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-semibold text-[#a9cbb6] transition hover:bg-white/5 hover:text-white"
        >
          <Sparkles size={15} />
          View main website
        </a>
        <button
          type="button"
          onClick={onSignOut}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[11px] font-semibold text-[#ffb4b4] transition hover:bg-[#ff6b6b1a]"
        >
          <LogOut size={15} />
          Sign out
        </button>
      </div>
    </aside>
  );
}

function LoginScreen({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  usePageMeta({
    title: "Admin Console — ChallengeHub",
    description: "Private ChallengeHub growth dashboard.",
    path: "/admin",
    noindex: true,
  });

  const update = (event) =>
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("sending");

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload.success === false) {
        throw new Error(payload.message || "Invalid email or password.");
      }

      onLogin(payload.data);
    } catch (loginError) {
      setStatus("error");
      setError(loginError.message || "Could not sign in. Please try again.");
    }
  };

  const fieldClass =
    "w-full rounded-lg border border-[#cbded0] bg-white px-[14px] py-[13px] text-[13px] text-ink outline-none placeholder:text-[#9aab9f] focus:border-brand";

  return (
    <div className="safe-top safe-bottom grid min-h-screen bg-[#f4f8f5] lg:grid-cols-[1.02fr_.98fr]">
      <div className="relative hidden overflow-hidden bg-[#0d2a1a] p-12 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-full bg-[#16844730] blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-[#4ade8014] blur-3xl" />

        <a className="relative flex items-center gap-3" href={MAIN_SITE}>
          <LogoImage className="h-12 w-12 rounded-full border border-white/20 bg-white object-contain p-1" />
          <span className="font-heading text-[22px] font-bold tracking-[-0.9px]">
            Challenge<span className="text-[#4ade80]">Hub</span>
          </span>
        </a>

        <div className="relative my-auto max-w-[430px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.6px] text-[#86e8a8]">
            <ShieldCheck size={14} />
            Admin console
          </p>
          <h1 className="mt-5 font-heading text-[42px] font-bold leading-[1.08] tracking-[-2px]">
            Grow ChallengeHub with clarity.
          </h1>
          <p className="mt-4 text-[13px] leading-[1.8] text-[#b7d5c4]">
            Track daily signups, practice activity, API demand, revenue, referrals
            and weekly winners — all in one private dashboard.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              [UserPlus, "Daily signups"],
              [Activity, "Live activity"],
              [Trophy, "Weekly winners"],
              [Wallet, "Revenue"],
            ].map(([Icon, label]) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-[11px] font-semibold text-[#d5e9dc]"
              >
                <Icon size={16} className="text-[#4ade80]" />
                {label}
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-[10px] text-[#6f9c81]">
          Private access only. Activity is logged for security.
        </p>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[410px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <LogoImage className="h-11 w-11 rounded-full border border-line bg-white object-contain p-1" />
            <span className="font-heading text-[20px] font-bold tracking-[-0.8px] text-ink">
              Challenge<span className="text-brand">Hub</span>
            </span>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-brand">
            Admin sign in
          </p>
          <h2 className="mt-2 font-heading text-[31px] font-bold tracking-[-1.3px] text-ink">
            Welcome back.
          </h2>
          <p className="mt-2 text-[12px] leading-[1.7] text-muted">
            Sign in with your ChallengeHub admin account to open the growth
            dashboard.
          </p>

          <form onSubmit={submit} className="mt-7">
            <label htmlFor="admin-email" className="mb-2 block text-[11px] font-semibold text-[#294b35]">
              Email address
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8aa092]"
              />
              <input
                id="admin-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={update}
                placeholder="admin@challengehub.com.ng"
                className={`${fieldClass} pl-10`}
              />
            </div>

            <label htmlFor="admin-password" className="mb-2 mt-4 block text-[11px] font-semibold text-[#294b35]">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={form.password}
                onChange={update}
                placeholder="Enter your password"
                className={`${fieldClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8aa092] transition hover:text-brand"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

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
              {status === "sending" ? "Signing in..." : "Open dashboard"}
              <TrendingUp size={17} />
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-[10px] text-[#7b9083]">
            <a href={MAIN_SITE} className="font-semibold text-brand transition hover:underline">
              ← Back to website
            </a>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck size={12} />
              Secure admin access
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ admin, data, loading, error, lastUpdated, onRefresh, onSignOut }) {
  const [metric, setMetric] = useState("signups");
  const [active, setActive] = useState("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [broadcastForm, setBroadcastForm] = useState({ title: "", body: "" });
  const [broadcastStatus, setBroadcastStatus] = useState("idle");
  const [broadcastMessage, setBroadcastMessage] = useState("");

  const navigate = (id) => {
    setActive(id);
    setMobileNav(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const series = data?.series || { days: [], signups: [], sessions: [], answers: [], requests: [], revenueKobo: [] };
  const selected = METRICS[metric];
  const chartValues = series[selected.key] || [];

  const broadcast = async (event) => {
    event.preventDefault();
    setBroadcastStatus("sending");
    setBroadcastMessage("");

    try {
      const token = window.localStorage.getItem(TOKEN_KEY);
      const response = await fetch(`${API_BASE}/broadcast`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(broadcastForm),
      });

      const payload = await response.json().catch(() => ({}));

      if (response.status === 401) {
        onSignOut();
        throw new Error("Your admin session expired. Please sign in again.");
      }

      if (!response.ok || payload.success === false) {
        throw new Error(payload.message || "The broadcast could not be sent.");
      }

      const created = payload.data?.inbox?.created || 0;
      const pushSent = payload.data?.push?.sent;
      setBroadcastStatus("sent");
      setBroadcastMessage(
        `Broadcast delivered to ${formatNumber(created)} inboxes${pushSent ? " and sent as a push notification" : ""}.`
      );
      setBroadcastForm({ title: "", body: "" });
      onRefresh?.();
    } catch (broadcastError) {
      setBroadcastStatus("error");
      setBroadcastMessage(broadcastError.message || "The broadcast could not be sent.");
    }
  };

  if (loading && !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f8f5]">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw size={24} className="animate-spin text-brand" />
          <p className="text-xs font-semibold text-muted">Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f8f5] px-6">
        <div className="w-full max-w-[380px] rounded-2xl border border-[#f5c2c0] bg-white p-6 text-center shadow-lg">
          <AlertCircle className="mx-auto text-[#b42318]" size={28} />
          <h2 className="mt-3 font-heading text-lg font-bold text-ink">Dashboard unavailable</h2>
          <p className="mt-2 text-xs leading-[1.7] text-muted">{error}</p>
          <div className="mt-5 flex justify-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              className="rounded-lg border border-brand bg-brand px-4 py-2 text-xs font-bold text-white"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="rounded-lg border border-line px-4 py-2 text-xs font-bold text-ink"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totals = data?.totals || {};
  const today = data?.today || {};
  const yesterday = data?.yesterday || {};
  const growth = data?.growth || {};
  const thisWeek = data?.thisWeek || {};
  const lastWeek = data?.lastWeek || {};
  const winners = data?.weeklyWinners || [];
  const leaderboard = data?.leaderboard || [];
  const referrers = data?.topReferrers || [];
  const recentUsers = data?.recentUsers || [];
  const recentPayments = data?.recentPayments || [];
  const recentNotifications = data?.recentNotifications || [];
  const questionBank = data?.questionBank || [];
  const latestWinnerWeek = winners[0]
    ? `${formatDay(winners[0].week_start)} – ${formatDay(winners[0].week_end)}`
    : "No awards yet";

  return (
    <div className="min-h-screen bg-[#f4f8f5]">
      <div className="mx-auto flex max-w-[1480px]">
        <Sidebar admin={admin} active={active} onNavigate={navigate} onSignOut={onSignOut} />

        <div className="min-w-0 flex-1">
          <header className="safe-top-bar sticky top-0 z-30 border-b border-[#e1ebe5] bg-white/95 px-4 pb-3 backdrop-blur lg:px-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileNav((current) => !current)}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-line text-ink lg:hidden"
                  aria-label="Open admin menu"
                >
                  {mobileNav ? <X size={18} /> : <Menu size={18} />}
                </button>
                <div>
                  <h1 className="font-heading text-[19px] font-bold tracking-[-0.6px] text-ink">
                    Admin console
                  </h1>
                  <p className="text-[10px] text-[#7b9083]">
                    Welcome back{admin?.fullName ? `, ${admin.fullName.split(" ")[0]}` : ""}.{" "}
                    {lastUpdated ? `Updated ${timeAgo(lastUpdated)}` : "Loading…"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-1.5 rounded-full border border-[#cce8d3] bg-[#eaf6ed] px-2.5 py-1 text-[10px] font-bold text-brand sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Live data
                </span>
                <button
                  type="button"
                  onClick={onRefresh}
                  disabled={loading}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#cbded0] bg-white px-3 text-[11px] font-bold text-[#294b35] transition hover:border-brand hover:text-brand disabled:opacity-50"
                >
                  <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#f2d0d0] bg-white px-3 text-[11px] font-bold text-[#b42318] transition hover:bg-[#fdf1f0]"
                >
                  <LogOut size={14} />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </div>
            </div>

            {mobileNav && (
              <div className="mt-3 grid grid-cols-2 gap-2 lg:hidden">
                {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigate(id)}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-[11px] font-semibold ${
                      active === id
                        ? "border-brand bg-[#eaf6ed] text-brand"
                        : "border-line bg-white text-[#405b49]"
                    }`}
                  >
                    <Icon size={15} />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </header>

          <main className="space-y-6 px-4 py-6 lg:px-7 lg:py-7">
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-[#f5c2c0] bg-[#fdf1f0] px-4 py-3 text-[11px] text-[#b42318]">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <section id="overview" className="safe-scroll">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-brand">
                    Growth overview
                  </p>
                  <h2 className="mt-1 font-heading text-[24px] font-bold tracking-[-0.9px] text-ink">
                    The health of ChallengeHub today.
                  </h2>
                </div>
                <span className="rounded-full border border-[#dbe8df] bg-white px-3 py-1.5 text-[10px] font-semibold text-[#5c7163]">
                  {formatDay(series.days[0])} – {formatDay(series.days[series.days.length - 1])}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-3 max-[1200px]:grid-cols-2 max-[680px]:grid-cols-1">
                <KpiCard
                  icon={Users}
                  label="Total learners"
                  value={formatNumber(totals.learners)}
                  caption={`${formatNumber(totals.activeLearners7d)} active in the last 7 days`}
                />
                <KpiCard
                  icon={UserPlus}
                  label="New this week"
                  value={formatNumber(thisWeek.signups)}
                  caption={`${formatNumber(today.signups)} today · ${formatNumber(lastWeek.signups)} last week`}
                  growth={growth.signupsWeek}
                  growthLabel="vs last week"
                  accent="blue"
                />
                <KpiCard
                  icon={BookOpen}
                  label="Practice sessions"
                  value={formatNumber(totals.practiceSessions)}
                  caption={`${formatNumber(thisWeek.sessions)} this week`}
                  growth={growth.sessionsWeek}
                  growthLabel="vs last week"
                  accent="violet"
                />
                <KpiCard
                  icon={ListChecks}
                  label="Questions answered"
                  value={formatNumber(totals.answers)}
                  caption={`${formatNumber(today.answers)} answered today`}
                  accent="amber"
                />
                <KpiCard
                  icon={Server}
                  label="API requests today"
                  value={formatNumber(today.requests)}
                  caption={`${formatNumber(thisWeek.requests)} this week`}
                  growth={growth.requestsToday}
                  accent="violet"
                />
                <KpiCard
                  icon={Wallet}
                  label="Revenue"
                  value={formatNaira(totals.revenueKobo)}
                  caption={`${formatNaira(thisWeek.revenueKobo)} this week`}
                  growth={growth.revenueWeek}
                  growthLabel="vs last week"
                  accent="pink"
                />
                <KpiCard
                  icon={CreditCard}
                  label="Paid learners"
                  value={formatNumber(totals.paidLearners)}
                  caption={`${formatNumber(totals.referralRewards)} referral rewards earned`}
                  accent="blue"
                />
                <KpiCard
                  icon={Activity}
                  label="Active sessions"
                  value={formatNumber(totals.activeSessions)}
                  caption={`${formatNumber(totals.deviceTokens)} registered devices`}
                  accent="brand"
                />
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2 max-[900px]:grid-cols-2 max-[680px]:grid-cols-1">
                <MiniStat label="Signups today" value={formatNumber(today.signups)} previous={formatNumber(yesterday.signups)} />
                <MiniStat label="Sessions today" value={formatNumber(today.sessions)} previous={formatNumber(yesterday.sessions)} />
                <MiniStat label="Answers today" value={formatNumber(today.answers)} previous={formatNumber(yesterday.answers)} />
                <MiniStat label="Revenue today" value={formatNaira(today.revenueKobo)} previous={formatNaira(yesterday.revenueKobo)} />
                <MiniStat label="Requests today" value={formatNumber(today.requests)} previous={formatNumber(yesterday.requests)} />
              </div>
            </section>

            <SectionCard
              id="growth"
              eyebrow="14-day trend"
              title="Daily growth"
              subtitle="Signups, practice sessions, requests, answers and revenue over the last 14 days."
              action={
                <div className="flex flex-wrap gap-1 rounded-lg border border-[#e1ebe5] bg-[#f7faf8] p-1">
                  {Object.entries(METRICS).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMetric(key)}
                      className={`rounded-md px-2.5 py-1.5 text-[10px] font-bold transition ${
                        metric === key ? "bg-white text-ink shadow-sm" : "text-[#70857a] hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              }
            >
              {chartValues.length ? (
                <>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: selected.color }}
                      />
                      <span className="text-[11px] font-semibold text-[#405b49]">{selected.label}</span>
                    </div>
                    <span className="text-[10px] text-[#7b9083]">
                      Peak: {metric === "revenue" ? formatNaira(Math.max(...chartValues)) : formatNumber(Math.max(...chartValues))}
                    </span>
                  </div>
                  <TrendChart
                    days={series.days}
                    values={chartValues}
                    color={selected.color}
                    formatter={metric === "revenue" ? formatNaira : formatNumber}
                  />

                  <div className="mt-5 overflow-x-auto border-t border-[#eef4f0] pt-4">
                    <table className="w-full min-w-[520px] border-collapse text-left">
                      <thead>
                        <tr className="text-[9px] uppercase tracking-[1px] text-[#8aa092]">
                          <th className="pb-2 font-bold">Day</th>
                          <th className="pb-2 text-right font-bold">Signups</th>
                          <th className="pb-2 text-right font-bold">Sessions</th>
                          <th className="pb-2 text-right font-bold">Answers</th>
                          <th className="pb-2 text-right font-bold">Requests</th>
                          <th className="pb-2 text-right font-bold">Revenue</th>
                        </tr>
                      </thead>
                      <tbody>
                        {series.days
                          .slice(-7)
                          .reverse()
                          .map((day, index) => {
                            const sourceIndex = series.days.length - 1 - index;
                            return (
                              <tr key={day} className="border-b border-[#f0f5f2] last:border-0">
                                <td className="py-2.5 text-[11px] font-semibold text-ink">
                                  {formatDay(day)}
                                </td>
                                <td className="py-2.5 text-right text-[11px] text-[#405b49]">
                                  {formatNumber(series.signups[sourceIndex])}
                                </td>
                                <td className="py-2.5 text-right text-[11px] text-[#405b49]">
                                  {formatNumber(series.sessions[sourceIndex])}
                                </td>
                                <td className="py-2.5 text-right text-[11px] text-[#405b49]">
                                  {formatNumber(series.answers[sourceIndex])}
                                </td>
                                <td className="py-2.5 text-right text-[11px] text-[#405b49]">
                                  {formatNumber(series.requests[sourceIndex])}
                                </td>
                                <td className="py-2.5 text-right text-[11px] font-semibold text-ink">
                                  {formatNaira(series.revenueKobo[sourceIndex])}
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <EmptyRow>No trend data yet. Activity will appear here as learners use the app.</EmptyRow>
              )}
            </SectionCard>

            <div className="grid grid-cols-2 gap-6 max-[1050px]:grid-cols-1">
              <SectionCard
                id="weekly"
                eyebrow="Weekly awards"
                title="Latest winners"
                subtitle={latestWinnerWeek}
                action={
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf6ed] px-2.5 py-1 text-[10px] font-bold text-brand">
                    <Trophy size={12} />
                    {formatNumber(totals.weeklyAwards)} awards
                  </span>
                }
              >
                {winners.length ? (
                  <div className="space-y-2.5">
                    {winners.map((winner, index) => (
                      <div
                        key={`${winner.rank}-${winner.email}`}
                        className="flex items-center gap-3 rounded-xl border border-[#e6efe9] bg-[#fbfdfb] px-3.5 py-3"
                      >
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                            index === 0
                              ? "bg-[#fdf3c8] text-[#8a6100]"
                              : index === 1
                                ? "bg-[#eef1f4] text-[#4b5563]"
                                : "bg-[#f8e9de] text-[#9a4a12]"
                          }`}
                        >
                          {winner.rank}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-bold text-ink">{winner.name}</p>
                          <p className="truncate text-[10px] text-[#7b9083]">{winner.email}</p>
                        </div>
                        <div className="max-w-[46%] text-right">
                          <p className="text-[10px] font-semibold capitalize text-[#405b49]">
                            {String(winner.award_type || "").replaceAll("_", " ")}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-[9px] leading-[1.4] text-[#8aa092]">
                            {winner.award_description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyRow>Weekly awards will appear after the next leaderboard closes.</EmptyRow>
                )}
              </SectionCard>

              <SectionCard
                eyebrow="This week"
                title="Leaderboard"
                subtitle="Top learners ranked by weekly points."
                action={
                  leaderboard[0] ? (
                    <span className="rounded-full bg-[#eef4ff] px-2.5 py-1 text-[10px] font-bold text-[#2563eb]">
                      {formatDay(leaderboard[0].week_start)} – {formatDay(leaderboard[0].week_end)}
                    </span>
                  ) : null
                }
              >
                {leaderboard.length ? (
                  <div className="space-y-1.5">
                    {leaderboard.slice(0, 8).map((row) => (
                      <div key={`${row.rank}-${row.email}`} className="flex items-center gap-3 px-1 py-1.5">
                        <span className="w-5 text-[11px] font-bold text-[#8aa092]">{row.rank}</span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-semibold text-ink">{row.name}</p>
                          <p className="text-[9px] text-[#8aa092]">
                            {formatNumber(row.questions_answered)} questions answered
                          </p>
                        </div>
                        <span className="font-heading text-[13px] font-bold text-brand">
                          {formatNumber(row.points)} pts
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyRow>No leaderboard entries for the current week yet.</EmptyRow>
                )}
              </SectionCard>
            </div>

            <div className="grid grid-cols-2 gap-6 max-[1050px]:grid-cols-1">
              <SectionCard
                eyebrow="Referrals"
                title="Top referrers"
                subtitle={`${formatNumber(totals.referrals)} referral payments · ${formatNumber(totals.referralRewards)} free days awarded`}
                action={
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fdf0f6] px-2.5 py-1 text-[10px] font-bold text-[#be185d]">
                    <Gift size={12} />
                    Growth loop
                  </span>
                }
              >
                {referrers.length ? (
                  <div className="space-y-2">
                    {referrers.map((row) => (
                      <div key={row.email} className="flex items-center gap-3 rounded-lg px-1 py-1.5">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#fdf0f6] text-[#be185d]">
                          <Gift size={15} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-semibold text-ink">{row.name}</p>
                          <p className="truncate text-[9px] text-[#8aa092]">{row.email}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px] font-bold text-ink">{formatNumber(row.referrals)} referrals</p>
                          <p className="text-[9px] text-[#8aa092]">
                            {formatNumber(row.rewards)} rewards · {timeAgo(row.last_reward_at)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyRow>No referral activity yet. Learners can share their code from the app.</EmptyRow>
                )}
              </SectionCard>

              <SectionCard
                eyebrow="Question bank"
                title="Coverage by exam"
                subtitle={`${formatNumber(totals.questions)} questions available in total.`}
                action={<Database size={16} className="text-[#8aa092]" />}
              >
                {questionBank.length ? (
                  <div className="space-y-3">
                    {questionBank.map((row) => {
                      const max = Math.max(...questionBank.map((item) => item.count), 1);
                      const width = Math.max(4, Math.round((row.count / max) * 100));
                      return (
                        <div key={row.exam_type}>
                          <div className="mb-1 flex items-center justify-between text-[10px]">
                            <span className="font-semibold text-[#405b49]">{row.exam_type}</span>
                            <span className="text-[#8aa092]">{formatNumber(row.count)}</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-[#eef4f0]">
                            <div
                              className="h-full rounded-full bg-brand"
                              style={{ width: `${width}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <EmptyRow>No questions have been published yet.</EmptyRow>
                )}
              </SectionCard>
            </div>

            <div className="grid grid-cols-2 gap-6 max-[1050px]:grid-cols-1">
              <SectionCard
                id="learners"
                eyebrow="Newest learners"
                title="Recent signups"
                subtitle="The latest accounts created in the app."
                action={<UserPlus size={16} className="text-[#8aa092]" />}
              >
                {recentUsers.length ? (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[360px] border-collapse text-left">
                      <thead>
                        <tr className="border-b border-[#eaf1ec] text-[9px] uppercase tracking-[1px] text-[#8aa092]">
                          <th className="pb-2 font-bold">Learner</th>
                          <th className="pb-2 font-bold">Email</th>
                          <th className="pb-2 text-right font-bold">Joined</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentUsers.map((user) => (
                          <tr key={user.id} className="border-b border-[#f0f5f2] last:border-0">
                            <td className="py-2.5 pr-2 text-[11px] font-semibold text-ink">
                              {user.fullName || "Unnamed learner"}
                            </td>
                            <td className="max-w-[170px] truncate py-2.5 pr-2 text-[10px] text-[#7b9083]">
                              {user.email}
                            </td>
                            <td className="whitespace-nowrap py-2.5 text-right text-[10px] text-[#8aa092]">
                              {timeAgo(user.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyRow>No learners have signed up yet.</EmptyRow>
                )}
              </SectionCard>

              <SectionCard
                id="revenue"
                eyebrow="Payments"
                title="Recent transactions"
                subtitle={`${formatNaira(totals.revenueKobo)} collected from ${formatNumber(totals.paidLearners)} paid learners.`}
                action={<CreditCard size={16} className="text-[#8aa092]" />}
              >
                {recentPayments.length ? (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-left">
                      <thead>
                        <tr className="border-b border-[#eaf1ec] text-[9px] uppercase tracking-[1px] text-[#8aa092]">
                          <th className="pb-2 font-bold">Learner</th>
                          <th className="pb-2 font-bold">Plan</th>
                          <th className="pb-2 text-right font-bold">Amount</th>
                          <th className="pb-2 text-right font-bold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentPayments.map((payment, index) => (
                          <tr key={`${payment.email}-${index}`} className="border-b border-[#f0f5f2] last:border-0">
                            <td className="max-w-[150px] truncate py-2.5 pr-2 text-[11px] font-semibold text-ink">
                              {payment.name}
                            </td>
                            <td className="py-2.5 pr-2 text-[10px] capitalize text-[#7b9083]">
                              {String(payment.product_type || "").replaceAll("_", " ")}
                            </td>
                            <td className="whitespace-nowrap py-2.5 text-right text-[11px] font-bold text-ink">
                              {formatNaira(payment.amount)}
                            </td>
                            <td className="py-2.5 text-right">
                              <StatusPill status={payment.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyRow>No payments have been recorded yet.</EmptyRow>
                )}
              </SectionCard>
            </div>

            <SectionCard
              eyebrow="Announcements"
              title="Recent broadcasts"
              subtitle="The latest messages sent to learner inboxes."
              action={<Bell size={16} className="text-[#8aa092]" />}
            >
              {recentNotifications.length ? (
                <div className="grid grid-cols-2 gap-3 max-[850px]:grid-cols-1">
                  {recentNotifications.map((notification, index) => (
                    <div
                      key={`${notification.title}-${index}`}
                      className="rounded-xl border border-[#e6efe9] bg-[#fbfdfb] px-4 py-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[11px] font-bold text-ink">{notification.title}</p>
                        <span className="shrink-0 rounded-full bg-[#eaf6ed] px-2 py-0.5 text-[9px] font-bold text-brand">
                          {formatNumber(notification.recipients)} recipients
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[10px] leading-[1.6] text-[#7b9083]">{notification.body}</p>
                      <p className="mt-1.5 text-[9px] text-[#9aab9f]">
                        {String(notification.type || "general").replaceAll("_", " ")} · {timeAgo(notification.created_at)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyRow>No broadcasts have been sent yet.</EmptyRow>
              )}
            </SectionCard>

            <SectionCard
              id="broadcast"
              eyebrow="Broadcast"
              title="Send a message to every learner"
              subtitle="Creates an in-app inbox notification and, when available, a push notification."
              action={<MessageSquare size={16} className="text-[#8aa092]" />}
            >
              <form onSubmit={broadcast} className="grid grid-cols-[.9fr_1.1fr] gap-5 max-[850px]:grid-cols-1">
                <div>
                  <label htmlFor="broadcast-title" className="mb-2 block text-[11px] font-semibold text-[#294b35]">
                    Title
                  </label>
                  <input
                    id="broadcast-title"
                    value={broadcastForm.title}
                    onChange={(event) =>
                      setBroadcastForm((current) => ({ ...current, title: event.target.value }))
                    }
                    required
                    maxLength={150}
                    placeholder="e.g. New questions are live"
                    className="w-full rounded-lg border border-[#cbded0] bg-white px-[14px] py-[12px] text-[13px] text-ink outline-none placeholder:text-[#9aab9f] focus:border-brand"
                  />
                  <label htmlFor="broadcast-body" className="mb-2 mt-4 block text-[11px] font-semibold text-[#294b35]">
                    Message
                  </label>
                  <textarea
                    id="broadcast-body"
                    value={broadcastForm.body}
                    onChange={(event) =>
                      setBroadcastForm((current) => ({ ...current, body: event.target.value }))
                    }
                    required
                    maxLength={5000}
                    rows={4}
                    placeholder="Write a short, useful message for learners."
                    className="w-full resize-y rounded-lg border border-[#cbded0] bg-white px-[14px] py-[12px] text-[13px] text-ink outline-none placeholder:text-[#9aab9f] focus:border-brand"
                  />
                  <p className="mt-1 text-right text-[9px] text-[#9aab9f]">
                    {broadcastForm.body.length}/5000
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#d9ebe0] bg-[#f8fcf9] p-4">
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-bold text-ink">
                      <ShieldCheck size={14} className="text-brand" />
                      Ready to reach {formatNumber(totals.learners)} learners
                    </p>
                    <ul className="mt-3 space-y-2 text-[10px] leading-[1.6] text-[#5c7163]">
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-brand" />
                        Saved to every learner&apos;s in-app inbox.
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-brand" />
                        Sent as a push notification to registered devices.
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-brand" />
                        Use this for releases, reminders and important updates.
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4">
                    <button
                      type="submit"
                      disabled={broadcastStatus === "sending"}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-brand bg-brand px-4 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_25px_#16844725] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                    >
                      <Send size={15} />
                      {broadcastStatus === "sending" ? "Sending..." : "Send broadcast"}
                    </button>
                    {broadcastStatus === "sent" && (
                      <p className="mt-2 flex items-start gap-1.5 text-[10px] font-semibold text-brand">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0" />
                        {broadcastMessage}
                      </p>
                    )}
                    {broadcastStatus === "error" && (
                      <p className="mt-2 flex items-start gap-1.5 text-[10px] font-semibold text-[#b42318]">
                        <AlertCircle size={13} className="mt-0.5 shrink-0" />
                        {broadcastMessage}
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </SectionCard>

            <footer className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e1ebe5] bg-white px-4 py-3 text-[10px] text-[#8aa092]">
              <span className="inline-flex items-center gap-1.5">
                <BarChart3 size={13} />
                ChallengeHub admin console · {data?.generatedAt ? formatDateTime(data.generatedAt) : "—"}
              </span>
              <span>Private dashboard. Do not share this link.</span>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [token, setToken] = useState(() => {
    try {
      return window.localStorage.getItem(TOKEN_KEY) || "";
    } catch {
      return "";
    }
  });
  const [admin, setAdmin] = useState(readStoredAdmin);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const signOut = useCallback(() => {
    try {
      window.localStorage.removeItem(TOKEN_KEY);
      window.localStorage.removeItem(ADMIN_KEY);
    } catch {
      // Ignore storage failures; the session still ends in this tab.
    }
    setToken("");
    setAdmin(null);
    setData(null);
    setError("");
    setLastUpdated(null);
  }, []);

  const callApi = useCallback(
    async (path, options = {}) => {
      const response = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
          ...options.headers,
        },
      });

      const payload = await response.json().catch(() => ({}));

      if (response.status === 401) {
        signOut();
        throw new Error("Your admin session expired. Please sign in again.");
      }

      if (!response.ok || payload.success === false) {
        throw new Error(payload.message || "The request could not be completed.");
      }

      return payload;
    },
    [token, signOut]
  );

  const loadOverview = useCallback(
    async ({ silent = false } = {}) => {
      if (!token) return;

      if (!silent) setLoading(true);

      try {
        const payload = await callApi("/overview");
        setData(payload.data);
        setLastUpdated(new Date().toISOString());
        setError("");
      } catch (loadError) {
        setError(loadError.message || "Could not load the dashboard.");
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [callApi, token]
  );

  useEffect(() => {
    if (!token) return undefined;

    loadOverview();

    const interval = window.setInterval(() => loadOverview({ silent: true }), 60 * 1000);

    return () => window.clearInterval(interval);
  }, [token, loadOverview]);

  const handleLogin = (result) => {
    try {
      window.localStorage.setItem(TOKEN_KEY, result.token);
      window.localStorage.setItem(ADMIN_KEY, JSON.stringify(result.admin));
    } catch {
      // The session still works in this tab if storage is unavailable.
    }

    setAdmin(result.admin);
    setToken(result.token);
    setError("");
  };

  useEffect(() => {
    if (token && !admin) {
      const stored = readStoredAdmin();
      if (stored) setAdmin(stored);
    }
  }, [token, admin]);

  if (!token) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <Dashboard
      admin={admin}
      data={data}
      loading={loading}
      error={error}
      lastUpdated={lastUpdated}
      onRefresh={() => loadOverview()}
      onSignOut={signOut}
    />
  );
}
