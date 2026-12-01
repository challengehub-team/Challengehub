import { Download, Play } from "lucide-react";
import { APK_DOWNLOAD_URL, GOOGLE_PLAY_URL } from "../config.js";

const storeClass =
  "flex min-w-[155px] items-center gap-2.5 rounded-[9px] border border-[#c8ddce] bg-white px-[14px] py-[10px] text-ink transition hover:border-brand max-[680px]:w-full";

export default function DownloadButtons() {
  return (
    <div className="flex flex-wrap gap-3 max-[680px]:w-full max-[680px]:flex-col">
      {GOOGLE_PLAY_URL ? (
        <a
          className={storeClass}
          href={GOOGLE_PLAY_URL}
          aria-label="Download ChallengeHub on Google Play"
        >
          <Play size={19} fill="currentColor" className="text-brand" />
          <span className="flex flex-col gap-0.5">
            <small className="text-[8px] tracking-[1px] text-[#63786a]">GET IT ON</small>
            <strong className="text-[13px]">Google Play</strong>
          </span>
        </a>
      ) : null}

      {APK_DOWNLOAD_URL ? (
        <a
          className={storeClass}
          href={APK_DOWNLOAD_URL}
          download
          aria-label="Download the ChallengeHub Android APK"
        >
          <Download size={19} className="text-brand" />
          <span className="flex flex-col gap-0.5">
            <small className="text-[8px] tracking-[1px] text-[#63786a]">ANDROID</small>
            <strong className="text-[13px]">Download APK</strong>
          </span>
        </a>
      ) : null}
    </div>
  );
}
