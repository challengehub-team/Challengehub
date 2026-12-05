import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ReleaseBanner from "./components/ReleaseBanner.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Install from "./pages/Install.jsx";
import Support from "./pages/Support.jsx";

// The admin console is large and private. Loading it separately keeps the
// public marketing pages fast for visitors who never open /admin.
const Admin = lazy(() => import("./pages/Admin.jsx"));

function AdminFallback() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f4f8f5]">
      <p className="text-xs font-semibold text-muted">Loading admin console…</p>
    </div>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function AdminScreen() {
  return (
    <Suspense fallback={<AdminFallback />}>
      <Admin />
    </Suspense>
  );
}

/** The marketing site keeps its normal navigation and footer. */
function MarketingRoutes() {
  const { pathname } = useLocation();
  const bare = pathname === "/admin" || pathname.startsWith("/admin/");

  // The admin console is a private, full-screen application. It must not show
  // the marketing navbar, release banner or footer.
  if (bare) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminScreen />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    );
  }

  return (
    <div className="overflow-hidden">
      <Navbar />
      <ReleaseBanner />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/install" element={<Install />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const hostname =
    typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";
  const isAdminHost = hostname.startsWith("admin.");
  const isSupportHost = hostname.startsWith("support.");

  // Dedicated subdomains render one focused application with their own
  // header and footer, so visitors never land on the marketing homepage.
  if (isAdminHost) {
    return (
      <BrowserRouter>
        <ScrollManager />
        <AdminScreen />
      </BrowserRouter>
    );
  }

  if (isSupportHost) {
    return (
      <BrowserRouter>
        <ScrollManager />
        <Support standalone />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <ScrollManager />
      <MarketingRoutes />
    </BrowserRouter>
  );
}
