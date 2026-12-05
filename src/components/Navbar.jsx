import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LogoImage from "./LogoImage.jsx";
import { Button, Container } from "./ui.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const close = () => setOpen(false);

  const goToDownload = (event) => {
    event.preventDefault();
    close();
    const scroll = () => document.getElementById("download")?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(scroll, 120);
    } else {
      scroll();
    }
  };

  const linkClass = ({ isActive }) =>
    `text-sm transition hover:text-brand ${isActive ? "text-brand" : "text-[#405b49]"}`;

  return (
    <header className="safe-top sticky top-0 z-20 border-b border-[#e2eee5] bg-white/95 backdrop-blur-[18px]">
      <Container className="flex h-[78px] items-center justify-between max-[680px]:h-[68px]">
        <Link className="inline-flex items-center gap-2.5 font-heading text-[21px] font-bold tracking-[-0.8px]" to="/" onClick={close}>
          <LogoImage className="h-[42px] w-[42px] shrink-0 rounded-full border border-line bg-white object-contain p-1" />
          <span>Challenge<span className="text-brand">Hub</span></span>
        </Link>

        <button
          className="hidden h-11 w-11 place-items-center text-ink max-[680px]:grid"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <div
          className={`flex items-center gap-[34px] max-[680px]:absolute max-[680px]:left-0 max-[680px]:right-0 max-[680px]:top-[68px] max-[680px]:flex-col max-[680px]:items-stretch max-[680px]:gap-[18px] max-[680px]:border-b max-[680px]:border-line max-[680px]:bg-white max-[680px]:px-[22px] max-[680px]:py-5 max-[680px]:shadow-lg ${open ? "max-[680px]:flex" : "max-[680px]:hidden"}`}
        >
          <NavLink to="/" end onClick={close} className={linkClass}>Home</NavLink>
          <NavLink to="/about" onClick={close} className={linkClass}>About Us</NavLink>
          <NavLink to="/contact" onClick={close} className={linkClass}>Contact Us</NavLink>
          <NavLink to="/support" onClick={close} className={linkClass}>Support</NavLink>
          <Button variant="small" href="/" onClick={goToDownload} className="max-[680px]:w-full">Download App <span>↗</span></Button>
        </div>
      </Container>
    </header>
  );
}
