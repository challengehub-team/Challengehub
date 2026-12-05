import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Apple,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Database,
  Download,
  ExternalLink,
  Monitor,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";

import { APK_DOWNLOAD_URL, IOS_PWA_URL } from "../config.js";
import { Container, Eyebrow } from "../components/ui.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

const androidSteps = [
  "Tap the Android download button and wait for ChallengeHub.apk to finish downloading.",
  "Open your Downloads or Files app and tap challengehub.apk.",
  "If Android asks, allow your browser or Files app to install unknown apps.",
  "If Play Protect says the app may be harmful, tap More details, then Install anyway.",
  "Tap Install, then Open. Your existing account and progress stay signed in.",
];

const iphoneSteps = [
  "Open challengehub.com.ng/app/ in Safari on your iPhone or iPad.",
  "Tap the Share button at the bottom of Safari.",
  "Scroll the share sheet and tap Add to Home Screen.",
  "Tap Add. ChallengeHub now opens full-screen from your Home Screen like an app.",
];

const windowsSteps = [
  "Open challengehub.com.ng/app/ in Microsoft Edge or Google Chrome on your laptop.",
  "Click the install icon in the address bar — the small screen with a down arrow.",
  "Or open the browser menu (⋯) and choose Apps → Install this site as an app.",
  "Click Install. ChallengeHub opens in its own window and appears in the Start menu.",
];

const troubleshooting = [
  {
    icon: ShieldCheck,
    title: "Android says installation is blocked",
    body: "Open Settings → Apps → Special app access → Install unknown apps, then allow the app you downloaded with (Chrome, Files, or your browser). Go back and tap the APK again.",
  },
  {
    icon: ShieldAlert,
    title: "“Unsafe app blocked” or harmful app warning",
    body: "This is Google Play Protect warning about a direct APK that was not installed from the Play Store. Tap More details, then Install anyway — but only if the file came from challengehub.com.ng. Never install an APK someone sent you on WhatsApp.",
  },
  {
    icon: Smartphone,
    title: "Older Android versions",
    body: "ChallengeHub supports Android 8 and newer. On older versions, enable Settings → Security → Unknown sources before installing. If the phone is older than Android 8, use the website instead.",
  },
  {
    icon: AlertTriangle,
    title: "“App not installed” error",
    body: "Uninstall the old ChallengeHub version first, free some storage, then install the new APK. Your account is online, so your progress returns when you sign in again.",
  },
  {
    icon: Apple,
    title: "Add to Home Screen is missing on iPhone",
    body: "The option only appears in Safari. If you opened the link in Chrome, Instagram or WhatsApp, tap the browser menu and choose Open in Safari first. Then tap Share → Add to Home Screen.",
  },
  {
    icon: Monitor,
    title: "Windows install option is missing",
    body: "Use Microsoft Edge or Google Chrome. In Edge, open the ⋯ menu → Apps → Install this site as an app. If your school or office blocks installs, the site still works normally in the browser.",
  },
  {
    icon: WifiOff,
    title: "Practice when there is no internet",
    body: "Open a subject once while online so its questions are cached on your device. ChallengeHub stores cached questions in IndexedDB and keeps quiz attempts queued until your connection returns.",
  },
];

const gallery = [
  {
    src: "/install/android-unknown-sources.png",
    label: "Android: allow unknown apps",
    note: "Tap Allow so Chrome or Files can install the APK.",
  },
  {
    src: "/install/android-play-protect.png",
    label: "Android: Play Protect warning",
    note: "Tap More details, then Install anyway for the official APK.",
  },
  {
    src: "/install/ios-add-to-home.png",
    label: "iPhone: Share sheet",
    note: "Tap Add to Home Screen in Safari's share sheet.",
  },
  {
    src: "/install/ios-confirm-add.png",
    label: "iPhone: confirm install",
    note: "Tap Add. The ChallengeHub icon appears on your Home Screen.",
  },
  {
    src: "/install/ios-home-screen.png",
    label: "iPhone: installed app",
    note: "Open it like any app — no App Store required.",
  },
  {
    src: "/install/windows-install.png",
    label: "Windows: Edge install",
    note: "Click the install icon in the address bar, then Install.",
    wide: true,
  },
];

