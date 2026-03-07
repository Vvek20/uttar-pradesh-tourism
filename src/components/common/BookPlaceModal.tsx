"use client";

import { FormEvent, useEffect, useState } from "react";

type BookPlaceModalProps = {
  open: boolean;
  placeName: string;
  language: "en" | "hi";
  onClose: () => void;
};

export function BookPlaceModal({ open, placeName, language, onClose }: BookPlaceModalProps) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
    }
  }, [open]);

  if (!open) return null;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="booking-overlay" role="dialog" aria-modal="true">
      <div className="booking-modal">
        <button className="booking-close" onClick={onClose} aria-label="Close">
          �
        </button>
        <h3>{language === "hi" ? "????? ??????" : "Place Booking"}</h3>
        <p>
          {language === "hi" ? "????? ?????:" : "Selected place:"} <strong>{placeName}</strong>
        </p>

        {submitted ? (
          <div className="booking-success">
            {language === "hi"
              ? "?????? ?????? ??? ???? ??? ??? ?? ???? ?????? ???????"
              : "Booking request submitted. We will contact you soon."}
          </div>
        ) : (
          <form className="booking-form" onSubmit={onSubmit}>
            <input required placeholder={language === "hi" ? "???? ???" : "Full name"} />
            <input type="email" required placeholder={language === "hi" ? "????" : "Email"} />
            <input type="date" required />
            <input type="number" min={1} defaultValue={2} required />
            <button type="submit" className="book-btn">
              {language === "hi" ? "?????? ?????" : "Submit Booking"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
