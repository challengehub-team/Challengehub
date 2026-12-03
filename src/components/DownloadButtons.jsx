import { Apple, Download, ExternalLink } from "lucide-react";

import { APK_DOWNLOAD_URL, IOS_PWA_URL } from "../config.js";

export default function DownloadButtons() {
  if (!APK_DOWNLOAD_URL && !IOS_PWA_URL) {
    return null;
  }

  return (
    <div className="w-full max-w-[430px]">
      <div className="grid gap-2.5 sm:grid-cols-2">
        {APK_DOWNLOAD_URL && (
          <a
            className="group flex min-h-[66px] w-full items-center gap-3 rounded-[12px] bg-brand px-4 py-3 text-white transition hover:bg-[#0f6f3b] hover:shadow-[0_12px_28px_#16844733]"
            href={APK_DOWNLOAD_URL}
            download="ChallengeHub.apk"
            aria-label="Download the ChallengeHub Android APK"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15">
              <Download size={20} />
            </span>
            <span className="text-left">
              <span className="block text-[9px] font-semibold uppercase tracking-[1.4px] text-white/75">
                Android APK
              </span>
              <span className="block font-heading text-[14px] font-bold leading-tight">
                Download for Android
              </span>
            </span>
          </a>
        )}

        {IOS_PWA_URL && (
          <a
            className="group flex min-h-[66px] w-full items-center gap-3 rounded-[12px] border border-[#168447]/30 bg-white px-4 py-3 text-ink transition hover:border-brand hover:shadow-[0_12px_28px_#16844720]"
            href={IOS_PWA_URL}
            aria-label="Open ChallengeHub for iPhone and iPad"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#eaf6ed] text-brand">
              <Apple size={20} />
            </span>
            <span className="text-left">
              <span className="block text-[9px] font-semibold uppercase tracking-[1.4px] text-muted">
                iPhone / iPad
              </span>
              <span className="flex items-center gap-1.5 font-heading text-[14px] font-bold leading-tight text-ink">
                Install web app <ExternalLink size={12} />
              </span>
            </span>
          </a>
        )}
      </div>

      <p className="mt-2 text-[11px] leading-[1.6] text-muted">
        Android installs the APK directly. On iPhone or iPad, open the link in
        Safari and tap <strong className="font-semibold text-ink">Share → Add to Home Screen</strong>. No App Store needed.
      </p>
    </div>
  );
}
