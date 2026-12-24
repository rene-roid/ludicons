import { type SVGProps, useId } from 'react'

export interface ScanHeartPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The diagnosis is love: the brackets spread, the laser runs down the heart and leaves it solid black, the
// brackets snap in; and there it is, an arrow shoots right through it, and it beats lub-dub, lub-dub around it.
// Then the arrow flies on, and the ink runs out of the heart.
const css = `
.la-scan-heart-playful .la-scan-heart-playful__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-heart-playful .la-scan-heart-playful__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-scan-heart-playful .la-scan-heart-playful__fx-head { transform-box: view-box; transform-origin: 0px 0px; }
.la-scan-heart-playful .la-scan-heart-playful__fx-shaft, .la-scan-heart-playful .la-scan-heart-playful__fx-head, .la-scan-heart-playful .la-scan-heart-playful__fx-tail, .la-scan-heart-playful .la-scan-heart-playful__fx-ink, .la-scan-heart-playful .la-scan-heart-playful__fx-laser { opacity: 0; }
.la-scan-heart-playful:hover .la-scan-heart-playful__frame, .la-scan-heart-playful.la-on .la-scan-heart-playful__frame { animation: la-scan-heart-playful-frame 1.48s both; }
.la-scan-heart-playful:hover .la-scan-heart-playful__fx-laser, .la-scan-heart-playful.la-on .la-scan-heart-playful__fx-laser { animation: la-scan-heart-playful-show-laser 1.48s both; }
.la-scan-heart-playful:hover .la-scan-heart-playful__done, .la-scan-heart-playful.la-on .la-scan-heart-playful__done { animation: la-scan-heart-playful-done 1.48s both; }
.la-scan-heart-playful:hover .la-scan-heart-playful__fx-ink, .la-scan-heart-playful.la-on .la-scan-heart-playful__fx-ink { animation: la-scan-heart-playful-show-ink 1.48s both; }
.la-scan-heart-playful:hover .la-scan-heart-playful__heart, .la-scan-heart-playful.la-on .la-scan-heart-playful__heart { animation: la-scan-heart-playful-heart 1.48s both; }
.la-scan-heart-playful:hover .la-scan-heart-playful__fx-shaft, .la-scan-heart-playful.la-on .la-scan-heart-playful__fx-shaft { animation: la-scan-heart-playful-show-shaft 1.48s both; }
.la-scan-heart-playful:hover .la-scan-heart-playful__fx-head, .la-scan-heart-playful.la-on .la-scan-heart-playful__fx-head { animation: la-scan-heart-playful-show-head 1.48s both; }
.la-scan-heart-playful:hover .la-scan-heart-playful__fx-tail, .la-scan-heart-playful.la-on .la-scan-heart-playful__fx-tail { animation: la-scan-heart-playful-show-tail 1.48s both; }
@keyframes la-scan-heart-playful-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.135% { transform: scale(1.1); animation-timing-function: linear; }
  32.432% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.486% { transform: scale(0.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.973%, 100% { transform: none; }
}
@keyframes la-scan-heart-playful-show-laser {
  0% { opacity: 0; transform: translateY(-5.6px); animation-timing-function: steps(1, end); }
  12.162% { opacity: 1; transform: translateY(-5.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.784% { opacity: 1; transform: translateY(7.4px); animation-timing-function: steps(1, end); }
  33.851%, 100% { opacity: 0; transform: translateY(7.4px); }
}
@keyframes la-scan-heart-playful-done {
  0% { transform: translateY(-5.6px); animation-timing-function: linear; }
  12.162% { transform: translateY(-5.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.784% { transform: translateY(7.4px); animation-timing-function: linear; }
  82.432% { transform: translateY(7.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.595% { transform: translateY(-5.6px); animation-timing-function: steps(1, end); }
  97.297%, 100% { transform: none; }
}
@keyframes la-scan-heart-playful-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.162% { opacity: 1; animation-timing-function: steps(1, end); }
  94.595%, 100% { opacity: 0; }
}
@keyframes la-scan-heart-playful-heart {
  0% { transform: none; animation-timing-function: linear; }
  47.297% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.432% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.811% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.919% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.622% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.081%, 100% { transform: none; }
}
@keyframes la-scan-heart-playful-show-shaft {
  0% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  43.243% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  48.649% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  78.378% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.784% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  83.851%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.97; }
}
@keyframes la-scan-heart-playful-show-head {
  0% { opacity: 0; transform: translateX(-16px); animation-timing-function: steps(1, end); }
  43.243% { opacity: 1; transform: translateX(-16px); animation-timing-function: linear; }
  48.649% { opacity: 1; transform: none; animation-timing-function: linear; }
  81.081% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.459% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  84.527%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scan-heart-playful-show-tail {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  47.297% { opacity: 1; animation-timing-function: steps(1, end); }
  80.405%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-heart-playful .la-scan-heart-playful__frame, .la-scan-heart-playful .la-scan-heart-playful__fx-laser, .la-scan-heart-playful .la-scan-heart-playful__done, .la-scan-heart-playful .la-scan-heart-playful__fx-ink, .la-scan-heart-playful .la-scan-heart-playful__heart, .la-scan-heart-playful .la-scan-heart-playful__fx-shaft, .la-scan-heart-playful .la-scan-heart-playful__fx-head, .la-scan-heart-playful .la-scan-heart-playful__fx-tail { animation: none !important; } }
`

export function ScanHeartPlayfulIcon({ size = 24, animate, className, ...props }: ScanHeartPlayfulIconProps) {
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
      className={`la-scan-heart-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-scan-heart-playful-done-${uid}`}>
          <path className="la-scan-heart-playful__done" d="M0-12h24v24H0z" />
        </clipPath>
        <mask id={`la-scan-heart-playful-behind-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-heart-playful__heart" fill="#000" stroke="#000" strokeWidth="3.3" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z" />
        </mask>
      </defs>
      <g className="la-scan-heart-playful__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g mask={`url(#la-scan-heart-playful-behind-${uid})`}>
        <g transform="translate(12.2 12.4) rotate(-13.4)">
          <path className="la-scan-heart-playful__fx-shaft" pathLength={1} strokeWidth={1.7} d="M-9 0H7.5" />
          <path className="la-scan-heart-playful__fx-head" fill="currentColor" strokeWidth={1} d="M9.8 0 6.3-2.2v4.4z" />
          <path className="la-scan-heart-playful__fx-tail" strokeWidth={1.5} d="m-10-1.9 2 1.9-2 1.9M-7.9-1.9l2 1.9-2 1.9" />
        </g>
      </g>
      <g className="la-scan-heart-playful__heart">
        <path d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z" />
        <g clipPath={`url(#la-scan-heart-playful-done-${uid})`}>
          <path className="la-scan-heart-playful__fx-ink" fill="currentColor" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z" />
        </g>
      </g>
      <path className="la-scan-heart-playful__fx-laser" strokeWidth={1.4} d="M4.8 12h14.4" />
    </svg>
  )
}

export default ScanHeartPlayfulIcon
