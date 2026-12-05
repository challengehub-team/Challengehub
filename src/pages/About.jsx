import { motion } from "framer-motion";
import { ArrowRight, HeartHandshake, Lightbulb, Target, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import LogoImage from "../components/LogoImage.jsx";
import VideoBanner from "../components/VideoBanner.jsx";
import { Container, DownloadPanel, Eyebrow, SectionHeading } from "../components/ui.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

const values = [
  { icon: Lightbulb, title: "Curiosity", text: "We believe every question can open the door to deeper understanding." },
  { icon: Target, title: "Progress", text: "We value consistent improvement, meaningful effort and personal growth." },
  { icon: HeartHandshake, title: "Opportunity", text: "We want learning experiences to inspire confidence and wider possibilities." },
  { icon: Zap, title: "Innovation", text: "We use technology to make learning more engaging and accessible." },
];

export default function About() {
  usePageMeta({
    title: "About ChallengeHub — Our Mission, Values & Story",
    description:
      "Learn about ChallengeHub, our mission to make exam preparation engaging and accessible, and the values that guide how we build learning technology for African students.",
    path: "/about",
  });

  return (
    <>
      <section className="border-b border-[#e0ece3] bg-[linear-gradient(135deg,#f3faf5,#fff_72%)] py-[95px] max-[680px]:py-[65px] max-[680px]:pb-[55px]">
        <Container>
          <div className="mb-5 inline-flex items-center gap-2.5 font-heading text-sm font-bold tracking-[-0.3px] text-ink">
            <LogoImage className="h-10 w-10 shrink-0 rounded-full border border-line bg-white p-1 object-contain" />
            <span>Challenge<span className="text-brand">Hub</span></span>
          </div>
          <Eyebrow>ABOUT CHALLENGEHUB</Eyebrow>
          <h1 className="mb-[23px] mt-[23px] max-w-[820px] font-heading text-[clamp(42px,5.2vw,67px)] font-bold leading-[1.08] tracking-[-2.8px] text-ink max-[680px]:text-[clamp(39px,11vw,55px)] max-[680px]:tracking-[-2px]">
            We turn learning into a <span className="text-brand">challenge worth taking.</span>
          </h1>
          <p className="max-w-[680px] text-base leading-[1.85] text-muted max-[680px]:text-sm">
            ChallengeHub is built around a simple belief: learning becomes more powerful when people are encouraged to practise, test their knowledge and keep improving.
          </p>
        </Container>
      </section>

      <section className="py-[105px] max-[680px]:py-[72px]">
        <Container className="grid grid-cols-[.9fr_1.1fr] items-center gap-[85px] max-[900px]:gap-[45px] max-[680px]:grid-cols-1 max-[680px]:gap-7">
          <motion.div
            className="grid min-h-[320px] place-items-center rounded-[18px] border border-[#cde5d3] bg-[radial-gradient(circle,#d8f1df,transparent_65%),#f2f9f4] max-[680px]:min-h-[250px]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <VideoBanner
              className="h-full min-h-[320px] rounded-2xl max-[680px]:min-h-[240px]"
              src="https://videos.pexels.com/video-files/8342354/8342354-hd_1920_1080_25fps.mp4"
              poster="https://images.pexels.com/videos/8342354/free-video-8342354.jpg?auto=compress&cs=tinysrgb&w=1600"
              title="Knowledge creates opportunity"
            />
          </motion.div>
          <div>
            <Eyebrow>OUR PURPOSE</Eyebrow>
            <h2 className="mb-[17px] mt-[18px] font-heading text-[clamp(32px,4vw,45px)] font-bold leading-[1.15] tracking-[-1.7px] text-ink max-[680px]:text-[34px]">
              Make every learning step <span className="text-brand">count.</span>
            </h2>
            <p className="mb-4 text-sm leading-[1.8] text-muted">ChallengeHub brings practice and challenge-based learning together in one experience. Our goal is to help learners stay curious, build confidence and recognise their progress.</p>
            <p className="mb-6 text-sm leading-[1.8] text-muted">We are creating a space where knowledge is not only acquired, but also applied, tested and strengthened through consistent effort.</p>
            <Link className="inline-flex items-center gap-[9px] text-sm font-semibold text-[#245b39] transition hover:text-brand" to="/contact">Talk to our team <ArrowRight size={17} /></Link>
          </div>
        </Container>
      </section>

      <section className="border-y border-[#e4eee6] bg-[#f6faf7] py-[105px] max-[680px]:py-[72px]">
        <Container>
          <SectionHeading eyebrow="WHAT GUIDES US" title={<>Our values shape <span className="text-brand">the experience.</span></>}>
            The principles behind the way we think about learning and growth.
          </SectionHeading>
          <div className="grid grid-cols-4 gap-[15px] max-[900px]:grid-cols-2 max-[680px]:grid-cols-1">
            {values.map(({ icon: Icon, title, text }) => (
              <article key={title} className="relative min-h-[205px] rounded-[13px] border border-[#deebe1] bg-white p-[26px_23px] shadow-[0_8px_24px_#184b2810] transition duration-200 hover:-translate-y-1 hover:border-[#53e38b65] motion-reduce:transition-none">
                <div className="grid h-[47px] w-[47px] place-items-center rounded-xl border border-[#cce8d3] bg-[#eaf6ed] text-brand"><Icon size={23} /></div>
                <h3 className="mb-[10px] mt-5 font-heading text-[17px] font-semibold text-ink">{title}</h3>
                <p className="text-xs leading-[1.75] text-muted">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <DownloadPanel eyebrow="TAKE THE NEXT STEP" title="Be part of a better learning journey." text="Discover what you can achieve with ChallengeHub." />
    </>
  );
}
