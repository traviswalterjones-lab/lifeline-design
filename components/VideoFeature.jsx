// Full-bleed still from the Bush Institute conversation; the whole image links
// to the video on YouTube, with a frosted play button centred on top.
export default function VideoFeature() {
  return (
    <section className="video-feature">
      <a
        className="vf-link"
        href="https://youtu.be/JHZfIZxnBzE"
        target="_blank"
        rel="noopener"
        aria-label="Watch: President Bush and author John Donnelly reflect on PEPFAR's impact"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="vf-img"
          src="/assets/video/bush-donnelly-2x.jpg"
          width="2560"
          height="1440"
          alt="President Bush and author John Donnelly at the George W. Bush Institute holding a Tanzanian cloth"
        />
        <span className="vf-play" aria-hidden="true">
          <svg
            viewBox="385 355 240 270"
            fill="none"
            stroke="#4a2a8c"
            strokeWidth="14"
            strokeLinejoin="round"
          >
            <path d="M408 377 L600 492 L408 608 Z" />
          </svg>
        </span>
      </a>
    </section>
  );
}
