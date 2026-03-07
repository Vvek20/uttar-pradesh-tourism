"use client";

import Image from "next/image";
import Link from "next/link";

type PlaceCardVariant = "timeline" | "grid" | "list";

type PlaceCardProps = {
  variant: PlaceCardVariant;
  title: string;
  location: string;
  description: string;
  image: string;
  onBook: () => void;
  language: "en" | "hi";
};

export function PlaceCard({
  variant,
  title,
  location,
  description,
  image,
  onBook,
  language
}: PlaceCardProps) {
  if (variant === "grid") {
    return (
      <article className="grid-showcase-card">
        <div className="grid-showcase-image">
          <Image src={image} alt={title} fill sizes="(max-width:768px) 100vw, 33vw" />
        </div>
        <div className="grid-showcase-overlay">
          <div className="grid-card-actions">
            <button type="button" aria-label="like">
              ♡
            </button>
            <button type="button" aria-label="share">
              ↗
            </button>
          </div>
          <div className="grid-card-bottom">
            <h3>{title}</h3>
            <div className="grid-hover-content">
              <p>{description}</p>
              <div className="grid-card-cta">
                <Link href="#" className="grid-details-btn">
                  {language === "hi" ? "\u0917\u093E\u0907\u0921 \u0926\u0947\u0916\u0947\u0902" : "EXPLORE GUIDE"}
                </Link>
                <button type="button" className="book-btn" onClick={onBook}>
                  {language === "hi" ? "\u092C\u0941\u0915 \u0915\u0930\u0947\u0902" : "BOOK"}
                </button>
              </div>
            </div>
            <span className="grid-card-accent" />
          </div>
        </div>
      </article>
    );
  }

  if (variant === "list") {
    return (
      <article className="list-item">
        <div className="list-thumb">
          <Image src={image} alt={title} fill sizes="180px" />
        </div>
        <div className="list-body">
          <h3>{title}</h3>
          <p className="location">{location}</p>
          <p>{description}</p>
        </div>
        <div className="list-cta">
          <Link href="#" className="list-view-btn">
            {language === "hi" ? "\u0926\u0947\u0916\u0947\u0902" : "VIEW"}
          </Link>
          <button type="button" className="book-btn small" onClick={onBook}>
            {language === "hi" ? "\u092C\u0941\u0915 \u0915\u0930\u0947\u0902" : "BOOK"}
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="grid-showcase-card timeline-showcase-card">
      <div className="grid-showcase-image">
        <Image src={image} alt={title} fill sizes="(max-width:768px) 100vw, 45vw" />
      </div>
      <div className="grid-showcase-overlay">
        <div className="grid-card-actions">
          <button type="button" aria-label="like">
            ♡
          </button>
          <button type="button" aria-label="share">
            ↗
          </button>
        </div>
        <div className="grid-card-bottom">
          <h3>{title}</h3>
          <div className="grid-hover-content">
            <p>{description}</p>
            <div className="grid-card-cta">
              <Link href="#" className="grid-details-btn">
                {language === "hi" ? "\u0917\u093E\u0907\u0921 \u0926\u0947\u0916\u0947\u0902" : "EXPLORE GUIDE"}
              </Link>
              <button type="button" className="book-btn" onClick={onBook}>
                {language === "hi" ? "\u092C\u0941\u0915 \u0915\u0930\u0947\u0902" : "BOOK"}
              </button>
            </div>
          </div>
          <span className="grid-card-accent" />
        </div>
      </div>
    </article>
  );
}
