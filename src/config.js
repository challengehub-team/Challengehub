// ---------------------------------------------------------------------------
// EASY EDITS
// ---------------------------------------------------------------------------

// SITE LOGO — used in the navbar, footer, hero and page headers.
// Put your logo image inside the `public/` folder, then put its file name here.
// Example: SITE_LOGO = "my-logo.png"  (file: public/my-logo.png)
export const SITE_LOGO = "challengehub-logo.jpg";

// Use "" to hide the hero logo only, or keep it the same as SITE_LOGO.
export const HERO_LOGO = SITE_LOGO;

// HERO BUTTON LINK
// Leave empty ("") and the main hero button scrolls to the download section.
// Or paste a full link, e.g. "https://your-link-here.com".
export const HERO_CTA_URL = "";

// PRACTICE QUESTION CLAIM — shown in the hero, counter section and feature card.
export const QUESTION_BANK_COUNT = 100000;
export const QUESTION_BANK_TOTAL = `${QUESTION_BANK_COUNT.toLocaleString("en-US")}+`;
export const SUPPORTED_EXAMS = ["JAMB", "NECO", "WAEC", "Post-UTME"];

// ---------------------------------------------------------------------------
// Download + contact details (replace the placeholders when available).
// ANDROID APK — hosted at public/challengehub.apk. Set to "" to hide the button.
export const APK_DOWNLOAD_URL = "/challengehub.apk";

// GOOGLE PLAY — leave empty until the Play Store listing is live.
export const GOOGLE_PLAY_URL = "";

// iPHONE / iPAD — ChallengeHub runs as an installable PWA. No App Store,
// TestFlight or Apple developer account is needed. The bundle is built into
// public/app and served from /app/.
export const IOS_PWA_URL = "/app/";
export const DEVELOPER_SITE = "https://developer.challengehub.com.ng";
export const CONTACT_EMAIL = "challengehubcompany@gmail.com";

// WHATSAPP COMMUNITY — invite links.
// The community section appears automatically once either link is set.
export const WHATSAPP_COMMUNITY_URL =
  "https://chat.whatsapp.com/Ez7NZKRz2LsCQmdUyuAUtL";
export const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029VbCl0vT5fM5WHacrHD0P";

// CONTACT FORM DELIVERY — proxied through the website so the backend
// hostname is not exposed in the browser bundle.
export const CONTACT_API_URL = "/api/v1/contact/contact";

export const SOCIAL_LINKS = {
  facebook: "",
  instagram: "",
  x: "",
  linkedin: "",
  youtube: "",
  whatsapp: WHATSAPP_COMMUNITY_URL,
};
