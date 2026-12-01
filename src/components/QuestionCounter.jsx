import { useEffect, useRef, useState } from "react";

import {
  QUESTION_BANK_COUNT,
  SUPPORTED_EXAMS,
} from "../config.js";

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
      className="bg-[#06180d] py-[70px] text-white max-[680px]:py-[52px]"
      aria-label="ChallengeHub question bank"
    >
      <div className="mx-auto w-[min(1000px,calc(100%-48px))] max-[680px]:w-[calc(100%-36px)]">
        <div className="flex items-center justify-between gap-10 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#b8f3c8]">
              Practice with confidence
            </p>

            <div className="mt-2 flex items-baseline gap-2">
              <strong className="font-heading text-[clamp(52px,8vw,88px)] font-bold leading-none tracking-[-3px] tabular-nums">
                {count.toLocaleString("en-US")}+
              </strong>
              <span className="text-lg font-semibold text-[#d8f5e1] max-[680px]:text-base">
                past questions
              </span>
            </div>

            <p className="mt-3 max-w-[520px] text-sm leading-[1.8] text-[#d8f5e1]">
              Practise across years and subjects with one question bank built
              for serious exam preparation.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {SUPPORTED_EXAMS.map((exam) => (
              <span
                key={exam}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white"
              >
                {exam}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
