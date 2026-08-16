import portrait from "../photo1.jpeg";

export default function HeroPortrait() {
  return (
    <figure className="hero-portrait mx-auto w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[560px]">
      <span className="hero-glow" aria-hidden />
      <svg className="hero-splash" viewBox="0 0 500 360" aria-hidden>
        <defs>
          <linearGradient id="splash-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="50%" stopColor="#7621B0" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
          <filter id="splash-rough" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <path
          filter="url(#splash-rough)"
          fill="url(#splash-grad)"
          d="M8 168 C 20 70 90 28 170 48 C 250 12 330 36 420 88 C 490 128 508 188 460 230 C 400 286 300 268 210 278 C 110 290 20 240 8 168 Z"
        />
        <ellipse
          filter="url(#splash-rough)"
          fill="#B600A8"
          cx="70"
          cy="200"
          rx="88"
          ry="70"
          opacity="0.85"
        />
        <ellipse
          filter="url(#splash-rough)"
          fill="#BE4C00"
          cx="430"
          cy="150"
          rx="92"
          ry="74"
          opacity="0.8"
        />
      </svg>

      <div className="hero-photo-frame">
        <span className="hero-corner hero-corner-tl" aria-hidden />
        <span className="hero-corner hero-corner-tr" aria-hidden />
        <span className="hero-corner hero-corner-bl" aria-hidden />
        <span className="hero-corner hero-corner-br" aria-hidden />
        <img src={portrait} alt="Purnima Sahoo" className="hero-photo" />
      </div>
    </figure>
  );
}
