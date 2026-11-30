import { Apple, Play } from "lucide-react";
import { GOOGLE_PLAY_URL, TESTFLIGHT_URL } from "../config.js";

const storeClass =
  "flex min-w-[155px] items-center gap-2.5 rounded-[9px] border border-[#c8ddce] bg-white px-[14px] py-[10px] text-ink transition hover:border-brand max-[680px]:w-full";

export default function DownloadButtons() {
  return (
    <div className="flex flex-wrap gap-3 max-[680px]:w-full max-[680px]:flex-col">
      <a
        className={storeClass}
        href={GOOGLE_PLAY_URL || "/"}
        onClick={!GOOGLE_PLAY_URL ? (event) => event.preventDefault() : undefined}
        aria-label="Download ChallengeHub on Google Play"
      >
        <Play size={19} fill="currentColor" className="text-brand" />
        <span className="flex flex-col gap-0.5">
          <small className="text-[8px] tracking-[1px] text-[#63786a]">GET IT ON</small>
          <strong className="text-[13px]">Google Play</strong>
        </span>
      </a>
      <a
        className={storeClass}
        href={TESTFLIGHT_URL || "/"}
        onClick={!TESTFLIGHT_URL ? (event) => event.preventDefault() : undefined}
        aria-label="Join the ChallengeHub TestFlight on iOS"
      >
        <Apple size={21} className="text-brand" />
        <span className="flex flex-col gap-0.5">
          <small className="text-[8px] tracking-[1px] text-[#63786a]">GET IT ON</small>
          <strong className="text-[13px]">TestFlight</strong>
        </span>
      </a>
    </div>
  );
}
