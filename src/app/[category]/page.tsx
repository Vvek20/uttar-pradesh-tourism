"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { categories, type CategoryKey } from "@/data/tourismData";
import { useLanguage } from "@/context/language";
import { PlaceCard } from "@/components/common/PlaceCard";
import { BookPlaceModal } from "@/components/common/BookPlaceModal";

type ViewMode = "timeline" | "grid" | "list" | "atlas";

export default function CategoryPage() {
  const params = useParams<{ category: string }>();
  const { language } = useLanguage();
  const [query, setQuery] = useState("");
  const [view, setView] = useState<ViewMode>("timeline");
  const [isScrolled, setIsScrolled] = useState(false);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [activeNodes, setActiveNodes] = useState<number[]>([]);
  const [bookingPlace, setBookingPlace] = useState("");
  const [bookingOpen, setBookingOpen] = useState(false);

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const key = params.category as CategoryKey;
  const category = categories[key];

  const filteredPlaces = useMemo(() => {
    const places = category?.places ?? [];
    const q = query.trim().toLowerCase();
    if (!q) return places;
    return places.filter((place) => {
      const searchable = `${place.name[language]} ${place.location[language]} ${place.shortDescription[language]}`;
      return searchable.toLowerCase().includes(q);
    });
  }, [category, query, language]);

  const viewLabels =
    language === "hi"
      ? {
          timeline: "????????",
          grid: "?????",
          list: "????",
          atlas: "????"
        }
      : {
          timeline: "TIMELINE",
          grid: "GRID",
          list: "LIST",
          atlas: "ATLAS"
        };

  useEffect(() => {
    if (!category) return;

    const onScroll = () => {
      setIsScrolled(window.scrollY > 90);

      const wrap = timelineRef.current;
      if (!wrap || view !== "timeline") return;

      const rect = wrap.getBoundingClientRect();
      const start = window.innerHeight * 0.2;
      const end = window.innerHeight * 0.85;
      const total = rect.height + end - start;
      const passed = end - rect.top;
      const progress = Math.min(1, Math.max(0, passed / total));
      setTimelineProgress(progress);

      const active: number[] = [];
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.72) {
          active.push(idx);
        }
      });
      setActiveNodes(active);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [category, view, filteredPlaces.length]);

  if (!category) {
    return (
      <main className="category-page container">
        <p>{language === "hi" ? "??" : "Category not found."}</p>
      </main>
    );
  }

  const openBooking = (placeName: string) => {
    setBookingPlace(placeName);
    setBookingOpen(true);
  };

  const closeBooking = () => {
    setBookingOpen(false);
    setBookingPlace("");
  };

  return (
    <main className="category-page">
      <section
        className="category-hero"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(12, 18, 26, 0.42), rgba(12, 18, 26, 0.66)), url(${category.places[0].image})`
        }}
      >
        <header className={`hero-topbar category-fixed-topbar ${isScrolled ? "scrolled" : ""}`}>
          <Link href="/" className="brand-pill">
            <span className="brand-emblem" aria-hidden>
              <span className="emblem-drum">??</span>
              <span className="emblem-arch">???</span>
            </span>
            <span className="brand-copy">
              <span className="brand-title">{language === "hi" ? "???????" : "EXPLORE"}</span>
              <span className="brand-sub">{language === "hi" ? "????? ??????" : "UTTAR PRADESH"}</span>
            </span>
          </Link>
          <Link href="/menu" className="header-burger" aria-label="Open menu">
            <span />
            <span />
          </Link>
        </header>

        <div className="category-hero-content container">
          <p className="editorial-badge">
            <span className="dot" /> {language === "hi" ? "?????? ????" : "HERITAGE GUIDE"}
          </p>
          <h1>{category.label[language]}</h1>

          <div className="category-controls">
            <div className="search-pill">
              <span>??</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={language === "hi" ? "????? ?????..." : "Find a destination..."}
              />
            </div>
            <div className="view-switch">
              {(["timeline", "grid", "list", "atlas"] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  className={`view-btn ${view === mode ? "active" : ""}`}
                  onClick={() => setView(mode)}
                >
                  {viewLabels[mode]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="category-content container">
        {view === "timeline" && (
          <div
            className="timeline-wrap"
            ref={timelineRef}
            style={{ ["--timeline-progress" as string]: `${timelineProgress * 100}%` }}
          >
            {filteredPlaces.map((place, index) => (
              <article
                className={`timeline-item ${index % 2 ? "right" : "left"} ${
                  activeNodes.includes(index) ? "active" : ""
                }`}
                key={place.name.en}
                ref={(el) => (itemRefs.current[index] = el)}
              >
                <span className={`timeline-dot ${activeNodes.includes(index) ? "active" : ""}`} />
                <PlaceCard
                  variant="timeline"
                  title={place.name[language]}
                  location={place.location[language]}
                  description={place.shortDescription[language]}
                  image={place.image}
                  language={language}
                  onBook={() => openBooking(place.name[language])}
                />
              </article>
            ))}
          </div>
        )}

        {view === "grid" && (
          <div className="grid-showcase">
            {filteredPlaces.map((place) => (
              <PlaceCard
                key={place.name.en}
                variant="grid"
                title={place.name[language]}
                location={place.location[language]}
                description={place.shortDescription[language]}
                image={place.image}
                language={language}
                onBook={() => openBooking(place.name[language])}
              />
            ))}
          </div>
        )}

        {view === "list" && (
          <div className="list-wrap">
            {filteredPlaces.map((place) => (
              <PlaceCard
                key={place.name.en}
                variant="list"
                title={place.name[language]}
                location={place.location[language]}
                description={place.shortDescription[language]}
                image={place.image}
                language={language}
                onBook={() => openBooking(place.name[language])}
              />
            ))}
          </div>
        )}

        {view === "atlas" && (
          <div className="atlas-wrap">
            <div className="atlas-map">
              <div className="atlas-weather">
                <span>??</span>
                <div>
                  <strong>22�C</strong>
                  <small>{language === "hi" ? "???????????" : "FORECAST"}</small>
                </div>
              </div>
              {filteredPlaces.map((place, i) => (
                <span
                  key={place.name.en}
                  className="atlas-dot"
                  style={{
                    top: `${18 + ((i * 13) % 66)}%`,
                    left: `${14 + ((i * 17) % 72)}%`
                  }}
                />
              ))}
              <button className="atlas-send-btn" aria-label="send">
                ?
              </button>
            </div>
            <div className="atlas-list">
              {filteredPlaces.map((place, i) => (
                <div key={place.name.en} className="atlas-pin">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{place.name[language]}</strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <BookPlaceModal
        open={bookingOpen}
        placeName={bookingPlace}
        language={language}
        onClose={closeBooking}
      />
    </main>
  );
}
