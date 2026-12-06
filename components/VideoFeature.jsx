// Full-width black-and-white still from the Bush Institute conversation, with
// a single line of deck text and a "Watch" pill linking to the video.
export default function VideoFeature() {
  return (
    <section className="video-feature">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="vf-img"
        src="/assets/video/bush-feature.jpg"
        width="1500"
        height="1064"
        alt="President Bush and author John Donnelly at the George W. Bush Institute holding a Tanzanian cloth"
      />
      <div className="vf-shade" aria-hidden="true" />

      <div className="vf-text">
        <p className="vf-deck">
          President Bush and author John Donnelly reflect on PEPFAR&rsquo;s impact.
        </p>
        <a
          className="btn btn-sm vf-watch"
          href="https://youtu.be/JHZfIZxnBzE"
          target="_blank"
          rel="noopener"
        >
          Watch
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </section>
  );
}
