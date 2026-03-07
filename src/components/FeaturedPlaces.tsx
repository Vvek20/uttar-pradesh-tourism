"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { categories, categoryOrder } from "@/data/tourismData";
import { useLanguage } from "@/context/language";

const featured = categoryOrder.map((key) => ({ key, place: categories[key].places[0] }));

export function FeaturedPlaces() {
  const { language } = useLanguage();

  return (
    <section className="section container">
      <div className="section-title-wrap">
        <h2>{language === "hi" ? "प्रमुख स्थान" : "Featured Places"}</h2>
        <p>
          {language === "hi"
            ? "हर श्रेणी से चुने गए खास पर्यटन स्थल।"
            : "Handpicked destinations from every category."}
        </p>
      </div>
      <div className="place-grid">
        {featured.map(({ key, place }, index) => (
          <motion.article
            key={place.name}
            className="place-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <div className="image-wrap">
              <Image src={place.image} alt={place.name} fill sizes="(max-width:768px) 100vw, 33vw" />
            </div>
            <div className="place-body">
              <h3>{place.name[language]}</h3>
              <p className="location">{place.location[language]}</p>
              <p>{place.shortDescription[language]}</p>
              <Link href={`/${key}`} className="discover-link">
                {language === "hi" ? "और जानें -&gt;" : "DISCOVER MORE -&gt;"}
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
