import { type SVGProps, useId } from 'react'

export interface PackageArrowBendUpLeftPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Return to sender: the lid slides open and a big heart comes up out of the box, and it breaks in two; it sinks back in, the lid is shut, and
// the arrow draws back and shoots off the way it came: send it back.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*). The heart rises over the edge of the frame on purpose.
const css = `
.la-package-arrow-bend-up-left-playful { overflow: visible; }
.la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__fx-hole { opacity: 0; }
.la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__fx-heart-l, .la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__fx-heart-r { transform-box: view-box; transform-origin: 0px 3px; opacity: 0; }
.la-package-arrow-bend-up-left-playful:hover .la-package-arrow-bend-up-left-playful__fx-hole, .la-package-arrow-bend-up-left-playful.la-on .la-package-arrow-bend-up-left-playful__fx-hole { animation: la-package-arrow-bend-up-left-playful-hole 1.35s both; }
.la-package-arrow-bend-up-left-playful:hover .la-package-arrow-bend-up-left-playful__tape, .la-package-arrow-bend-up-left-playful.la-on .la-package-arrow-bend-up-left-playful__tape { animation: la-package-arrow-bend-up-left-playful-tape 1.35s both; }
.la-package-arrow-bend-up-left-playful:hover .la-package-arrow-bend-up-left-playful__fx-heart, .la-package-arrow-bend-up-left-playful.la-on .la-package-arrow-bend-up-left-playful__fx-heart { animation: la-package-arrow-bend-up-left-playful-heart 1.35s both; }
.la-package-arrow-bend-up-left-playful:hover .la-package-arrow-bend-up-left-playful__fx-heart-l, .la-package-arrow-bend-up-left-playful.la-on .la-package-arrow-bend-up-left-playful__fx-heart-l { animation: la-package-arrow-bend-up-left-playful-heart-l 1.35s both; }
.la-package-arrow-bend-up-left-playful:hover .la-package-arrow-bend-up-left-playful__fx-heart-r, .la-package-arrow-bend-up-left-playful.la-on .la-package-arrow-bend-up-left-playful__fx-heart-r { animation: la-package-arrow-bend-up-left-playful-heart-r 1.35s both; }
.la-package-arrow-bend-up-left-playful:hover .la-package-arrow-bend-up-left-playful__box, .la-package-arrow-bend-up-left-playful.la-on .la-package-arrow-bend-up-left-playful__box { animation: la-package-arrow-bend-up-left-playful-box 1.35s both; }
.la-package-arrow-bend-up-left-playful:hover .la-package-arrow-bend-up-left-playful__arrow, .la-package-arrow-bend-up-left-playful.la-on .la-package-arrow-bend-up-left-playful__arrow { animation: la-package-arrow-bend-up-left-playful-arrow 1.35s both; }
@keyframes la-package-arrow-bend-up-left-playful-hole {
  0% { opacity: 0; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  5.93% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.07%, 62.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.89% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  68.96%, 100% { opacity: 0; transform: translate(8.7px, -5px); }
}
@keyframes la-package-arrow-bend-up-left-playful-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5.93% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  6% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  68.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-arrow-bend-up-left-playful-heart {
  0% { opacity: 0; transform: translate(12px, 13px); animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; transform: translate(12px, 13px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  26.67%, 51.11% { opacity: 1; transform: translate(12px, -0.4px) scale(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.74% { opacity: 1; transform: translate(12px, 13px); animation-timing-function: steps(1, end); }
  60.81%, 100% { opacity: 0; transform: translate(12px, 13px); }
}
@keyframes la-package-arrow-bend-up-left-playful-heart-l {
  0%, 34.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.74%, 60.74% { opacity: 1; transform: translateX(-0.5px) rotate(-11deg); animation-timing-function: steps(1, end); }
  60.81%, 100% { opacity: 1; transform: none; }
}
@keyframes la-package-arrow-bend-up-left-playful-heart-r {
  0%, 34.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.74%, 60.74% { opacity: 1; transform: translateX(0.5px) rotate(11deg); animation-timing-function: steps(1, end); }
  60.81%, 100% { opacity: 1; transform: none; }
}
@keyframes la-package-arrow-bend-up-left-playful-box {
  0%, 34.74% { transform: none; animation-timing-function: steps(1, end); }
  34.81% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.44%, 68.81% { transform: none; animation-timing-function: steps(1, end); }
  68.89% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.04%, 79.93% { transform: none; animation-timing-function: steps(1, end); }
  80% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.85%, 100% { transform: none; }
}
@keyframes la-package-arrow-bend-up-left-playful-arrow {
  0%, 63.7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.07% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__fx-hole, .la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__tape, .la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__fx-heart, .la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__fx-heart-l, .la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__fx-heart-r, .la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__box, .la-package-arrow-bend-up-left-playful .la-package-arrow-bend-up-left-playful__arrow { animation: none !important; } }
`

