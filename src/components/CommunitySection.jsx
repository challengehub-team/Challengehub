import { ArrowUpRight, Megaphone, MessageCircle, Users } from "lucide-react";

import {
  WHATSAPP_CHANNEL_URL,
  WHATSAPP_COMMUNITY_URL,
} from "../config.js";
import { Container, Eyebrow } from "./ui.jsx";

const communityLinks = [
  {
    key: "community",
    title: "WhatsApp Community",
    action: "Join the community",
    text: "Ask questions, share your wins and learn alongside other ChallengeHub students.",
    href: WHATSAPP_COMMUNITY_URL,
    icon: Users,
  },
  {
    key: "channel",
    title: "WhatsApp Channel",
    action: "Follow the channel",
    text: "Get official ChallengeHub updates, exam tips and new question alerts.",
    href: WHATSAPP_CHANNEL_URL,
    icon: Megaphone,
  },
];

export default function CommunitySection() {
  const availableLinks = communityLinks.filter((item) => item.href);

  if (!availableLinks.length) {
    return null;
  }

  return (
    <section
      id="community"
      className="py-[35px] max-[680px]:py-[10px]"
      aria-labelledby="community-title"
    >
      <Container>
        <div className="rounded-[18px] border border-[#b9dfc3] bg-[radial-gradient(circle_at_88%_18%,#16844714,transparent_38%),#f1f9f3] px-10 py-[38px] max-[680px]:px-[22px] max-[680px]:py-7">
          <div className="flex items-end justify-between gap-8 max-[900px]:flex-col max-[900px]:items-start">
            <div>
              <Eyebrow>
                <MessageCircle size={14} /> ChallengeHub community
              </Eyebrow>

              <h2
                id="community-title"
                className="mb-2 mt-[13px] font-heading text-[clamp(26px,3vw,36px)] font-bold text-ink"
              >
                Learn better together.
              </h2>

              <p className="max-w-[580px] text-[13px] leading-[1.8] text-muted">
                Join other learners on WhatsApp for study support, exam
                updates and ChallengeHub announcements.
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 max-[680px]:grid-cols-1">
            {availableLinks.map(
              ({ key, title, action, text, href, icon: Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${action} on WhatsApp`}
                  className="group flex flex-col rounded-[14px] border border-[#c8ddce] bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_28px_#1684471a] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e7f8ec] text-[#128c3e]">
                      <Icon size={22} />
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-[#8aa493] transition group-hover:text-brand"
                    />
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
                    {title}
                  </h3>

                  <p className="mt-1 text-xs leading-[1.7] text-muted">
                    {text}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-brand">
                    {action} <ArrowUpRight size={14} />
                  </span>
                </a>
              )
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
