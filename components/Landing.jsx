import Reveal from "./Reveal";
import LandingBrandTrack from "./LandingBrandTrack";
import { HARPER_URL, WSJ_REVIEW } from "@/lib/content";

// Homepage landing layer: the WSJ review, shown first. It sits in normal page
// flow directly above the Hero, so scrolling pushes it up and the clipping
// checkerboard follows straight behind it. The site's fixed LIFELINE wordmark
// starts at the top and travels down to its footer spot (LandingBrandTrack).
export default function Landing() {
  return (
    <section className="ld" aria-label="Wall Street Journal review">
      <Reveal className="ld-body" selector=".ld-r" stagger={0.12} y={18} delay={0.35}>
        <div className="ld-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ld-masthead ld-r"
            src={WSJ_REVIEW.logo}
            width="1200"
            height="103"
            alt="The Wall Street Journal"
          />
          <h1 className="ld-title ld-r">
            <span>{WSJ_REVIEW.headline[0]}</span> <span>{WSJ_REVIEW.headline[1]}</span>
          </h1>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="ld-clip ld-r"
          src={WSJ_REVIEW.clipping}
          width="1322"
          height="888"
          alt={WSJ_REVIEW.clippingAlt}
        />

        <div className="ld-foot ld-r">
          <div className="ld-ctas">
            <a className="ld-cta" href={HARPER_URL} target="_blank" rel="noopener" aria-label="Buy the book">
              <span className="ld-long">Buy the book</span>
              <span className="ld-short">Buy</span>
            </a>
            <span className="ld-sep" aria-hidden="true" />
            <a className="ld-cta" href={WSJ_REVIEW.url} target="_blank" rel="noopener" aria-label="Read the Review">
              <span className="ld-long">Read the Review</span>
              <span className="ld-short">Read</span>
            </a>
          </div>
        </div>
      </Reveal>
      <LandingBrandTrack />
    </section>
  );
}
