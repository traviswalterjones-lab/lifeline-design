"use client";

import { useEffect, useRef } from "react";
import { FEATURE_VIDEO } from "@/lib/content";

// Full-screen YouTube embed on a black ground, right after the purple promo.
// The player keeps its 16:9 shape and is as large as fits below the header;
// the section is exactly the player's height (no black bands).
// youtube-nocookie keeps tracking cookies off until the visitor presses play.
// data-hide-brand fades the floating LIFELINE wordmark while over the video.
//
// Direct link: /#videogwb (and /video, which redirects there — next.config.mjs).
// The checkerboard curtain above is sized after load, which pushes this section
// down, so the browser's own jump lands too early; once the layout settles we
// jump again.
export default function VideoEmbed() {
  const ref = useRef(null);
  const src = `https://www.youtube-nocookie.com/embed/${FEATURE_VIDEO.id}?rel=0&modestbranding=1&playsinline=1`;

  useEffect(() => {
    // #video is the older link — still honoured so anything already shared works.
    if (!["#videogwb", "#video"].includes(window.location.hash)) return;
    // Stop short by the sticky header's height (66px) so it doesn't cover
    // the top of the player.
    const headerGap = 66;
    const jump = () => {
      const top = ref.current?.getBoundingClientRect().top + window.scrollY - headerGap;
      if (top >= 0) window.scrollTo({ top, behavior: "instant" });
    };
    const timers = [150, 500, 1200].map((ms) => setTimeout(jump, ms));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      className="video-embed"
      id="videogwb"
      ref={ref}
      data-hide-brand
      aria-label={FEATURE_VIDEO.title}
    >
      <div className="ve-frame">
        <iframe
          src={src}
          title={FEATURE_VIDEO.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}
