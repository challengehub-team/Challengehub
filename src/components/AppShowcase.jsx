import { ArrowRight, Database, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";

import { APK_DOWNLOAD_URL, IOS_PWA_URL } from "../config.js";
import { Container, Eyebrow, SectionHeading } from "./ui.jsx";

const screens = [
  { src: "/screenshots/welcome.png", label: "Welcome", note: "Start learning in seconds" },
  { src: "/screenshots/login.png", label: "Sign in", note: "One active device per account" },
  { src: "/screenshots/signup.png", label: "Create account", note: "Referral codes supported" },
  { src: "/screenshots/forgot-password.png", label: "Reset password", note: "OTP sent to your email" },
];

export default function AppShowcase() {
  return (
    <section className="border-y border-[#e4eee6] bg-[#f6faf7] py-[95px] max-[680px]:py-[68px]">
      <Container>
        <SectionHeading
          eyebrow="THE APP IN YOUR POCKET"
          title={<>Practice anywhere, <span className="text-brand">even offline.</span></>}
        >
          The same ChallengeHub experience on Android, iPhone, iPad and Windows. Questions you open
          online are cached on your device with IndexedDB, so you can keep practising without data.
        </SectionHeading>

        <div className="mt-10 grid grid-cols-2 gap-4 max-[680px]:grid-cols-1">
          {screens.map((screen) => (
            <figure
              key={screen.label}
              className="group overflow-hidden rounded-[22px] border border-[#dcebe1] bg-white p-3 shadow-[0_14px_34px_#184b2812]"
            >
              <div className="relative overflow-hidden rounded-[16px] border border-[#e9f2ec] bg-[#f4faf6]">
                <div className="absolute left-1/2 top-2 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/10" />
                <img
                  src={screen.src}
                  alt={`ChallengeHub ${screen.label} screen`}
                  loading="lazy"
                  className="aspect-[390/844] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex items-start justify-between gap-3 px-2 pb-1 pt-3">
                <div>
                  <p className="font-heading text-sm font-bold text-ink">{screen.label}</p>
                  <p className="mt-0.5 text-[11px] text-muted">{screen.note}</p>
                </div>
                <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eaf6ed] text-brand">
                  <Smartphone size={15} />
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-[16px] border border-[#cfe6d7] bg-white px-5 py-4 text-center shadow-[0_10px_28px_#184b280d] sm:flex-row sm:text-left">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf6ed] text-brand">
              <Database size={19} />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Built for low-data practice</p>
              <p className="mt-0.5 text-xs leading-[1.6] text-muted">
                Cached questions stay available offline in the app&apos;s IndexedDB storage.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {APK_DOWNLOAD_URL && (
              <a
                href={APK_DOWNLOAD_URL}
                download="ChallengeHub.apk"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] bg-brand px-4 text-xs font-bold text-white transition hover:bg-[#0f6f3b]"
              >
                Android APK <ArrowRight size={14} />
              </a>
            )}
            {IOS_PWA_URL && (
              <>
                <Link
                  to="/install"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#b9dfc3] bg-white px-4 text-xs font-bold text-brand transition hover:bg-[#f1f9f3]"
                >
                  iPhone install guide <ArrowRight size={14} />
                </Link>
                <Link
                  to="/install#windows"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#b9dfc3] bg-white px-4 text-xs font-bold text-brand transition hover:bg-[#f1f9f3]"
                >
                  Windows install <ArrowRight size={14} />
                </Link>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
