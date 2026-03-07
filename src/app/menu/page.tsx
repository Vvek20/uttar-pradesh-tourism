"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language";

export default function MenuPage() {
  const { language, toggleLanguage } = useLanguage();

  const menuItems =
    language === "hi"
      ? [
          { label: "हमारे बारे में", href: "/" },
          { label: "समुद्र तट", href: "/beaches" },
          { label: "हिल स्टेशन", href: "/hill-stations" },
          { label: "किले", href: "/forts" },
          { label: "वन्यजीव", href: "/wildlife" },
          { label: "धार्मिक", href: "/religious" },
          { label: "संस्कृति", href: "/culture" },
          { label: "संपर्क करें", href: "/" }
        ]
      : [
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Beaches", href: "/beaches" },
          { label: "Hill Stations", href: "/hill-stations" },
          { label: "Forts", href: "/forts" },
          { label: "Wildlife", href: "/wildlife" },
          { label: "Religious", href: "/religious" },
          { label: "Culture", href: "/culture" },
          { label: "Contact Us", href: "/" }
        ];

  return (
    <main className="menu-page">
      <header className="menu-header">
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
        <Link href="/" className="menu-close" aria-label={language === "hi" ? "बंद करें" : "Close menu"}>
          <span />
          <span />
        </Link>
      </header>

      <section className="menu-body container">
        <div className="menu-watermark">{language === "hi" ? "उत्तर प्रदेश" : "UTTAR PRADESH"}</div>
        <nav className="menu-simple-list" aria-label="Main menu">
          {menuItems.map((item, index) => (
            <Link href={item.href} className="menu-simple-item" key={item.label}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <button className="menu-vertical menu-lang-btn" onClick={toggleLanguage}>
          {language === "en" ? "हिंदी" : "English"}
        </button>
      </section>
    </main>
  );
}
