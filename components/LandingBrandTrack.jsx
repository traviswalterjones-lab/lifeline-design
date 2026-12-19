"use client";

import { useEffect } from "react";

// Moves the site's fixed LIFELINE wordmark (FixedBrand2) for the landing layer:
// it starts in the header position (top centre) and travels down with the
// scroll, landing in its usual footer position just as the clipping
// checkerboard arrives. Works by setting one CSS variable (--ld-brand-y) that
// the landing styles feed into the wordmark's `translate`; FixedBrand2 itself
// is untouched. Renders nothing.
export default function LandingBrandTrack({ landingSelector = ".ld" }) {
  useEffect(() => {
    const root = document.documentElement;
    const landing = document.querySelector(landingSelector);
    const brand = document.querySelector(".fixed-brand");
    if (!landing || !brand) return;

    root.classList.add("has-landing");
    let raf = null;

    const update = () => {
      raf = null;
      const vh = window.innerHeight;
      // offsetTop/offsetHeight ignore transforms, so this is the footer spot
      const footerTop = brand.offsetTop;
      const gap = vh - (footerTop + brand.offsetHeight); // footer gap from bottom
      const travel = gap - footerTop; // negative: distance up to the header spot

      // Finish when the checkerboard's top edge reaches the bottom of the
      // screen; on short landings give it at least half a screen of scroll.
      const end = Math.max(landing.offsetHeight - vh, vh * 0.5);
      const p = Math.min(Math.max(window.scrollY / end, 0), 1);
      root.style.setProperty("--ld-brand-y", `${travel * (1 - p)}px`);
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.classList.remove("has-landing");
      root.style.removeProperty("--ld-brand-y");
    };
  }, [landingSelector]);

  return null;
}
