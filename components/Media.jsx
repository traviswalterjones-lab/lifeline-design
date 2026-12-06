"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { MEDIA } from "@/lib/content";

// Small badge in the image corner, picked from the item's call to action.
function MediaIcon({ cta }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  if (cta === "Watch") {
    return (
      <svg {...common}>
        <path d="M8 5.5v13l10.5-6.5z" />
      </svg>
    );
  }
  if (cta === "Read") {
    return (
      <svg {...common}>
        <path d="M6 3.5h8.5L18 7v13.5H6z" />
        <path d="M9 11h6M9 14.5h6M9 18h4" />
      </svg>
    );
  }
  // Listen (podcasts)
  return (
    <svg {...common}>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <rect x="4" y="14" width="4" height="6" rx="1.5" />
      <rect x="16" y="14" width="4" height="6" rx="1.5" />
    </svg>
  );
}

export default function Media() {
  const trackRef = useRef(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  // One "page" = as many whole cards as fit between the side margins.
  const pageWidth = (track) => {
    const cs = getComputedStyle(track);
    const visible =
      track.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const card = track.querySelector(".media-card");
    if (!card) return visible;
    const gap = parseFloat(getComputedStyle(card.parentElement).columnGap) || 0;
    const step = card.offsetWidth + gap;
    return Math.max(1, Math.floor((visible + gap) / step)) * step;
  };

  // Work out how many pages of cards there are and which one is showing.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const step = pageWidth(track);
      const extra = track.scrollWidth - track.clientWidth;
      const count = extra > 4 ? Math.ceil(extra / step) + 1 : 1;
      setPages(count);
      const atEnd = track.scrollLeft >= extra - 4;
      setPage(atEnd ? count - 1 : Math.round(track.scrollLeft / step));
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goTo = (i) => {
    const track = trackRef.current;
    track.scrollTo({ left: i * pageWidth(track), behavior: "smooth" });
  };

  return (
    <section className="section media" id="media">
      <div className="wrap">
        <Reveal as="div" className="sec-head media-head" y={16}>
          <h2>In the news</h2>
        </Reveal>
      </div>

      <div className="media-track" ref={trackRef}>
        <Reveal className="media-rail" selector=".media-card" stagger={0.08} y={22}>
          {MEDIA.map((m) => (
            <a
              className="media-card"
              key={m.url}
              href={m.url}
              target="_blank"
              rel="noopener"
            >
              <div
                className="media-img"
                style={m.imageBg ? { background: m.imageBg } : undefined}
              >
                {m.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.image}
                    alt=""
                    loading="lazy"
                    style={{
                      objectFit: m.imageFit || "cover",
                      objectPosition: m.imagePosition || "center",
                    }}
                  />
                ) : null}
                <span className="media-badge" aria-hidden="true">
                  <MediaIcon cta={m.cta} />
                </span>
              </div>
              <div className="media-kind">{m.kind}</div>
              <div className="media-title">{m.title}</div>
              {m.desc ? <div className="media-desc">{m.desc}</div> : null}
              <div className="media-cta">
                {m.cta} <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </Reveal>
      </div>

      {pages > 1 ? (
        <div className="media-dots">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              className={i === page ? "active" : ""}
              aria-label={`Show page ${i + 1} of ${pages}`}
              aria-current={i === page ? "true" : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
