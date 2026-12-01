import { GOOGLE_PLAY_URL } from "../config.js";

const storeClass =
  "flex items-center rounded-[9px] border border-[#c8ddce] bg-white px-[10px] py-[7px] transition hover:border-brand max-[680px]:w-full";

export default function DownloadButtons() {
  return (
    <div className="flex flex-wrap gap-3 max-[680px]:w-full max-[680px]:flex-col">
      <a
        className={storeClass}
        href={GOOGLE_PLAY_URL || "/"}
        onClick={!GOOGLE_PLAY_URL ? (event) => event.preventDefault() : undefined}
        aria-label="Get ChallengeHub on Google Play"
      >
        <img
          src="/google-play-badge.png"
          alt="Get it on Google Play"
          className="h-[42px] w-auto"
        />
      </a>
    </div>
  );
}
