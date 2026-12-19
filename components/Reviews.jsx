"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { REVIEWS } from "@/lib/content";

// Reviews — one review at a time as a pull-quote with a link to the full
// piece, set in a soft panel beside the book cover (New Yorker-style feature).
// With more than one review, dots underneath page between them. All reviews
// share one grid cell, so the panel keeps the height of the longest and
// doesn't jump when the quote changes.
export default function Reviews() {
  const [active, setActive] = useState(0);
  if (!REVIEWS.length) return null;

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

            <div className="review-slides r">
              {REVIEWS.map((review, i) => (
                <div
                  key={review.url}
                  className={`review-slide${i === active ? " is-active" : ""}`}
                  aria-hidden={i !== active}
                >
                  <p className="review-quote">{`“${review.quote}”`}</p>
                  <div className="review-cite">
                    <span className="rc-name">{review.name}</span>
                    {review.pub ? <span className="rc-pub">{review.pub}</span> : null}
                  </div>
                  <a
                    className="review-link"
                    href={review.url}
                    target="_blank"
                    rel="noopener"
                    tabIndex={i === active ? undefined : -1}
                  >
                    Read the full review <span aria-hidden="true">→</span>
                  </a>
                </div>
              ))}
            </div>

            {REVIEWS.length > 1 ? (
              <div className="review-dots r">
                {REVIEWS.map((review, i) => (
                  <button
                    key={review.url}
                    type="button"
                    className={i === active ? "active" : ""}
                    aria-label={`Show review ${i + 1} of ${REVIEWS.length}: ${review.name}`}
                    aria-current={i === active}
                    onClick={() => setActive(i)}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
