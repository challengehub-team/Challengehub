import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Headset,
  LifeBuoy,
  LogIn,
  Mail,
  MessageCircle,
  Rocket,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  CONTACT_API_URL,
  CONTACT_EMAIL,
  WHATSAPP_CHANNEL_URL,
  WHATSAPP_COMMUNITY_URL,
} from "../config.js";
import LogoImage from "../components/LogoImage.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import { Button, Container, Eyebrow, SectionHeading } from "../components/ui.jsx";

const SUPPORT_EMAIL = CONTACT_EMAIL || "challengehubcompany@gmail.com";
const MAIN_SITE = "https://challengehub.com.ng";

const helpTopics = [
  {
    icon: Rocket,
    title: "Getting started",
    text: "Create your account, choose your exam and start your first practice session.",
  },
  {
    icon: LogIn,
    title: "Login & account",
    text: "Reset your password, fix sign-in issues and understand one-device security.",
  },
  {
    icon: Smartphone,
    title: "Install the app",
    text: "Add ChallengeHub to Android, iPhone, iPad, Windows or Mac in a few steps.",
  },
  {
    icon: Bell,
    title: "Notifications",
    text: "Turn on reminders, performance alerts and update notices on your device.",
  },
  {
    icon: Trophy,
    title: "Points & winners",
    text: "Learn how points, streaks, the weekly leaderboard and awards work.",
  },
  {
    icon: CreditCard,
    title: "Payments & access",
    text: "Understand plans, payment confirmation and what to do if access is delayed.",
  },
];

const faqs = [
  {
    question: "How do I reset my password?",
    answer:
      "Open the app and tap “Forgot password” on the login screen. Enter the email address on your account and we will send a 6-digit code. Enter the code, then choose a new password. If the email does not arrive, check your spam folder or contact us.",
  },
  {
    question: "Why was I signed out on my other device?",
    answer:
      "ChallengeHub allows one active device per account to protect your progress and payments. If you sign in on a new phone, the older device is signed out. To move back, log out on the current device or reset your password to sign out everywhere.",
  },
  {
    question: "How do I install ChallengeHub on iPhone or iPad?",
    answer:
      "Open challengehub.com.ng/app in Safari, tap the Share button, then choose “Add to Home Screen”. The app will appear on your home screen like a normal app. Our step-by-step guide with screenshots is on the install page.",
  },
  {
    question: "How do I install ChallengeHub on Windows or Mac?",
    answer:
      "Open challengehub.com.ng/app in Chrome or Edge. Click the install icon in the address bar (or the browser menu) and choose “Install ChallengeHub”. You can also download the Android APK from the website.",
  },
  {
    question: "Why am I not receiving notifications?",
    answer:
      "Check that notifications are allowed for ChallengeHub in your phone or browser settings, and that you are signed in. Update to the latest version (1.612 or newer) and open the app once after installing. In-app notifications always appear in your inbox even when push is off.",
  },
  {
    question: "How do points, streaks and weekly winners work?",
    answer:
      "You earn points and XP when you practise and answer questions correctly. Daily practice builds your streak. The weekly leaderboard ranks learners by points, and the top three learners receive weekly awards. Keep practising to climb higher.",
  },
  {
    question: "How do referral rewards work?",
    answer:
      "Share your referral code with a friend. When they create an account and make their first payment, you earn one free day of access. Rewards are added to your current plan automatically, or start a new one-day pass if you do not have an active plan.",
  },
  {
    question: "I paid but my access has not updated. What should I do?",
    answer:
      "Wait a moment and reopen the app, then check your profile for your active plan. If the payment was successful but access is still missing, send us the payment reference, the email on your account and the amount paid. We will check it for you.",
  },
];

