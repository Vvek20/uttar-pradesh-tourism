"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { categories, categoryOrder } from "@/data/tourismData";
import { useLanguage } from "@/context/language";

export function QuickNav() {
  const { language } = useLanguage();

  return (
    <section className="section container quick-nav-wrap">
      <div className="section-title-wrap">
        <h2>{language === "hi" ? "रुचि के अनुसार खोजें" : "Discover By Interest"}</h2>
      </div>
      <motion.div
        className="quick-nav"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        {categoryOrder.map((key, index) => (
          <Link key={key} href={`/${key}`} className="quick-item">
            <span>{String(index + 1).padStart(2, "0")}</span>
            {categories[key].label[language]}
          </Link>
        ))}
      </motion.div>
      <div className="watermark">{language === "hi" ? "उत्तर प्रदेश" : "UTTAR PRADESH"}</div>
    </section>
  );
}
