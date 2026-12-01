import { useEffect, useRef, useState } from "react";

import {
  QUESTION_BANK_COUNT,
  SUPPORTED_EXAMS,
} from "../config.js";
import { Container, Eyebrow } from "./ui.jsx";

export default function QuestionCounter() {
  const [count, setCount] = useState(0);
  const sectionRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = sectionRef.current;

    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedRef.current) {
          return;
        }

        startedRef.current = true;

        const duration = 2200;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min(
            (now - start) / duration,
            1
          );
          const eased = 1 - Math.pow(1 - progress, 3);

          setCount(Math.floor(eased * QUESTION_BANK_COUNT));

          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-[50px] max-[680px]:py-[34px]"
      aria-label="ChallengeHub question bank"
    >
      <Container>
        <div className="flex items-center justify-between gap-8 rounded-[18px] border border-[#b9dfc3] bg-[radial-gradient(circle_at_85%_20%,#16844714,transparent_38%),#f1f9f3] px-10 py-[30px] max-[900px]:flex-col max-[900px]:items-start max-[680px]:px-[22px] max-[680px]:py-6">
          <div>
            <Eyebrow>{QUESTION_BANK_COUNT.toLocaleString("en-US")}+ questions</Eyebrow>

            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <strong className="font-heading text-[clamp(42px,6vw,66px)] font-bold leading-none tracking-[-2px] text-ink tabular-nums">
                {count.toLocaleString("en-US")}+
              </strong>
              <span className="text-base font-semibold text-[#245b39] max-[680px]:text-sm">
                past questions
              </span>
            </div>

            <p className="mt-2 max-w-[520px] text-[13px] leading-[1.8] text-muted">
              Practise across years and subjects with one question bank built
              for serious exam preparation.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SUPPORTED_EXAMS.map((exam) => (
              <span
                key={exam}
                className="rounded-full border border-[#c8ddce] bg-white px-3.5 py-2 text-[11px] font-bold text-brand"
              >
                {exam}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
