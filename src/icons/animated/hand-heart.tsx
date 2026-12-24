import { type SVGProps, useId } from 'react'

export interface HandHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mending a broken heart: the heart in the palm cracks in two and falls open; the hand lifts it up and presses the
// halves together, and whole again it beats, solid, twice.
const css = `
.la-hand-heart .la-hand-heart__fx-left, .la-hand-heart .la-hand-heart__fx-right { transform-box: view-box; transform-origin: 16px 12.5px; }
.la-hand-heart .la-hand-heart__heart, .la-hand-heart .la-hand-heart__fx-whole { transform-box: view-box; transform-origin: 16px 8.2px; }
.la-hand-heart .la-hand-heart__fx-left { opacity: 0; }
.la-hand-heart .la-hand-heart__fx-right { opacity: 0; }
.la-hand-heart .la-hand-heart__fx-whole { opacity: 0; }
.la-hand-heart:hover .la-hand-heart__fx-left, .la-hand-heart.la-on .la-hand-heart__fx-left { animation: la-hand-heart-left 1.35s both, la-hand-heart-left-show 1.35s both; }
.la-hand-heart:hover .la-hand-heart__fx-right, .la-hand-heart.la-on .la-hand-heart__fx-right { animation: la-hand-heart-right 1.35s both, la-hand-heart-right-show 1.35s both; }
.la-hand-heart:hover .la-hand-heart__heart, .la-hand-heart.la-on .la-hand-heart__heart { animation: la-hand-heart-heart-hide 1.35s both; }
.la-hand-heart:hover .la-hand-heart__fx-whole, .la-hand-heart.la-on .la-hand-heart__fx-whole { animation: la-hand-heart-beat 1.35s both, la-hand-heart-whole-show 1.35s both; }
.la-hand-heart:hover .la-hand-heart__fx-whole-ink, .la-hand-heart.la-on .la-hand-heart__fx-whole-ink { animation: la-hand-heart-drain 1.35s both; }
.la-hand-heart:hover .la-hand-heart__hand, .la-hand-heart.la-on .la-hand-heart__hand { animation: la-hand-heart-hold 1.35s both; }
@keyframes la-hand-heart-left {
  0% { transform: none; animation-timing-function: steps(1, end); }
  9.63% { transform: translate(-0.35px, 0px) rotate(0deg); animation-timing-function: linear; }
  14.81% { transform: translate(-0.35px, 0px) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.19% { transform: translate(-1.5px, -2.9px) rotate(-7deg); animation-timing-function: linear; }
  34.81% { transform: translate(-1.5px, -2.9px) rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.48%, 100% { transform: none; }
}
@keyframes la-hand-heart-left-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.63% { opacity: 1; animation-timing-function: steps(1, end); }
  41.48%, 100% { opacity: 0; }
}
@keyframes la-hand-heart-right {
  0% { transform: none; animation-timing-function: steps(1, end); }
  9.63% { transform: translate(0.35px, 0px) rotate(0deg); animation-timing-function: linear; }
  14.81% { transform: translate(0.35px, 0px) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.19% { transform: translate(0.75px, -2.9px) rotate(7deg); animation-timing-function: linear; }
  34.81% { transform: translate(0.75px, -2.9px) rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.48%, 100% { transform: none; }
}
@keyframes la-hand-heart-right-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.63% { opacity: 1; animation-timing-function: steps(1, end); }
  41.48%, 100% { opacity: 0; }
}
@keyframes la-hand-heart-heart-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.63% { opacity: 0; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 1; }
}
@keyframes la-hand-heart-beat {
  0% { transform: none; animation-timing-function: steps(1, end); }
  41.48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { transform: scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.56% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.19% { transform: scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.56%, 100% { transform: none; }
}
@keyframes la-hand-heart-whole-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  41.48% { opacity: 1; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 0; }
}
@keyframes la-hand-heart-drain {
  0% { transform: none; animation-timing-function: steps(1, end); }
  74.81% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.52%, 100% { transform: translate(0px, 11px); }
}
@keyframes la-hand-heart-hold {
  0% { transform: none; animation-timing-function: steps(1, end); }
  9.63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.22% { transform: translate(0px, 1.9px); animation-timing-function: linear; }
  34.81% { transform: translate(0px, 1.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.48% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { transform: translate(0px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.56% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.19% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-heart .la-hand-heart__fx-left, .la-hand-heart .la-hand-heart__fx-right, .la-hand-heart .la-hand-heart__heart, .la-hand-heart .la-hand-heart__fx-whole, .la-hand-heart .la-hand-heart__fx-whole-ink, .la-hand-heart .la-hand-heart__hand { animation: none !important; } }
`

export function HandHeartIcon({ size = 24, animate, className, ...props }: HandHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-hand-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-hand-heart-palm-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={3.2}>
            <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
            <path d="m2 15 6 6" />
            <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
          </g>
        </mask>
        <clipPath id={`la-hand-heart-left_half-${uid}`}>
          <path d="M7 1L16 2 16 4.2 14.9 6.2 17 8 16 9.8 16 14H7z" />
        </clipPath>
        <clipPath id={`la-hand-heart-right_half-${uid}`}>
          <path d="M25 1L16 2 16 4.2 14.9 6.2 17 8 16 9.8 16 14H25z" />
        </clipPath>
        <clipPath id={`la-hand-heart-ink-${uid}`}>
          <path className="la-hand-heart__fx-whole-ink" d="M8 0h16v14H8z" />
        </clipPath>
      </defs>
      <g className="la-hand-heart__hand">
        <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
        <path d="m2 15 6 6" />
        <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
        <path className="la-hand-heart__heart" d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />
        <g mask={`url(#la-hand-heart-palm-${uid})`}>
        <g className="la-hand-heart__fx-left">
          <path className="la-hand-heart__fx-left-half" clipPath={`url(#la-hand-heart-left_half-${uid})`} fill="currentColor" d="M16 11.9 19.5 8.7C20.2 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.8-1.84.28.28 0 0 1-.4 0A2.75 2.75 0 0 0 11 5.75c0 1.2.8 2.25 1.5 2.95z" />
        </g>
        <g className="la-hand-heart__fx-right">
          <path className="la-hand-heart__fx-right-half" clipPath={`url(#la-hand-heart-right_half-${uid})`} fill="currentColor" d="M16 11.9 19.5 8.7C20.2 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.8-1.84.28.28 0 0 1-.4 0A2.75 2.75 0 0 0 11 5.75c0 1.2.8 2.25 1.5 2.95z" />
        </g>
        </g>
        <g className="la-hand-heart__fx-whole">
          <path className="la-hand-heart__fx-whole-line" d="M16 11.9 19.5 8.7C20.2 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.8-1.84.28.28 0 0 1-.4 0A2.75 2.75 0 0 0 11 5.75c0 1.2.8 2.25 1.5 2.95z" />
          <path className="la-hand-heart__fx-whole-solid" clipPath={`url(#la-hand-heart-ink-${uid})`} fill="currentColor" d="M16 11.9 19.5 8.7C20.2 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.8-1.84.28.28 0 0 1-.4 0A2.75 2.75 0 0 0 11 5.75c0 1.2.8 2.25 1.5 2.95z" />
        </g>
      </g>
    </svg>
  )
}

export default HandHeartIcon
