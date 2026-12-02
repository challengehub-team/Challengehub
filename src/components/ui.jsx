import DownloadButtons from "./DownloadButtons.jsx";

/** Shared page width: same as the old .container, now pure Tailwind. */
export function Container({ className = "", children, ...props }) {
  return (
    <div className={`mx-auto w-full max-w-[1140px] px-6 max-[680px]:px-[18px] ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Eyebrow({ className = "", children, ...props }) {
  return (
    <div className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[2px] text-brand ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Button({ as: Tag = "a", variant = "solid", className = "", children, ...props }) {
  const variants = {
    solid: "min-h-[50px] border-brand bg-brand px-[21px] text-white hover:shadow-[0_10px_25px_#16844725]",
    small: "min-h-[42px] border-brand bg-brand px-4 text-white hover:shadow-[0_10px_25px_#16844725]",
    white: "min-h-[50px] border-white bg-white px-[21px] text-brand hover:bg-white hover:shadow-[0_12px_30px_#03170b55]",
    ghost: "min-h-[50px] border-white/60 bg-white/10 px-[21px] text-white hover:bg-white/20 hover:shadow-none",
    outline: "min-h-[42px] border-line bg-white px-4 text-ink hover:bg-panel hover:shadow-none",
  };

  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2.5 rounded-[9px] border text-sm font-bold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-[35px] max-w-[640px] text-center md:mb-[52px]">
      <Eyebrow className="justify-center">{eyebrow}</Eyebrow>
      <h2 className="mb-[17px] mt-[17px] font-heading text-[clamp(32px,4vw,45px)] font-bold leading-[1.15] tracking-[-1.7px] text-ink">
        {title}
      </h2>
      <p className="text-sm leading-[1.8] text-muted">{children}</p>
    </div>
  );
}

export function DownloadPanel({ eyebrow, title, text, id }) {
  return (
    <section id={id} className="py-[35px] max-[680px]:py-[10px] max-[680px]:pb-[70px]">
      <Container>
        <div className="flex items-center justify-between gap-[30px] rounded-[18px] border border-[#b9dfc3] bg-[radial-gradient(circle_at_85%_20%,#16844714,transparent_38%),#f1f9f3] px-12 py-[42px] max-[900px]:flex-col max-[900px]:items-start max-[680px]:px-[22px] max-[680px]:py-[28px]">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mb-2 mt-[13px] font-heading text-[clamp(26px,3vw,36px)] font-bold text-ink">{title}</h2>
            <p className="m-0 text-[13px] text-muted">{text}</p>
          </div>
          <DownloadButtons />
        </div>
      </Container>
    </section>
  );
}
