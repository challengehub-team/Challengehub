import { Download } from "lucide-react";

import { APK_DOWNLOAD_URL } from "../config.js";

export default function DownloadButtons() {
  if (!APK_DOWNLOAD_URL) {
    return null;
  }

  return (
    <div className="flex w-[280px] flex-col items-start gap-2 max-[680px]:w-full">
      <a
        className="group flex min-h-[58px] w-full items-center justify-center gap-3 rounded-[10px] bg-brand px-5 py-2.5 text-white transition hover:bg-[#0f6f3b] hover:shadow-[0_12px_28px_#16844733] max-[680px]:w-full"
        href={APK_DOWNLOAD_URL}
        download="ChallengeHub.apk"
        aria-label="Download the ChallengeHub Android APK"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15">
          <Download size={21} />
        </span>
        <span className="text-left">
          <span className="block text-[10px] font-semibold uppercase tracking-[1.4px] text-white/75">
            Android APK
          </span>
          <span className="block font-heading text-[15px] font-bold">
            Download ChallengeHub
          </span>
        </span>
      </a>

      <p className="text-[11px] leading-[1.6] text-muted">
        Install directly for now. Google Play coming after verification.
      </p>
    </div>
  );
}