function StepList({ steps, tone }) {
  return (
    <ol className="mt-6 space-y-3">
      {steps.map((step, index) => (
        <li key={step} className="flex gap-3 text-sm leading-[1.7] text-[#3e5b47]">
          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-black ${tone}`}>
            {index + 1}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}

function GuideCard({ icon: Icon, label, title, steps, action, actionLabel, tone, id }) {
  return (
    <article id={id} className="rounded-[20px] border border-[#dcebe1] bg-white p-6 shadow-[0_14px_34px_#184b2810]">
      <div className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}>
        <Icon size={24} />
      </div>
      <p className="mt-4 text-[10px] font-bold uppercase tracking-[2px] text-brand">{label}</p>
      <h2 className="mt-1 font-heading text-2xl font-bold text-ink">{title}</h2>
      <StepList steps={steps} tone={tone} />
      {action && (
        <a
          href={action}
          {...(label === "Android APK" ? { download: "ChallengeHub.apk" } : {})}
          className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-bold text-white transition hover:bg-[#0f6f3b]"
        >
          {actionLabel} <ExternalLink size={15} />
        </a>
      )}
    </article>
  );
}

export default function Install() {
  usePageMeta({
    title: "Install ChallengeHub — Android, iPhone, iPad, Windows & Mac",
    description:
      "Install ChallengeHub on Android, iPhone, iPad, Windows or Mac. Follow simple step-by-step guides for APK, PWA and desktop installation.",
    path: "/install",
  });

  const [open, setOpen] = useState(null);

  return (
    <main className="pb-20">
      <section className="border-b border-[#e4eee6] bg-[#f6faf7] py-[72px] max-[680px]:py-[52px]">
        <Container>
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-brand transition hover:text-[#0f6f3b]">
            <ArrowLeft size={15} /> Back to ChallengeHub
          </Link>
          <Eyebrow className="mt-8">INSTALL CHALLENGEHUB</Eyebrow>
          <h1 className="mt-3 max-w-[820px] font-heading text-[clamp(34px,5vw,54px)] font-bold leading-[1.08] tracking-[-2px] text-ink">
            Get the app on <span className="text-brand">Android, iPhone and Windows.</span>
          </h1>
          <p className="mt-4 max-w-[680px] text-sm leading-[1.8] text-muted">
            Android uses the direct APK. iPhone, iPad and Windows install the same ChallengeHub
            web app — no App Store, Play Store, TestFlight or Apple developer account needed.
          </p>
        </Container>
      </section>

      <Container className="py-[70px] max-[680px]:py-[50px]">
        <div className="grid grid-cols-3 gap-6 max-[1050px]:grid-cols-1">
          <GuideCard
            id="android"
            icon={Download}
            label="Android APK"
            title="Install on Android"
            steps={androidSteps}
            action={APK_DOWNLOAD_URL}
            actionLabel="Download Android APK"
            tone="bg-[#eaf6ed] text-brand"
          />
          <GuideCard
            id="iphone"
            icon={Apple}
            label="iPhone / iPad web app"
            title="Install on iPhone"
            steps={iphoneSteps}
            action={IOS_PWA_URL}
            actionLabel="Open iPhone web app"
            tone="bg-[#f1f4ff] text-[#3b5bdb]"
          />
          <GuideCard
            id="windows"
            icon={Monitor}
            label="Windows web app"
            title="Install on Windows"
            steps={windowsSteps}
            action={IOS_PWA_URL}
            actionLabel="Open web app for Windows"
            tone="bg-[#ecf5fd] text-[#0f6cbd]"
          />
        </div>

        <div className="mt-10 rounded-[18px] border border-[#cfe6d7] bg-[#f1f9f3] p-5">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand">
              <Database size={19} />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Offline questions are cached automatically</p>
              <p className="mt-1 text-xs leading-[1.7] text-muted">
                When you open a subject online, the app stores its questions in IndexedDB.
                The questions stay readable without internet, and completed quiz attempts sync
                back to ChallengeHub when you reconnect. This works on Android, iPhone, iPad and
                Windows because they all use the same app bundle.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Eyebrow>WHAT YOU WILL SEE</Eyebrow>
          <h2 className="mt-2 font-heading text-[clamp(26px,3vw,36px)] font-bold tracking-[-1px] text-ink">
            Install screens, step by step
          </h2>
          <p className="mt-2 max-w-[640px] text-sm leading-[1.7] text-muted">
            These match the screens Android, iPhone and Windows show during installation.
            Tap any card to open the full guide for that device.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-4 max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            {gallery.map((shot) => (
              <figure
                key={shot.src}
                className={`overflow-hidden rounded-[18px] border border-[#dcebe1] bg-white p-3 shadow-[0_12px_30px_#184b280d] ${
                  shot.wide ? "col-span-3 max-[980px]:col-span-2 max-[640px]:col-span-1" : ""
                }`}
              >
                <div className="overflow-hidden rounded-[12px] border border-[#e9f2ec] bg-[#f4faf6]">
                  <img
                    src={shot.src}
                    alt={shot.label}
                    loading="lazy"
                    className={`w-full object-cover object-top ${
                      shot.wide ? "aspect-[3/2]" : "aspect-[390/844]"
                    }`}
                  />
                </div>
                <figcaption className="px-1.5 pb-1 pt-3">
                  <p className="font-heading text-[13px] font-bold text-ink">{shot.label}</p>
                  <p className="mt-0.5 text-[11px] leading-[1.55] text-muted">{shot.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Eyebrow>INSTALLATION HELP</Eyebrow>
          <h2 className="mt-2 font-heading text-[clamp(26px,3vw,36px)] font-bold tracking-[-1px] text-ink">
            If the install does not work
          </h2>
          <p className="mt-2 max-w-[640px] text-sm leading-[1.7] text-muted">
            These are the common Android, iPhone and Windows messages students see, and what to do next.
          </p>

          <div className="mt-6 space-y-3">
            {troubleshooting.map(({ icon: Icon, title, body }, index) => {
              const expanded = open === index;

              return (
                <div key={title} className="overflow-hidden rounded-[14px] border border-[#dcebe1] bg-white">
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? null : index)}
                    aria-expanded={expanded}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-[#f7fbf8]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#eaf6ed] text-brand">
                      <Icon size={18} />
                    </span>
                    <span className="flex-1 text-sm font-bold text-ink">{title}</span>
                    <ChevronDown size={18} className={`shrink-0 text-muted transition ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  {expanded && (
                    <p className="border-t border-[#edf5ef] px-5 pb-5 pt-3 text-sm leading-[1.75] text-[#496453]">
                      {body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[16px] border border-[#b9dfc3] bg-white px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 shrink-0 text-brand" size={20} />
            <p className="text-sm leading-[1.7] text-[#3e5b47]">
              Still stuck? Send us the exact message you see on the Feedback page and we will help you install it.
            </p>
          </div>
          <Link to="/contact" className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[10px] bg-brand px-5 text-xs font-bold text-white transition hover:bg-[#0f6f3b]">
            Contact support <ExternalLink size={14} />
          </Link>
        </div>
      </Container>
    </main>
  );
}
