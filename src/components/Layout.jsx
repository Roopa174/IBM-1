import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  const location = useLocation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [location.pathname]); 
  // ^ Runs again on every page change (IMPORTANT)

  return (
    <div className="min-h-screen bg-bg text-slate-50">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-10 pt-6">
        {children}
      </main>

      <Footer />
    </div>
  );
}
