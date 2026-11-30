import { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { CONTACT_API_URL, CONTACT_EMAIL, WEB3FORMS_ACCESS_KEY } from "../config.js";
import LogoImage from "../components/LogoImage.jsx";
import VideoBanner from "../components/VideoBanner.jsx";
import { Button, Container, Eyebrow } from "../components/ui.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("sending");
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;

    try {
      let response;
      if (CONTACT_API_URL) {
        response = await fetch(CONTACT_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
      } else if (WEB3FORMS_ACCESS_KEY) {
        response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: form.name,
            email: form.email,
            subject: form.subject,
            message: body,
          }),
        });
      } else {
        // Email-only delivery: FormSubmit.co sends straight to CONTACT_EMAIL.
        response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            subject: `ChallengeHub: ${form.subject}`,
            message: body,
            _replyto: form.email,
          }),
        });
      }

      const data = await response.json();
      if (!response.ok || data.success === false) throw new Error(data.message || "Message could not be sent.");
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (sendError) {
      setStatus("error");
      setError(sendError.message || "Something went wrong. Please try again.");
    }
  };

  const fieldClass =
    "w-full rounded-lg border border-[#cbded0] bg-white px-[14px] py-[13px] text-[13px] text-ink outline-none placeholder:text-[#9aab9f] focus:border-brand";

  return (
    <>
      <section className="border-b border-[#e0ece3] bg-[linear-gradient(135deg,#f3faf5,#fff_72%)] pb-[70px] pt-[95px] max-[680px]:pb-[55px] max-[680px]:pt-[65px]">
        <Container>
          <div className="mb-5 inline-flex items-center gap-2.5 font-heading text-sm font-bold tracking-[-0.3px] text-ink">
            <LogoImage className="h-10 w-10 shrink-0 rounded-full border border-line bg-white p-1 object-contain" />
            <span>Challenge<span className="text-brand">Hub</span></span>
          </div>
          <Eyebrow>LET&apos;S TALK</Eyebrow>
          <h1 className="mb-[23px] mt-[23px] max-w-[820px] font-heading text-[clamp(42px,5.2vw,67px)] font-bold leading-[1.08] tracking-[-2.8px] text-ink max-[680px]:text-[clamp(39px,11vw,55px)] max-[680px]:tracking-[-2px]">
            We would love to <span className="text-brand">hear from you.</span>
          </h1>
          <p className="max-w-[680px] text-base leading-[1.85] text-muted max-[680px]:text-sm">
            Have a question, suggestion or partnership idea? Send us a message and let&apos;s start a conversation.
          </p>
          <VideoBanner
            className="mt-8 h-[clamp(220px,28vw,340px)] rounded-2xl max-[680px]:h-[220px]"
            src="https://videos.pexels.com/video-files/5676150/5676150-hd_1920_1080_25fps.mp4"
            poster="https://images.pexels.com/videos/5676150/free-video-5676150.jpg?auto=compress&cs=tinysrgb&w=1600"
            title="Let’s build better learning"
          />
        </Container>
      </section>

      <section className="py-[105px] max-[680px]:py-[72px]">
        <Container className="grid grid-cols-[.85fr_1.15fr] items-start gap-[85px] max-[900px]:gap-[45px] max-[680px]:grid-cols-1 max-[680px]:gap-7">
          <div>
            <Eyebrow>GET IN TOUCH</Eyebrow>
            <h2 className="mb-[17px] mt-[17px] font-heading text-[36px] font-bold leading-[1.15] tracking-[-1.7px] text-ink max-[680px]:text-[32px]">
              Every great connection starts with a conversation.
            </h2>
            <p className="text-sm leading-[1.8] text-muted">Reach out to the ChallengeHub team. We welcome questions, feedback and ideas that can make the learning experience better.</p>

            <div className="mt-7 flex items-center gap-[14px]">
              <span className="grid h-[43px] w-[43px] place-items-center rounded-xl bg-[#eaf6ed] text-brand"><Mail size={20} /></span>
              <div>
                <strong className="text-[13px]">Email</strong>
                <p className="mb-0 mt-[5px] text-xs text-muted">{CONTACT_EMAIL === "YOUR_EMAIL@example.com" ? "Add your official email in src/config.js" : CONTACT_EMAIL}</p>
              </div>
            </div>
            <div className="mt-7 flex items-center gap-[14px]">
              <span className="grid h-[43px] w-[43px] place-items-center rounded-xl bg-[#eaf6ed] text-brand"><MessageCircle size={20} /></span>
              <div>
                <strong className="text-[13px]">We welcome your feedback</strong>
                <p className="mb-0 mt-[5px] text-xs text-muted">Tell us what is working and what you would love to see.</p>
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-[15px] border border-line bg-[#f7fbf8] p-8 max-[680px]:p-[23px_18px]">
            <h3 className="m-0 mb-2 font-heading text-[22px] font-semibold text-ink">Send us a message</h3>
            <p className="mb-6 text-xs leading-[1.7] text-muted">
              Complete the fields below and your message will be sent straight to our inbox.
            </p>

            <label htmlFor="name" className="mb-2 mt-[17px] block text-xs font-semibold text-[#294b35]">Your name</label>
            <input id="name" name="name" value={form.name} onChange={update} required placeholder="Enter your name" className={fieldClass} />

            <label htmlFor="email" className="mb-2 mt-[17px] block text-xs font-semibold text-[#294b35]">Email address</label>
            <input id="email" name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com" className={fieldClass} />

            <label htmlFor="subject" className="mb-2 mt-[17px] block text-xs font-semibold text-[#294b35]">Subject</label>
            <input id="subject" name="subject" value={form.subject} onChange={update} required placeholder="What is this about?" className={fieldClass} />

            <label htmlFor="message" className="mb-2 mt-[17px] block text-xs font-semibold text-[#294b35]">Message</label>
            <textarea id="message" name="message" value={form.message} onChange={update} required rows="5" placeholder="Write your message..." className={`${fieldClass} resize-y`} />

            <Button
              as="button"
              type="submit"
              disabled={status === "sending"}
              className="mt-5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {status === "sending" ? "Sending..." : status === "sent" ? "Message sent" : "Send message"}
              <Send size={17} />
            </Button>
            {status === "sent" && <p className="mt-3 text-xs font-semibold text-brand">Thanks — your message has been sent.</p>}
            {status === "error" && <p className="mt-3 text-xs font-semibold text-red-600">{error}</p>}
          </form>
        </Container>
      </section>
    </>
  );
}
