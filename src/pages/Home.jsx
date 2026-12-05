import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, ChartNoAxesCombined, Medal, Sparkles, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { HERO_CTA_URL, HERO_LOGO, QUESTION_BANK_TOTAL, SUPPORTED_EXAMS } from "../config.js";
import AppShowcase from "../components/AppShowcase.jsx";
import CommunitySection from "../components/CommunitySection.jsx";
import LogoImage from "../components/LogoImage.jsx";
import QuestionCounter from "../components/QuestionCounter.jsx";
import { Button, Container, DownloadPanel, Eyebrow, SectionHeading } from "../components/ui.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

const features = [
  { icon: BookOpen, title: "Practice with purpose", text: `Practise with ${QUESTION_BANK_TOTAL} questions covering ${SUPPORTED_EXAMS.join(", ")}.` },
  { icon: Trophy, title: "Compete and challenge", text: "Put your knowledge to the test, take on challenges and celebrate your progress." },
  { icon: Medal, title: "Earn recognition", text: "Stay motivated as you reach milestones and work towards your learning goals." },
  { icon: ChartNoAxesCombined, title: "Track your growth", text: "See how far you have come and identify the areas where you can improve." },
];

export default function Home() {
  usePageMeta({
    title: "ChallengeHub — Software Educational Company | Learn. Compete. Grow.",
    description:
      "ChallengeHub is a software educational company helping learners practise, compete, track progress and grow through technology-powered learning.",
    path: "/",
  });

  const welcomeText = "Welcome to ChallengeHub";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    setTypedText("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(welcomeText.slice(0, index));
      if (index >= welcomeText.length) window.clearInterval(timer);
    }, 95);
    return () => window.clearInterval(timer);
  }, []);

  const goToDownload = (event) => {
    event.preventDefault();
    document.getElementById("download")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <section
        className="relative isolate flex min-h-[min(480px,calc(100svh-78px))] items-center justify-center overflow-hidden bg-[#06180d] py-[clamp(28px,4vw,48px)] max-[680px]:min-h-[min(560px,calc(100svh-68px))] max-[680px]:py-7"
        aria-label="Welcome to ChallengeHub"
      >
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2200&q=85"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[center_38%] max-[680px]:object-[55%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(5,35,17,.86),rgba(8,52,25,.62)_55%,rgba(4,24,12,.78))]" />
        <div className="relative z-10 mx-auto w-[min(1000px,calc(100%-48px))] text-white max-[680px]:w-[calc(100%-36px)]">
          {/* LOGO SLOT: edit SITE_LOGO / HERO_LOGO in src/config.js */}
          {HERO_LOGO && (
            <div className="mb-3 inline-flex items-center gap-[11px] font-heading text-base font-bold tracking-[-0.3px] text-white">
              <LogoImage
                src={HERO_LOGO}
                className="h-[46px] w-[46px] shrink-0 rounded-[14px] border border-white/40 bg-white object-contain p-1.5 shadow-[0_10px_28px_#03170b55] max-[680px]:h-[42px] max-[680px]:w-[42px]"
              />
              <span>ChallengeHub</span>
            </div>
          )}
          <Eyebrow className="!text-[#b8f3c8]"><Sparkles size={15} /> A smarter way to learn</Eyebrow>
          <h1
            aria-label={welcomeText}
            aria-live="polite"
            className="mb-2.5 mt-3 max-w-[900px] font-heading text-[clamp(36px,5vw,60px)] font-bold leading-[1.08] tracking-[-2px] text-white max-[680px]:text-[clamp(34px,9vw,48px)] max-[680px]:tracking-[-1.6px]"
          >
            {typedText}<span className="ml-1 inline-block animate-pulse text-[#9ff0b5] motion-reduce:animate-none" aria-hidden="true">|</span>
          </h1>
          <p className="max-w-[680px] text-[clamp(14px,1.3vw,17px)] leading-[1.6] text-[#f0fff3]">
            Learn, compete and track your progress with ChallengeHub — the smarter way to grow.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white">
              <Sparkles size={13} /> {QUESTION_BANK_TOTAL} practice questions
            </span>
            {SUPPORTED_EXAMS.map((exam) => (
              <span key={exam} className="rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-[#d8f5e1]">
                {exam}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 max-[680px]:mt-5 max-[680px]:flex-col max-[680px]:items-start max-[680px]:gap-3">
            {HERO_CTA_URL ? (
              <Button variant="white" className="min-h-[52px] max-[680px]:w-full" href={HERO_CTA_URL}>Get the ChallengeHub App <ArrowRight size={18} /></Button>
            ) : (
              <Button variant="white" className="min-h-[52px] max-[680px]:w-full" href="/" onClick={goToDownload}>Get the ChallengeHub App <ArrowRight size={18} /></Button>
            )}
            <Button as={Link} variant="ghost" to="/about" className="min-h-[52px] max-[680px]:w-full">Discover ChallengeHub <ArrowRight size={17} /></Button>
          </div>
        </div>
      </section>

      <QuestionCounter />

      <section className="border-y border-[#e4eee6] bg-[#f6faf7] py-[105px] max-[680px]:py-[72px]">
        <Container>
          <SectionHeading eyebrow="THE CHALLENGEHUB EXPERIENCE" title={<>Learning should move you <span className="text-brand">forward.</span></>}>
            More than just studying: build a habit of learning, testing yourself and improving every day.
          </SectionHeading>
          <div className="grid grid-cols-4 gap-[15px] max-[900px]:grid-cols-2 max-[680px]:grid-cols-1">
            {features.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="relative min-h-[240px] rounded-[13px] border border-[#deebe1] bg-white p-[26px_23px] shadow-[0_8px_24px_#184b2810] transition duration-200 hover:-translate-y-1 hover:border-[#53e38b65] motion-reduce:transition-none max-[680px]:min-h-[205px]"
              >
                <div className="grid h-[47px] w-[47px] place-items-center rounded-xl border border-[#cce8d3] bg-[#eaf6ed] text-brand"><Icon size={24} /></div>
                <span className="absolute right-[23px] top-[29px] font-heading text-xs font-semibold text-[#8aa493]">0{index + 1}</span>
                <h3 className="mb-[10px] mt-[27px] font-heading text-[17px] font-semibold text-ink">{title}</h3>
                <p className="text-xs leading-[1.75] text-muted">{text}</p>
                <span className="absolute bottom-5 right-[22px] text-brand"><ArrowRight size={18} /></span>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-[105px] max-[680px]:py-[72px]">
        <Container className="grid grid-cols-[1fr_.8fr] items-center gap-[90px] max-[900px]:gap-[45px] max-[680px]:grid-cols-1 max-[680px]:gap-8">
          <div>
            <Eyebrow>BUILT AROUND YOUR POTENTIAL</Eyebrow>
            <h2 className="mb-[17px] mt-[17px] max-w-[510px] font-heading text-[clamp(32px,4vw,45px)] font-bold leading-[1.15] tracking-[-1.7px] text-ink max-[680px]:text-[34px]">
              Your next level starts with <span className="text-brand">one challenge.</span>
            </h2>
          </div>
          <div>
            <p className="mb-6 text-sm leading-[1.8] text-muted">Whether you are strengthening what you know or discovering what you can do, ChallengeHub gives your learning journey a clear direction.</p>
            <Link className="inline-flex items-center gap-[9px] text-sm font-semibold text-[#245b39] transition hover:text-brand" to="/about">Learn about our mission <ArrowRight size={17} /></Link>
          </div>
        </Container>
      </section>

      <CommunitySection />

      <AppShowcase />

      <DownloadPanel id="download" eyebrow="YOUR JOURNEY STARTS HERE" title="Ready to learn, compete and grow?" text="Get the ChallengeHub app and take your next step." />
    </>
  );
}