const gallery = [
  {
    src: "/support/learners-1-v2.jpg",
    alt: "African students learning together in a classroom",
    title: "Learning that fits real life",
    text: "Practise in short sessions between classes, at home or on the go.",
  },
  {
    src: "/support/learners-2-v2.jpg",
    alt: "Young African learner writing notes in class",
    title: "Confidence through practice",
    text: "Every question answered is another step towards exam-day confidence.",
  },
  {
    src: "/support/learners-3-v2.jpg",
    alt: "African students studying together outdoors",
    title: "Progress worth celebrating",
    text: "Streaks, points and weekly awards keep the momentum going.",
  },
];

function SupportHeader() {
  return (
    <header className="safe-top sticky top-0 z-30 border-b border-[#e2eee5] bg-white/95 backdrop-blur-[18px]">
      <Container className="flex h-[74px] items-center justify-between gap-5">
        <a
          className="inline-flex items-center gap-2.5 font-heading text-[20px] font-bold tracking-[-0.8px] text-ink"
          href={MAIN_SITE}
        >
          <LogoImage className="h-[40px] w-[40px] shrink-0 rounded-full border border-line bg-white object-contain p-1" />
          <span>
            Challenge<span className="text-brand">Hub</span>
            <span className="ml-2 hidden rounded-full bg-[#eaf6ed] px-2.5 py-1 align-middle text-[10px] font-bold uppercase tracking-[1.4px] text-brand sm:inline">
              Support
            </span>
          </span>
        </a>

        <nav className="flex items-center gap-5 max-[680px]:gap-3">
          <a
            className="hidden text-xs font-semibold text-[#405b49] transition hover:text-brand sm:inline"
            href="#faq"
          >
            FAQs
          </a>
          <a
            className="hidden text-xs font-semibold text-[#405b49] transition hover:text-brand sm:inline"
            href={`${MAIN_SITE}/install`}
          >
            Install
          </a>
          <a
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-brand bg-brand px-4 text-xs font-bold text-white transition hover:-translate-y-0.5"
            href="#support-form"
          >
            <Headset size={15} />
            Contact support
          </a>
        </nav>
      </Container>
    </header>
  );
}

