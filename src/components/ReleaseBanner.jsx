import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, X } from "lucide-react";

const dismissKey = (version) => `challengehub_release_${version}`;

export default function ReleaseBanner() {
  const [release, setRelease] = useState(null);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch("/version.json", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (cancelled || !data?.version) return;

        try {
          if (window.localStorage.getItem(dismissKey(data.version)) === "dismissed") {
            return;
          }
        } catch {
          // Private mode: show the announcement without persisting it.
        }

        setRelease(data);
        setHidden(false);
      })
      .catch(() => {
        // A missing release file must never affect the page.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (hidden || !release) {
    return null;
  }

  const dismiss = () => {
    try {
      window.localStorage.setItem(dismissKey(release.version), "dismissed");
    } catch {
      // Ignore storage failures.
    }

    setHidden(true);
  };

  return (
    <div className="border-b border-[#c9e9d3] bg-[#eaf9ee] text-[#123c24]">
      <div className="mx-auto flex w-[min(1180px,calc(100%-48px))] items-center gap-3 py-2.5 max-[680px]:w-[calc(100%-36px)] max-[680px]:items-start">
        <span className="mt-0.5 hidden h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm sm:grid">
          <Sparkles size={14} />
        </span>

        <p className="min-w-0 flex-1 text-[12px] leading-5 sm:text-[13px]">
          <strong className="font-bold">
            The new ChallengeHub is here.
          </strong>{" "}
          <span className="text-[#3f6b50]">
            Version {release.version} ·{" "}
            {release.notes?.[0] || "Faster, safer and smoother than ever."}
          </span>
        </p>

        <Link
          to="/install"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#0d7232] sm:text-[12px]"
        >
          Get the update
          <ArrowRight size={13} />
        </Link>

        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss update announcement"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#4f765e] transition hover:bg-white/70"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