export function PackageArrowBendUpLeftPlayfulIcon({ size = 24, animate, className, ...props }: PackageArrowBendUpLeftPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-package-arrow-bend-up-left-playful-above-${uid}`
  const lidId = `la-package-arrow-bend-up-left-playful-lid-la-package-arrow-bend-up-left-playful{uid}`
  const haloId = `la-package-arrow-bend-up-left-playful-halo-${uid}`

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
      className={`la-package-arrow-bend-up-left-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={aboveId}>
          <path d="M-6-14h36V7h-9.3L12 12 3.3 7H-6z" />
        </clipPath>
        <clipPath id={lidId}>
          <path d="M12 2 20.7 7 12 12 3.3 7z" />
        </clipPath>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <g clipPath={`url(#${aboveId})`}>
            <g className="la-package-arrow-bend-up-left-playful__fx-heart" fill="black" stroke="black" strokeWidth={2.4}>
              <path className="la-package-arrow-bend-up-left-playful__fx-heart-l" d="M0 3.9C-1.6 2.4-3.9.9-3.9-1.2A2.1 2.1 0 0 1 0-2.3L-.9-.9.9.7 0 2z" />
              <path className="la-package-arrow-bend-up-left-playful__fx-heart-r" d="M0 3.9C1.6 2.4 3.9.9 3.9-1.2A2.1 2.1 0 0 0 0-2.3L-.9-.9.9.7 0 2z" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-package-arrow-bend-up-left-playful__box">
        <g mask={`url(#${haloId})`}>
          <g clipPath={`url(#la-package-arrow-bend-up-left-playful{lidId})`}>
            <path className="la-package-arrow-bend-up-left-playful__fx-hole" fill="currentColor" stroke="none" d="M12 2 20.7 7 12 12 3.3 7z" />
          </g>
          <path d="M21 15V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4" />
          <path className="la-package-arrow-bend-up-left-playful__tape" pathLength={1} d="m7.5 4.27 9 5.15" />
        </g>
        <path d="M12 15.343V12l8.71-5" />
        <path d="M3.29 7 12 12" />
      </g>
      <g clipPath={`url(#${aboveId})`}>
        <g className="la-package-arrow-bend-up-left-playful__fx-heart" fill="currentColor" stroke="none">
          <path className="la-package-arrow-bend-up-left-playful__fx-heart-l" d="M0 3.9C-1.6 2.4-3.9.9-3.9-1.2A2.1 2.1 0 0 1 0-2.3L-.9-.9.9.7 0 2z" />
          <path className="la-package-arrow-bend-up-left-playful__fx-heart-r" d="M0 3.9C1.6 2.4 3.9.9 3.9-1.2A2.1 2.1 0 0 0 0-2.3L-.9-.9.9.7 0 2z" />
        </g>
      </g>
      <g className="la-package-arrow-bend-up-left-playful__arrow">
        <path d="m17 22-3-3 3-3" />
        <path d="M22 22v-1a2 2 0 0 0-2-2h-6" />
      </g>
    </svg>
  )
}

export default PackageArrowBendUpLeftPlayfulIcon
