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

// ---------------------------------------------------------------------------
// Download + contact details (replace the placeholders when available).
export const GOOGLE_PLAY_URL = "";
// iOS uses TestFlight, not the App Store. Paste your TestFlight invite link here.
export const TESTFLIGHT_URL = "";
export const CONTACT_EMAIL = "challengehubcompany@gmail.com";

// DIRECT EMAIL DELIVERY — primary: your challengehub-monolith backend service.
// Set VITE_CONTACT_API_URL in .env (see .env.example). The default below is the
// deployed Render endpoint; the backend sends with its own RESEND_API_KEY.
export const CONTACT_API_URL =
  import.meta.env.VITE_CONTACT_API_URL ||
  "https://monolith-ms79.onrender.com/api/v1/contact/contact";

// Fallback while the backend URL is not set: FormSubmit.co needs only CONTACT_EMAIL.
// The first submission sends a one-time activation email; click it to enable delivery.
export const USE_EMAIL_FALLBACK = true;

export const SOCIAL_LINKS = {
  facebook: "",
  instagram: "",
  x: "",
  linkedin: "",
  youtube: "",
  whatsapp: "",
};
