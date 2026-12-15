"use client";

import { useEffect } from "react";

const prompts = [
  { id: "after-studio", source: "Home page: after Integrated Marketing Studio" },
  { id: "at-ecosystem", source: "Home page: One ecosystem" },
];

export default function HomeScrollEnquiry() {
  useEffect(() => {
    const shown = new Set<string>();
    let lastScrollY = window.scrollY;
    for (const prompt of prompts) {
      const marker = document.getElementById(prompt.id);
      const threshold = prompt.id === "after-studio" ? 0 : window.innerHeight * 0.7;
      if (marker && marker.getBoundingClientRect().top <= threshold) shown.add(prompt.id);
    }

    const onScroll = () => {
      const movingDown = window.scrollY > lastScrollY;
      lastScrollY = window.scrollY;
      if (!movingDown || document.body.style.overflow === "hidden") return;

      for (const prompt of prompts) {
        if (shown.has(prompt.id)) continue;
        const marker = document.getElementById(prompt.id);
        const threshold = prompt.id === "after-studio" ? 0 : window.innerHeight * 0.7;
        if (!marker || marker.getBoundingClientRect().top > threshold) continue;

        shown.add(prompt.id);
        window.dispatchEvent(new CustomEvent("open-enquiry-popup", { detail: { source: prompt.source } }));
        break;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
