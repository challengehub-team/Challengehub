import { useEffect, useRef } from "react";

export default function VideoBanner({ src, poster, title, className = "" }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (preference?.matches) videoElement.pause();
    const onPreferenceChange = (event) => {
      if (event.matches) videoElement.pause();
      else videoElement.play().catch(() => {});
    };
    preference?.addEventListener?.("change", onPreferenceChange);
    return () => preference?.removeEventListener?.("change", onPreferenceChange);
  }, []);

  return (
    <section
      className={`relative w-full overflow-hidden border-y border-[#cce5d2] bg-[#eaf5ed] ${className || "h-[clamp(250px,38vw,520px)] max-[680px]:h-[260px]"}`}
      aria-label={title}
    >
      <video ref={videoRef} autoPlay muted loop playsInline preload="metadata" poster={poster} className="block h-full w-full object-cover object-center">
        <source src={src} type="video/mp4" />
        Your browser does not support HTML video.
      </video>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-b from-transparent to-[#08231294]" />
      {title && (
        <h2 className="absolute bottom-[clamp(22px,4vw,42px)] left-[max(24px,calc((100%-1140px)/2))] right-6 z-10 m-0 font-heading text-[clamp(21px,3.2vw,36px)] font-bold leading-[1.15] text-white [text-shadow:0_2px_18px_#0008]">
          {title}
        </h2>
      )}
    </section>
  );
}