function SupportFooter() {
  return (
    <footer className="safe-bottom border-t border-line bg-[#f5faf6]">
      <Container className="flex flex-wrap items-start justify-between gap-8 py-10">
        <div>
          <a
            className="inline-flex items-center gap-2.5 font-heading text-[19px] font-bold tracking-[-0.8px] text-ink"
            href={MAIN_SITE}
          >
            <LogoImage className="h-[42px] w-[42px] shrink-0 rounded-full border border-line bg-white object-contain p-1" />
            <span>
              Challenge<span className="text-brand">Hub</span>
            </span>
          </a>
          <p className="mt-3 max-w-[300px] text-xs leading-[1.8] text-muted">
            Learn. Compete. Grow. Support for learners, parents and schools
            across Nigeria.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 text-xs text-[#3e5b47]">
          <strong className="mb-1 font-heading text-sm text-ink">Explore</strong>
          <a className="transition hover:text-brand" href={MAIN_SITE}>
            Home
          </a>
          <a className="transition hover:text-brand" href={`${MAIN_SITE}/about`}>
            About us
          </a>
          <a className="transition hover:text-brand" href={`${MAIN_SITE}/install`}>
            Install the app
          </a>
          <a className="transition hover:text-brand" href={`${MAIN_SITE}/contact`}>
            Contact us
          </a>
        </div>

        <div className="flex flex-col gap-2.5 text-xs text-[#3e5b47]">
          <strong className="mb-1 font-heading text-sm text-ink">Need help?</strong>
          <a className="transition hover:text-brand" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          <a
            className="transition hover:text-brand"
            href={WHATSAPP_COMMUNITY_URL}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp community
          </a>
          <a
            className="transition hover:text-brand"
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp channel
          </a>
        </div>
      </Container>
      <Container className="flex justify-between border-t border-line py-4 text-[10px] text-[#6c8172] max-[680px]:flex-col max-[680px]:gap-2">
        <span>© {new Date().getFullYear()} ChallengeHub. All rights reserved.</span>
        <span>Support centre · Learn. Compete. Grow.</span>
      </Container>
    </footer>
  );
}

export default function Support({ standalone = false }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Support request",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  usePageMeta({
    title: "ChallengeHub Support Centre — Help, FAQs & Contact",
    description:
      "Get help with ChallengeHub: reset your password, install the app on iPhone, Android, Windows or Mac, fix notifications, understand points, weekly winners and referral rewards.",
    path: "/support",
    canonical: standalone
      ? "https://support.challengehub.com.ng/"
      : "https://challengehub.com.ng/support",
  });

  useEffect(() => {
    const id = "challengehub-support-faq-schema";
    let script = document.getElementById(id);

    if (!script) {
      script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });

    return () => {
      script?.remove();
    };
  }, []);

  const update = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("sending");

    try {
      if (!CONTACT_API_URL) {
        throw new Error("Support messaging is not configured.");
      }

      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Your message could not be sent.");
      }

      setStatus("sent");
      setForm({
        name: "",
        email: "",
        subject: "Support request",
        message: "",
      });
    } catch (sendError) {
      setStatus("error");
      setError(
        sendError.message || "Something went wrong. Please try again."
      );
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setError("");
    setForm({
      name: "",
      email: "",
      subject: "Support request",
      message: "",
    });
    document.getElementById("support-name")?.focus();
  };

  const fieldClass =
    "w-full rounded-lg border border-[#cbded0] bg-white px-[14px] py-[13px] text-[13px] text-ink outline-none placeholder:text-[#9aab9f] focus:border-brand";

  return (
    <div className={standalone ? "min-h-screen bg-white" : ""}>
      {standalone && <SupportHeader />}

      <section className="relative overflow-hidden border-b border-[#e0ece3] bg-[linear-gradient(135deg,#f3faf5,#fff_72%)] pb-[80px] pt-[75px] max-[680px]:pb-[58px] max-[680px]:pt-[52px]">
        <div className="pointer-events-none absolute -right-28 top-10 h-[360px] w-[360px] rounded-full bg-[#16844712] blur-2xl" />
        <Container className="relative grid grid-cols-[1.02fr_.98fr] items-center gap-[58px] max-[900px]:gap-9 max-[680px]:grid-cols-1">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#cce8d3] bg-white/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[1.6px] text-brand shadow-sm">
              <LifeBuoy size={14} />
              ChallengeHub Support
            </div>
            <Eyebrow>WE ARE ON YOUR SIDE</Eyebrow>
            <h1 className="mb-4 mt-4 max-w-[680px] font-heading text-[clamp(40px,5vw,62px)] font-bold leading-[1.06] tracking-[-2.4px] text-ink max-[680px]:text-[clamp(36px,10vw,50px)] max-[680px]:tracking-[-1.8px]">
              Help that keeps you <span className="text-brand">moving forward.</span>
            </h1>
            <p className="max-w-[620px] text-base leading-[1.8] text-muted max-[680px]:text-sm">
              Find quick answers about your account, the app, points, payments
              and referrals. If you still need a person, our team is one
              message away.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 max-[680px]:flex-col">
              <Button
                href="#support-form"
                className="min-h-[50px] max-[680px]:w-full"
              >
                <MessageCircle size={18} />
                Message support
              </Button>
              <Button
                as="a"
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noreferrer"
                variant="small"
                className="min-h-[50px] border-[#cce8d3] bg-white text-brand hover:bg-[#f6fbf7] max-[680px]:w-full"
              >
                <MessageCircle size={18} />
                Join WhatsApp
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-semibold text-[#4d6a57]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-brand" />
                Replies within 24 hours
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-brand" />
                Safe account support
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={15} className="text-brand" />
                Built for Nigerian learners
              </span>
            </div>
          </div>

          <div className="relative max-[680px]:mt-2">
            <div className="overflow-hidden rounded-[20px] border border-[#d9ebe0] bg-white p-2 shadow-[0_24px_70px_#184b2820]">
              <img
                src="/support/support-hero-v2.jpg"
                alt="African students learning together with ChallengeHub"
                className="h-[190px] w-full rounded-[14px] object-cover max-[680px]:h-[180px]"
                loading="eager"
              />
              <div className="grid grid-cols-2 gap-2 pt-2">
                <img
                  src="/support/support-banner-v2.jpg"
                  alt="African students working together on a learning task"
                  className="h-[135px] w-full rounded-[12px] object-cover"
                  loading="lazy"
                />
                <img
                  src="/support/learners-4-v2.jpg"
                  alt="African school students outside their classroom"
                  className="h-[135px] w-full rounded-[12px] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-xl border border-[#cce8d3] bg-white px-4 py-3 shadow-[0_14px_35px_#184b2820] max-[680px]:-left-2">
              <p className="m-0 text-[10px] font-bold uppercase tracking-[1.4px] text-brand">
                Real people. Real help.
              </p>
              <p className="m-0 mt-1 text-xs font-semibold text-ink">
                Support for every learner
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-[85px] max-[680px]:py-[60px]">
        <Container>
          <SectionHeading
            eyebrow="QUICK HELP"
            title={
              <>
                Start with the <span className="text-brand">right answer.</span>
              </>
            }
          >
            Choose a topic below to jump straight to the help you need.
          </SectionHeading>

          <div className="grid grid-cols-3 gap-[15px] max-[900px]:grid-cols-2 max-[680px]:grid-cols-1">
            {helpTopics.map(({ icon: Icon, title, text }) => (
              <a
                key={title}
                href="#faq"
                className="group rounded-[14px] border border-[#deebe1] bg-white p-[24px_22px] shadow-[0_8px_24px_#184b2810] transition duration-200 hover:-translate-y-1 hover:border-[#53e38b65]"
              >
                <div className="grid h-[46px] w-[46px] place-items-center rounded-xl border border-[#cce8d3] bg-[#eaf6ed] text-brand">
                  <Icon size={23} />
                </div>
                <h3 className="mb-2 mt-5 font-heading text-[16px] font-semibold text-ink">
                  {title}
                </h3>
                <p className="m-0 text-xs leading-[1.75] text-muted">{text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold text-brand">
                  Read the answer
                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-[#e4eee6] bg-[#f6faf7] py-[88px] max-[680px]:py-[62px]">
        <Container>
          <div className="grid grid-cols-[.82fr_1.18fr] items-center gap-[58px] max-[900px]:gap-9 max-[680px]:grid-cols-1">
            <div>
              <Eyebrow>BUILT FOR AFRICAN LEARNERS</Eyebrow>
              <h2 className="mb-4 mt-4 font-heading text-[clamp(31px,3.6vw,43px)] font-bold leading-[1.12] tracking-[-1.5px] text-ink">
                Every learner deserves support that{" "}
                <span className="text-brand">understands them.</span>
              </h2>
              <p className="text-sm leading-[1.8] text-muted">
                ChallengeHub is made for students preparing for JAMB, WAEC,
                NECO and Post-UTME. Our support team speaks your language and
                understands the realities of studying in Nigeria.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["JAMB", "WAEC", "NECO", "Post-UTME"].map((exam) => (
                  <span
                    key={exam}
                    className="rounded-full border border-[#cce8d3] bg-white px-3 py-1.5 text-[11px] font-bold text-[#245b39]"
                  >
                    {exam}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 max-[680px]:grid-cols-1">
              {gallery.map((item) => (
                <figure
                  key={item.src}
                  className="m-0 overflow-hidden rounded-[14px] border border-[#d9ebe0] bg-white shadow-[0_10px_28px_#184b2812]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-[210px] w-full object-cover max-[680px]:h-[220px]"
                    loading="lazy"
                  />
                  <figcaption className="p-4">
                    <strong className="block font-heading text-[13px] text-ink">
                      {item.title}
                    </strong>
                    <span className="mt-1 block text-[11px] leading-[1.65] text-muted">
                      {item.text}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-3 text-right text-[10px] text-[#8aa092]">
              Photos from{" "}
              <a
                href="https://www.pexels.com"
                target="_blank"
                rel="noreferrer"
                className="font-semibold underline decoration-[#b9d8c3] underline-offset-2 transition hover:text-brand"
              >
                Pexels
              </a>
            </p>
          </div>
        </Container>
      </section>

      <section id="faq" className="py-[90px] max-[680px]:py-[62px]">
        <Container className="grid grid-cols-[.72fr_1.28fr] items-start gap-[58px] max-[900px]:gap-9 max-[680px]:grid-cols-1">
          <div className="max-[680px]:mb-2">
            <Eyebrow>FREQUENTLY ASKED</Eyebrow>
            <h2 className="mb-4 mt-4 font-heading text-[clamp(31px,3.6vw,43px)] font-bold leading-[1.12] tracking-[-1.5px] text-ink">
              Answers to the questions we hear most.
            </h2>
            <p className="text-sm leading-[1.8] text-muted">
              Still stuck? Send us a message and a real person will help you
              sort it out.
            </p>
            <div className="mt-6 rounded-[13px] border border-[#cce8d3] bg-[#f1f9f3] p-5">
              <div className="flex items-center gap-2 text-brand">
                <BookOpen size={17} />
                <strong className="text-xs font-bold uppercase tracking-[1.2px]">
                  Helpful tip
                </strong>
              </div>
              <p className="m-0 mt-2 text-xs leading-[1.7] text-[#3e5b47]">
                Keep your app updated to the latest version so new fixes and
                features reach you automatically.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[15px] border border-line bg-white">
            {faqs.map((item, index) => (
              <details
                key={item.question}
                className="group border-b border-line last:border-b-0 open:bg-[#f8fcf9]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-heading text-[14px] font-semibold text-ink transition hover:text-brand [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#eaf6ed] text-[10px] font-bold text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.question}
                  </span>
                  <ChevronDown
                    size={17}
                    className="shrink-0 text-[#789080] transition group-open:rotate-180"
                  />
                </summary>
                <div className="px-5 pb-5 pl-14 text-xs leading-[1.8] text-muted">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="contact-support"
        className="border-y border-[#e4eee6] bg-[#f6faf7] py-[90px] max-[680px]:py-[62px]"
      >
        <Container className="grid grid-cols-[.85fr_1.15fr] items-start gap-[70px] max-[900px]:gap-9 max-[680px]:grid-cols-1">
          <div>
            <Eyebrow>CONTACT SUPPORT</Eyebrow>
            <h2 className="mb-4 mt-4 font-heading text-[clamp(31px,3.6vw,43px)] font-bold leading-[1.12] tracking-[-1.5px] text-ink">
              Tell us what is happening. We will help.
            </h2>
            <p className="text-sm leading-[1.8] text-muted">
              Include the email on your account and, for payment issues, your
              payment reference. That helps us find the answer faster.
            </p>

            <div className="mt-7 space-y-4">
              <a
                className="flex items-center gap-3 rounded-xl border border-[#d9ebe0] bg-white p-4 transition hover:border-brand"
                href={`mailto:${SUPPORT_EMAIL}`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#eaf6ed] text-brand">
                  <Mail size={19} />
                </span>
                <span>
                  <strong className="block text-[12px] text-ink">Email us</strong>
                  <span className="text-[11px] text-muted">{SUPPORT_EMAIL}</span>
                </span>
              </a>
              <a
                className="flex items-center gap-3 rounded-xl border border-[#d9ebe0] bg-white p-4 transition hover:border-brand"
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noreferrer"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#eaf6ed] text-brand">
                  <MessageCircle size={19} />
                </span>
                <span>
                  <strong className="block text-[12px] text-ink">
                    WhatsApp community
                  </strong>
                  <span className="text-[11px] text-muted">
                    Chat with learners and the team
                  </span>
                </span>
              </a>
              <a
                className="flex items-center gap-3 rounded-xl border border-[#d9ebe0] bg-white p-4 transition hover:border-brand"
                href={`${MAIN_SITE}/install`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#eaf6ed] text-brand">
                  <Smartphone size={19} />
                </span>
                <span>
                  <strong className="block text-[12px] text-ink">
                    Install help
                  </strong>
                  <span className="text-[11px] text-muted">
                    Step-by-step guides for every device
                  </span>
                </span>
              </a>
            </div>
          </div>

          <form
            id="support-form"
            onSubmit={submit}
            className="rounded-[15px] border border-line bg-[#f7fbf8] p-8 max-[680px]:p-[23px_18px]"
          >
            <h3 className="m-0 mb-2 font-heading text-[22px] font-semibold text-ink">
              Send a support message
            </h3>
            <p className="mb-6 text-xs leading-[1.7] text-muted">
              We usually reply within 24 hours, Monday to Saturday.
            </p>

            <label
              htmlFor="support-name"
              className="mb-2 mt-[17px] block text-xs font-semibold text-[#294b35]"
            >
              Your name
            </label>
            <input
              id="support-name"
              name="name"
              value={form.name}
              onChange={update}
              required
              placeholder="Enter your name"
              className={fieldClass}
            />

            <label
              htmlFor="support-email"
              className="mb-2 mt-[17px] block text-xs font-semibold text-[#294b35]"
            >
              Email address
            </label>
            <input
              id="support-email"
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              required
              placeholder="you@example.com"
              className={fieldClass}
            />

            <label
              htmlFor="support-subject"
              className="mb-2 mt-[17px] block text-xs font-semibold text-[#294b35]"
            >
              Subject
            </label>
            <input
              id="support-subject"
              name="subject"
              value={form.subject}
              onChange={update}
              required
              placeholder="What do you need help with?"
              className={fieldClass}
            />

            <label
              htmlFor="support-message"
              className="mb-2 mt-[17px] block text-xs font-semibold text-[#294b35]"
            >
              Message
            </label>
            <textarea
              id="support-message"
              name="message"
              value={form.message}
              onChange={update}
              required
              rows="6"
              placeholder="Tell us what happened, what you have tried and what you need."
              className={`${fieldClass} resize-y`}
            />

            <Button
              as="button"
              type="submit"
              disabled={status === "sending"}
              className="mt-5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {status === "sending"
                ? "Sending..."
                : status === "sent"
                  ? "Message sent"
                  : "Send to support"}
              <Send size={17} />
            </Button>
            {status === "sent" && (
              <p className="mt-3 text-xs font-semibold text-brand">
                Thanks — your message has been sent. We will get back to you
                soon.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-xs font-semibold text-red-600">{error}</p>
            )}
          </form>
        </Container>
      </section>

      <section className="py-[75px] max-[680px]:py-[52px]">
        <Container>
          <div className="flex items-center justify-between gap-8 rounded-[18px] border border-[#b9dfc3] bg-[radial-gradient(circle_at_85%_20%,#16844714,transparent_38%),#f1f9f3] px-10 py-9 max-[900px]:flex-col max-[900px]:items-start max-[680px]:px-6 max-[680px]:py-7">
            <div>
              <Eyebrow>KEEP LEARNING</Eyebrow>
              <h2 className="mb-2 mt-3 font-heading text-[clamp(24px,3vw,34px)] font-bold text-ink">
                Ready to pick up where you left off?
              </h2>
              <p className="m-0 text-[13px] text-muted">
                Open ChallengeHub and continue your practice.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 max-[680px]:w-full">
              <Button href={`${MAIN_SITE}/app/`} className="max-[680px]:w-full">
                Open the app
                <ArrowRight size={17} />
              </Button>
              <Button
                as="a"
                href={`${MAIN_SITE}/install`}
                variant="small"
                className="min-h-[50px] border-[#cce8d3] bg-white text-brand hover:bg-[#f6fbf7] max-[680px]:w-full"
              >
                Install guide
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {standalone && <SupportFooter />}
    </div>
  );
}
