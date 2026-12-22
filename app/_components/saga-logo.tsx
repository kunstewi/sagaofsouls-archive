export const SagaLogo = ({ inverted = false, size = "md", showTagline = true }) => {
  const dimensions =
    size === "sm"
      ? { w: 40, h: 42 }
      : size === "lg"
      ? { w: 68, h: 72 }
      : { w: 48, h: 52 };

  const ringStroke = inverted ? "#FFFFFF" : "#B81D2E";
  const innerBezel = inverted ? "#F7D9DC" : "#6E0F1A";
  const lensCore = inverted ? "#82111E" : "#FFFFFF";
  const sparkleFill = inverted ? "#FDE2E4" : "#D4AF37";

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <svg
        width={dimensions.w}
        height={dimensions.h}
        viewBox="0 0 120 125"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-500 group-hover:scale-105 shrink-0"
        aria-hidden="true"
      >
        {/* Left & Right Sparkles */}
        <path
          d="M36 10L38.5 17.5L46 20L38.5 22.5L36 30L33.5 22.5L26 20L33.5 17.5L36 10Z"
          fill={sparkleFill}
        />
        <path
          d="M89 40L90.8 45.2L96 47L90.8 48.8L89 54L87.2 48.8L82 47L87.2 45.2L89 40Z"
          fill={sparkleFill}
        />

        {/* Faceted Crimson Gemstone / Diamond */}
        <polygon points="48,18 72,18 82,26 38,26" fill={inverted ? "#FFC2C8" : "#F28B94"} />
        <polygon points="38,26 48,18 46,27 33,27" fill={inverted ? "#F43F5E" : "#9E1928"} />
        <polygon points="82,26 72,18 74,27 87,27" fill={inverted ? "#E11D48" : "#7A111D"} />
        <polygon points="48,18 72,18 74,27 46,27" fill={inverted ? "#FF4D62" : "#D92336"} />
        <polygon points="33,29 45,29 60,55" fill={inverted ? "#FB7185" : "#B81D2E"} />
        <polygon points="47,29 73,29 60,56" fill={inverted ? "#FF8FA3" : "#D92336"} />
        <polygon points="75,29 87,29 60,55" fill={inverted ? "#E11D48" : "#8E1522"} />

        {/* Ring Prong / Camera Top Neck */}
        <path
          d="M49 52L60 61L71 52L74 63H46L49 52Z"
          fill={ringStroke}
        />

        {/* Camera Body Frame */}
        <rect
          x="20"
          y="63"
          width="80"
          height="52"
          rx="14"
          stroke={ringStroke}
          strokeWidth="7.5"
          fill="none"
        />

        {/* Outer Lens Ring */}
        <circle
          cx="60"
          cy="89"
          r="29"
          fill={lensCore}
          stroke={ringStroke}
          strokeWidth="7.5"
        />

        {/* Inner Lens Bezel */}
        <circle
          cx="60"
          cy="89"
          r="22.5"
          stroke={innerBezel}
          strokeWidth="2.8"
          fill="none"
        />
      </svg>

      <div className="flex flex-col">
        <span
          style={{ fontFamily: "'Great Vibes', cursive" }}
          className={`text-2xl sm:text-3xl tracking-wide leading-none ${
            inverted ? "text-white" : "text-[#181112]"
          }`}
        >
          Saga Of Souls
        </span>
        {showTagline && <span
          className={`text-[9px] uppercase tracking-[0.28em] font-semibold mt-0.5 ${
            inverted ? "text-[#FDE2E4]" : "text-[#9E1928]"
          }`}
        >
          Fine Art Films &amp; Stills
        </span>}
      </div>
    </div>
  );
};

