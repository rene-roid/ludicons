import { type SVGProps, useId } from 'react'

export interface PackageOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Surprise: the flaps are folded shut, the box jumps twice, something wants out, and the flaps burst open again: a star, a heart and a ball
// shoot up out of it, tumble through the air and drop back in.
// The flaps are swapped for three drawings of themselves, half shut, upright and shut. The things fly over the edge of the frame on purpose.
const css = `
.la-package-open { overflow: visible; }
.la-package-open .la-package-open__fx-mid, .la-package-open .la-package-open__fx-shut { opacity: 0; }
.la-package-open .la-package-open__fx-star, .la-package-open .la-package-open__fx-heart, .la-package-open .la-package-open__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-package-open:hover .la-package-open__open, .la-package-open.la-on .la-package-open__open { animation: la-package-open-open 1.3s both; }
.la-package-open:hover .la-package-open__fx-mid, .la-package-open.la-on .la-package-open__fx-mid { animation: la-package-open-mid 1.3s both; }
.la-package-open:hover .la-package-open__fx-shut, .la-package-open.la-on .la-package-open__fx-shut { animation: la-package-open-shut 1.3s both; }
.la-package-open:hover .la-package-open__box, .la-package-open.la-on .la-package-open__box { animation: la-package-open-box 1.3s both; }
.la-package-open:hover .la-package-open__fx-star, .la-package-open.la-on .la-package-open__fx-star { animation: la-package-open-star 1.3s both; }
.la-package-open:hover .la-package-open__fx-heart, .la-package-open.la-on .la-package-open__fx-heart { animation: la-package-open-heart 1.3s both; }
.la-package-open:hover .la-package-open__fx-ball, .la-package-open.la-on .la-package-open__fx-ball { animation: la-package-open-ball 1.3s both; }
@keyframes la-package-open-open {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.85% { opacity: 0; animation-timing-function: steps(1, end); }
  49.23%, 100% { opacity: 1; }
}
@keyframes la-package-open-mid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.85% { opacity: 1; animation-timing-function: steps(1, end); }
  8.08% { opacity: 0; animation-timing-function: steps(1, end); }
  45.38% { opacity: 1; animation-timing-function: steps(1, end); }
  49.23%, 100% { opacity: 0; }
}
@keyframes la-package-open-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.08% { opacity: 1; animation-timing-function: steps(1, end); }
  45.38%, 100% { opacity: 0; }
}
@keyframes la-package-open-box {
  0%, 8% { transform: none; animation-timing-function: steps(1, end); }
  8.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.15% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.77% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.38% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.77% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.38% { transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.77% { transform: translateY(1.2px); animation-timing-function: steps(1, end); }
  45.38%, 49.15% { transform: none; animation-timing-function: steps(1, end); }
  49.23% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.54%, 100% { transform: none; }
}
@keyframes la-package-open-star {
  0% { opacity: 0; transform: translate(12px, 9px) scale(0.4); animation-timing-function: steps(1, end); }
  49.23% { opacity: 1; transform: translate(12px, 9px) scale(0.4); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  63.85% { opacity: 1; transform: translate(5px, -1px) rotate(-100deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  83.85% { opacity: 1; transform: translate(2.55px, 8.5px) rotate(-170.0deg); animation-timing-function: steps(1, end); }
  83.92%, 100% { opacity: 0; transform: translate(12px, 9px) scale(0.4); }
}
@keyframes la-package-open-heart {
  0% { opacity: 0; transform: translate(12px, 9px) scale(0.4); animation-timing-function: steps(1, end); }
  49.23% { opacity: 1; transform: translate(12px, 9px) scale(0.4); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  63.85% { opacity: 1; transform: translate(12px, -4px) rotate(25deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  83.85% { opacity: 1; transform: translate(12px, 8.5px) rotate(42.5deg); animation-timing-function: steps(1, end); }
  83.92%, 100% { opacity: 0; transform: translate(12px, 9px) scale(0.4); }
}
@keyframes la-package-open-ball {
  0% { opacity: 0; transform: translate(12px, 9px) scale(0.4); animation-timing-function: steps(1, end); }
  49.23% { opacity: 1; transform: translate(12px, 9px) scale(0.4); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  63.85% { opacity: 1; transform: translate(19px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  83.85% { opacity: 1; transform: translate(21.45px, 8.5px); animation-timing-function: steps(1, end); }
  83.92%, 100% { opacity: 0; transform: translate(12px, 9px) scale(0.4); }
}
@media (prefers-reduced-motion: reduce) { .la-package-open .la-package-open__open, .la-package-open .la-package-open__fx-mid, .la-package-open .la-package-open__fx-shut, .la-package-open .la-package-open__box, .la-package-open .la-package-open__fx-star, .la-package-open .la-package-open__fx-heart, .la-package-open .la-package-open__fx-ball { animation: none !important; } }
`

export function PackageOpenIcon({ size = 24, animate, className, ...props }: PackageOpenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-package-open-halo-${uid}`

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
      className={`la-package-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <path className="la-package-open__fx-star" fill="black" stroke="black" strokeWidth={2.6} d="M0-3.2 1-1 3.3-.8 1.6.8 2.1 3.1 0 1.8-2.1 3.1-1.6.8-3.3-.8-1-1z" />
          <path className="la-package-open__fx-heart" fill="black" stroke="black" strokeWidth={2.6} d="M0 3.2C-1.3 2-3.2.7-3.2-1A1.75 1.75 0 0 1 0-1.9 1.75 1.75 0 0 1 3.2-1C3.2.7 1.3 2 0 3.2z" />
          <path className="la-package-open__fx-ball" fill="black" stroke="black" strokeWidth={2.6} d="M0-2.7a2.7 2.7 0 0 1 0 5.4a2.7 2.7 0 0 1 0-5.4z" />
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-package-open__box">
          <g className="la-package-open__open">
            <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" />
            <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" />
            <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z" />
          </g>
          <path d="M12 22v-9" />
          <path className="la-package-open__fx-mid" d="M4 9V16.87a2.06 2.06 0 0 0 1.11 1.83l6 3.08a1.93 1.93 0 0 0 1.78 0l6-3.08A2.06 2.06 0 0 0 20 16.87V9" />
          <path className="la-package-open__fx-mid" d="M12 4l2.6-2.6 8 4.5L20 8.5M12 4 9.4 1.4l-8 4.5L4 8.5l8 4.5 8-4.5z" />
          <path className="la-package-open__fx-shut" d="M4 8.5V16.87a2.06 2.06 0 0 0 1.11 1.83l6 3.08a1.93 1.93 0 0 0 1.78 0l6-3.08A2.06 2.06 0 0 0 20 16.87V8.5" />
          <path className="la-package-open__fx-shut" d="M12 4 20 8.5 12 13 4 8.5zM8 6.25l8 4.5" />
        </g>
      </g>
      <path className="la-package-open__fx-star" fill="currentColor" stroke="none" d="M0-3.2 1-1 3.3-.8 1.6.8 2.1 3.1 0 1.8-2.1 3.1-1.6.8-3.3-.8-1-1z" />
        <path className="la-package-open__fx-heart" fill="currentColor" stroke="none" d="M0 3.2C-1.3 2-3.2.7-3.2-1A1.75 1.75 0 0 1 0-1.9 1.75 1.75 0 0 1 3.2-1C3.2.7 1.3 2 0 3.2z" />
        <path className="la-package-open__fx-ball" fill="currentColor" stroke="none" d="M0-2.7a2.7 2.7 0 0 1 0 5.4a2.7 2.7 0 0 1 0-5.4z" />
    </svg>
  )
}

export default PackageOpenIcon
