"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Hero() {
  const [isScrolled, setIsScrolled] = useState(false);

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
          <span className="brand-title">Explore</span>
          <span className="brand-sub">Uttar Pradesh</span>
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
        <p className="tag">THE HEARTLAND OF INDIA</p>
        <h1>
          Explore <span>Uttar Pradesh</span>
        </h1>
      </motion.div>
    </section>
  );
}
