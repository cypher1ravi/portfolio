"use client";

import { motion, useReducedMotion } from "framer-motion";

const SLEEVE = "#5a3a28";
const SLEEVE_DARK = "#4a2f20";
const SKIN = "#ae7a52";
const SHADE = "#946240";

// Elbow pivot in SVG viewBox coordinates
const ELBOW_X = 248;
const ELBOW_Y = 248;

/**
 * Cartoon avatar (public/images/avatar.svg, DiceBear "avataaars") with a
 * properly aligned waving arm. Upper arm blends seamlessly from the right
 * shoulder to the elbow; forearm, cuff, and anatomically correct left hand
 * (palm forward, thumb on the outer/viewer-right side) share a single local
 * coordinate axis and pivot together from the elbow.
 */
export default function WavingAvatar({ name }: { name: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative h-full w-full">
      <svg
        viewBox="12 -6 298 306"
        className="absolute inset-x-0 bottom-0 w-full"
        role="img"
        aria-label={`Cartoon avatar of ${name} waving hello`}
      >
        <image href="/images/avatar.svg" x="0" y="20" width="280" height="280" />

        {/* Upper arm, fixed — seamlessly joins the avatar's right shoulder to the elbow */}
        <path
          d={`M196 233 Q220 242 ${ELBOW_X - 9} ${ELBOW_Y - 12} A17 17 0 0 1 ${ELBOW_X + 13} ${ELBOW_Y + 11} Q238 274 236 298 L206 298 L192 262 Z`}
          fill={SLEEVE}
        />
        {/* Subtle fold crease where sleeve rises from the torso */}
        <path
          d="M226 282 Q220 266 221 252"
          stroke={SLEEVE_DARK}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.42"
          fill="none"
        />

        {/* Forearm + cuff + hand pivoting cleanly around the elbow */}
        <g>
          {!reduceMotion && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              dur="2.6s"
              begin="0.8s"
              repeatCount="indefinite"
              keyTimes="0;0.1;0.2;0.3;0.4;0.55;1"
              values={`0 ${ELBOW_X} ${ELBOW_Y};9 ${ELBOW_X} ${ELBOW_Y};-8 ${ELBOW_X} ${ELBOW_Y};9 ${ELBOW_X} ${ELBOW_Y};-5 ${ELBOW_X} ${ELBOW_Y};0 ${ELBOW_X} ${ELBOW_Y};0 ${ELBOW_X} ${ELBOW_Y}`}
              calcMode="spline"
              keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0 0 1 1"
            />
          )}

          {/* Local frame: origin at elbow, -Y points straight up the forearm axis */}
          <g transform={`translate(${ELBOW_X} ${ELBOW_Y}) rotate(5)`}>
            {/* Forearm sleeve (tapered from elbow to wrist) */}
            <path
              d="M-17 0 A17 17 0 0 0 17 0 L14.5 -52 L-14.5 -52 Z"
              fill={SLEEVE}
            />

            {/* Wrist & left hand (drawn behind cuff so it emerges cleanly) */}
            <g>
              {/* Wrist */}
              <rect x="-9.5" y="-68" width="19" height="18" rx="4" fill={SKIN} />

              {/* Palm */}
              <path
                d="M-16 -72 C-16 -84 -15.5 -91 -11 -91.5 L11 -91.5 C16 -90 17 -82 17 -72 C17 -62 11 -59 0 -59 C-11 -59 -16 -62 -16 -72 Z"
                fill={SKIN}
              />

              {/* Pinky (viewer's left / inner side) */}
              <rect
                x="-17.2"
                y="-104"
                width="6.8"
                height="21"
                rx="3.4"
                fill={SKIN}
                transform="rotate(-8 -13.8 -86)"
              />
              {/* Ring finger */}
              <rect
                x="-10.2"
                y="-115"
                width="7.2"
                height="29"
                rx="3.6"
                fill={SKIN}
                transform="rotate(-2.5 -6.6 -88)"
              />
              {/* Middle finger */}
              <rect
                x="-1.6"
                y="-119"
                width="7.5"
                height="33"
                rx="3.75"
                fill={SKIN}
                transform="rotate(1 2.2 -88)"
              />
              {/* Index finger */}
              <rect
                x="7.2"
                y="-114"
                width="7.2"
                height="28"
                rx="3.6"
                fill={SKIN}
                transform="rotate(6 10.8 -88)"
              />

              {/* Thumb (viewer's right / outer side — anatomically correct palm-forward left hand) */}
              <path
                d="M11.5 -72 C15.5 -76 20.5 -83 24.5 -88 C28 -92 33.5 -88 30 -82 C26 -74.5 20 -65 12 -61 Z"
                fill={SKIN}
              />

              {/* Subtle palm shadow creases */}
              <path
                d="M-6 -73 Q2 -76 11 -72"
                stroke={SHADE}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.45"
                fill="none"
              />
              <path
                d="M10.5 -65.5 Q10 -73.5 14 -78.5"
                stroke={SHADE}
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeOpacity="0.35"
                fill="none"
              />
            </g>

            {/* Ribbed sweater cuff, perfectly perpendicular to the forearm */}
            <rect
              x="-16"
              y="-57"
              width="32"
              height="9.5"
              rx="4.2"
              fill={SLEEVE_DARK}
            />
          </g>
        </g>
      </svg>

      {/* Speech bubble */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.4, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 1.1 }}
        className="absolute left-[11%] top-[15%] origin-bottom-right"
      >
        <div className="rounded-2xl rounded-br-sm bg-ink px-4 py-2 font-display text-xl font-semibold text-cream shadow-lg md:px-5 md:py-2.5 md:text-2xl">
          Hi<span className="text-orange-soft">!</span>
        </div>
      </motion.div>
    </div>
  );
}
