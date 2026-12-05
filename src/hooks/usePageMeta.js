import { useEffect } from "react";

const SITE_URL = "https://challengehub.com.ng";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

const setMeta = (key, content, attribute = "name") => {
  if (!content) return;

  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
};

const setCanonical = (href) => {
  const existing = document.head.querySelector('link[rel="canonical"]');

  if (!href) {
    existing?.remove();
    return;
  }

  let link = existing;

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", href);
};

/**
 * Keeps the document title, canonical URL and social/SEO tags in sync with
 * the current page. The marketing site is a single-page app, so without this
 * every route would keep the homepage canonical and only the homepage would
 * be indexed properly.
 */
export default function usePageMeta({
  title,
  description,
  path = "/",
  canonical,
  image = DEFAULT_IMAGE,
  noindex = false,
  type = "website",
}) {
  useEffect(() => {
    const pageUrl = canonical || `${SITE_URL}${path}`;

    if (title) {
      document.title = title;
    }

    setMeta("description", description);
    setMeta(
      "robots",
      noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    setMeta(
      "googlebot",
      noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", type, "property");
    setMeta("og:url", pageUrl, "property");
    setMeta("og:image", image, "property");
    setMeta("og:image:alt", `${title || "ChallengeHub"} preview`, "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);

    setCanonical(noindex ? undefined : pageUrl);
  }, [canonical, description, image, noindex, path, title, type]);
}
