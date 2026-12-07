"use client";

import Reveal from "./Reveal";
import { REVIEWS } from "@/lib/content";

// Featured review — the most recent published review as a pull-quote with a
// link to the full piece, set in a soft panel beside the book cover
// (New Yorker-style feature). More reviews can be added to REVIEWS
// later and surfaced below the feature.
const FEATURED = REVIEWS[0];

export default function Reviews() {
  if (!FEATURED) return null;

  return (
    <section className="section reviews" id="reviews">
      <div className="wrap">
        <Reveal className="review-panel" selector=".r" stagger={0.12} y={24}>
          <figure className="review-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="review-img r"
              src="/assets/reviews/book-3d-light.png"
              width="640"
              height="900"
              alt="Lifeline book cover"
            />
          </figure>

          <div className="review-feature">
            <div className="eyebrow r">Reviews</div>
            <p className="review-quote r">{`“${FEATURED.quote}”`}</p>
            <div className="review-cite r">
              <span className="rc-name">{FEATURED.name}</span>
              {FEATURED.pub ? <span className="rc-pub">{FEATURED.pub}</span> : null}
            </div>
            <a
              className="review-link r"
              href={FEATURED.url}
              target="_blank"
              rel="noopener"
            >
              Read the full review <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
