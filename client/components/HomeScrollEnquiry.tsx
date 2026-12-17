"use client";

import { useEffect } from "react";

const prompt = { id: "after-studio", source: "Home page: MD Desk" };

export default function HomeScrollEnquiry() {
  useEffect(() => {
    let shown = false;
    let lastScrollY = window.scrollY;
    const marker = document.getElementById(prompt.id);
    if (marker && marker.getBoundingClientRect().top <= 0) shown = true;

    const onScroll = () => {
      const movingDown = window.scrollY > lastScrollY;
      lastScrollY = window.scrollY;
      if (!movingDown || shown || document.body.style.overflow === "hidden") return;
      if (!marker || marker.getBoundingClientRect().top > 0) return;

      shown = true;
      window.dispatchEvent(new CustomEvent("open-enquiry-popup", { detail: { source: prompt.source } }));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
