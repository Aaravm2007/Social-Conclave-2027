import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.jsx";
import LandingPage from "../features/landing/LandingPage.jsx";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Keep bookmarks from the earlier separate contact view working.
    if (window.location.hash === "#/contact") {
      window.history.replaceState(null, "", "#contact");
      document.getElementById("contact")?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <LandingPage />
      <Footer />
    </>
  );
}
