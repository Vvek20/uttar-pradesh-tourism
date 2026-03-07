"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/language";

export function Hero() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero">
      <header className={`hero-topbar ${isScrolled ? "scrolled" : ""}`}>
        <Link href="/" className="brand-pill">
          <span className="brand-emblem" aria-hidden>
            <span className="emblem-drum">🪘</span>
            <span className="emblem-arch">🏛️</span>
          </span>
          <span className="brand-copy">
            <span className="brand-title">{language === "hi" ? "अन्वेषण" : "EXPLORE"}</span>
            <span className="brand-sub">{language === "hi" ? "उत्तर प्रदेश" : "UTTAR PRADESH"}</span>
          </span>
        </Link>
        <Link href="/menu" className="header-burger" aria-label="Open menu">
          <span />
          <span />
        </Link>
      </header>

      <div className="overlay" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        <p className="editorial-badge">
          <span className="dot" /> {language === "hi" ? "भारत का हृदय स्थल" : "THE HEARTLAND OF INDIA"}
        </p>
        <h1>
          {language === "hi" ? "अन्वेषण" : "Explore"}{" "}
          <br />
          <span>{language === "hi" ? "उत्तर प्रदेश" : "Uttar Pradesh"}</span>
        </h1>
      </motion.div>
    </section>
  );
}
