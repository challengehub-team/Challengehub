import { SITE_LOGO } from "../config.js";

/** One shared source for the ChallengeHub logo in public/. */
export default function LogoImage({ src = SITE_LOGO, className = "" }) {
  const file = src || SITE_LOGO;
  return <img className={className} src={`${import.meta.env.BASE_URL}${file}`} alt="ChallengeHub logo" />;
}
