import { Link, useLocation, useNavigate } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, MessageCircle } from "lucide-react";
import { DEVELOPER_SITE, SOCIAL_LINKS } from "../config.js";
import LogoImage from "./LogoImage.jsx";
import { Container } from "./ui.jsx";

const socialItems = [
  ["facebook", Facebook], ["instagram", Instagram], ["linkedin", Linkedin],
  ["youtube", Youtube], ["whatsapp", MessageCircle],
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToDownload = (event) => {
    event.preventDefault();
    const scroll = () => document.getElementById("download")?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(scroll, 120);
    } else {
      scroll();
    }
  };

  return (
    <footer className="safe-bottom border-t border-line bg-[#f5faf6]">
      <Container className="grid grid-cols-[2fr_1fr_1.2fr] gap-[60px] py-[62px] max-[900px]:gap-[35px] max-[680px]:grid-cols-2 max-[680px]:gap-x-5 max-[680px]:gap-y-[30px] max-[680px]:py-[45px]">
        <div className="max-[680px]:col-span-2">
          <Link className="inline-flex items-center gap-2.5 font-heading text-[21px] font-bold tracking-[-0.8px]" to="/">
            <LogoImage className="h-[46px] w-[46px] shrink-0 rounded-full border border-line bg-white object-contain p-1" />
            <span>Challenge<span className="text-brand">Hub</span></span>
          </Link>
          <p className="mt-3 max-w-[290px] text-xs leading-[1.8] text-muted">Learn with purpose. Challenge your limits. Grow beyond them.</p>
          {socialItems.some(([key]) => SOCIAL_LINKS[key]) && (
            <div className="mt-5 flex gap-2.5">
              {socialItems.filter(([key]) => SOCIAL_LINKS[key]).map(([key, Icon]) => (
                <a key={key} href={SOCIAL_LINKS[key]} target="_blank" rel="noreferrer" aria-label={key} className="grid h-[34px] w-[34px] place-items-center rounded-lg border border-[#d7e8dc] text-[#41634d] transition hover:border-brand hover:text-brand">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-start gap-[13px] text-xs text-[#3e5b47]">
          <h3 className="mb-[9px] mt-1 font-heading text-sm font-semibold text-ink">Explore</h3>
          <Link to="/" className="transition hover:text-brand">Home</Link>
          <Link to="/about" className="transition hover:text-brand">About Us</Link>
          <Link to="/contact" className="transition hover:text-brand">Contact Us</Link>
          <Link to="/support" className="transition hover:text-brand">Support centre</Link>
          <Link to="/install" className="transition hover:text-brand">Install the app</Link>
        </div>

        <div className="flex flex-col items-start gap-[13px] text-xs text-[#3e5b47]">
          <h3 className="mb-[9px] mt-1 font-heading text-sm font-semibold text-ink">Get the app</h3>
          <p className="max-w-[290px] text-xs leading-[1.8] text-muted">Take your learning journey with you.</p>
          <a href="/" onClick={goToDownload} className="transition hover:text-brand">Download options <span>↗</span></a>
          <Link to="/install" className="transition hover:text-brand">iPhone install guide</Link>
          <Link to="/install#windows" className="transition hover:text-brand">Windows install guide</Link>
        </div>
      </Container>

      <Container className="flex justify-between border-t border-line py-5 text-[10px] text-[#6c8172] max-[680px]:flex-col max-[680px]:gap-3">
        <span>© {new Date().getFullYear()} ChallengeHub. All rights reserved.</span>
        <span className="flex items-center gap-4">
          <span>Learn. Compete. Grow.</span>
          <a href={DEVELOPER_SITE} className="transition hover:text-brand">Developer API</a>
          <Link to="/admin" className="transition hover:text-brand">Admin console</Link>
        </span>
      </Container>
    </footer>
  );
}
