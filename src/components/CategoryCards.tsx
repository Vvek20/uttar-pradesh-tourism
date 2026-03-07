"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { CSSProperties } from "react";
import { categories, categoryOrder } from "@/data/tourismData";
import { useLanguage } from "@/context/language";

const cardTheme: Record<string, { accent: string; cardBg: string; badgeBg: string }> = {
  beaches: { accent: "#1699e6", cardBg: "#eaf4fb", badgeBg: "#d6eaf7" },
  "hill-stations": { accent: "#47ab57", cardBg: "#edf5ef", badgeBg: "#dce9de" },
  forts: { accent: "#7f5a4c", cardBg: "#f4efef", badgeBg: "#e6e2e2" },
  wildlife: { accent: "#f39a07", cardBg: "#f8f2e6", badgeBg: "#f1e8d8" },
  religious: { accent: "#e91e63", cardBg: "#f8edf3", badgeBg: "#efdfe8" },
  culture: { accent: "#673ab7", cardBg: "#f1eef9", badgeBg: "#e3def2" }
};

export function CategoryCards() {
  const { language } = useLanguage();

  return (
    <section className="section container adventure-section">
      <div className="section-title-wrap adventure-title-wrap">
        <h2 className="adventure-title">
          {language === "hi" ? "अपना रोमांच चुनें" : "Choose Your Adventure"}
        </h2>
      </div>
      <div className="stats-grid">
        {categoryOrder.map((key, index) => {
          const category = categories[key];
          const theme = cardTheme[key];
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
            >
              <Link
                href={`/${key}`}
                className="stat-card adventure-card"
                style={
                  {
                    "--accent": theme.accent,
                    "--card-bg": theme.cardBg,
                    "--badge-bg": theme.badgeBg
                  } as CSSProperties
                }
              >
                <div className="icon-box">{category.icon}</div>
                <h3>{category.count}</h3>
                <p className="muted">{language === "hi" ? "स्थान" : "PLACES"}</p>
                <h4>{category.label[language]}</h4>
                <p className="updated">{category.updatedOn[language]}</p>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
