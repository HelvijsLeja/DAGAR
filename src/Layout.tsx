import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { LanguageProvider, useLanguage } from "./LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return; // ļauj pārlūkam ritināt uz enkuru (#about u.c.)
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a href="#main" className="skip-link">
      {lang === "lv" ? "Pāriet uz saturu" : "Skip to content"}
    </a>
  );
}

export default function Layout() {
  return (
    <LanguageProvider>
      <ScrollToTop />
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
