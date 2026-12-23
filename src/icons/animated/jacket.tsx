import { type SVGProps, useId } from 'react'

export interface JacketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This looks like a job for a superhero: the zip is pulled down, the jacket is torn open and there is the solid suit
// underneath with a star on the chest, gleaming; then it is closed and zipped back up as if nothing had happened.
const css = `
.la-jacket .la-jacket__fx-left, .la-jacket .la-jacket__fx-right, .la-jacket .la-jacket__fx-suit, .la-jacket .la-jacket__fx-pull { opacity: 0; }
.la-jacket .la-jacket__fx-suit-star { transform-box: view-box; transform-origin: 12px 14.6px; }
.la-jacket:hover .la-jacket__front, .la-jacket.la-on .la-jacket__front { animation: la-jacket-front 1.14s steps(1, end) both; }
.la-jacket:hover .la-jacket__fx-left, .la-jacket.la-on .la-jacket__fx-left { animation: la-jacket-left 1.14s both; }
.la-jacket:hover .la-jacket__fx-right, .la-jacket.la-on .la-jacket__fx-right { animation: la-jacket-right 1.14s both; }
.la-jacket:hover .la-jacket__fx-suit, .la-jacket.la-on .la-jacket__fx-suit { animation: la-jacket-suit 1.14s both; }
.la-jacket:hover .la-jacket__fx-suit-star, .la-jacket.la-on .la-jacket__fx-suit-star { animation: la-jacket-star 1.14s both; }
.la-jacket:hover .la-jacket__fx-pull, .la-jacket.la-on .la-jacket__fx-pull { animation: la-jacket-pull 1.14s both; }
@keyframes la-jacket-front {
  0% { opacity: 1; }
  21.05% { opacity: 0; }
  79.82% { opacity: 1; }
}
@keyframes la-jacket-left {
  0% { opacity: 0; d: path("M11 2A3 3 0 0 0 8 5C8 7.6 12 9.4 12 12L12 22"); animation-timing-function: steps(1, end); }
  21.05% { opacity: 1; d: path("M11 2A3 3 0 0 0 8 5C8 7.6 12 9.4 12 12L12 22"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.46% { opacity: 1; d: path("M11 2A3 3 0 0 0 8 5C7.6 7.6 7 9.4 7 12L7.4 21"); animation-timing-function: linear; }
  70.18% { opacity: 1; d: path("M11 2A3 3 0 0 0 8 5C7.6 7.6 7 9.4 7 12L7.4 21"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.82% { opacity: 1; d: path("M11 2A3 3 0 0 0 8 5C8 7.6 12 9.4 12 12L12 22"); animation-timing-function: steps(1, end); }
  79.91% { opacity: 0; d: path("M11 2A3 3 0 0 0 8 5C8 7.6 12 9.4 12 12L12 22"); animation-timing-function: steps(1, end); }
  100% { opacity: 0; d: path("M11 2A3 3 0 0 0 8 5C8 7.6 12 9.4 12 12L12 22"); }
}
@keyframes la-jacket-right {
  0% { opacity: 0; d: path("M13 2A3 3 0 0 1 16 5C16 7.6 12 9.4 12 12L12 22"); animation-timing-function: steps(1, end); }
  21.05% { opacity: 1; d: path("M13 2A3 3 0 0 1 16 5C16 7.6 12 9.4 12 12L12 22"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.46% { opacity: 1; d: path("M13 2A3 3 0 0 1 16 5C16.4 7.6 17 9.4 17 12L16.6 21"); animation-timing-function: linear; }
  70.18% { opacity: 1; d: path("M13 2A3 3 0 0 1 16 5C16.4 7.6 17 9.4 17 12L16.6 21"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.82% { opacity: 1; d: path("M13 2A3 3 0 0 1 16 5C16 7.6 12 9.4 12 12L12 22"); animation-timing-function: steps(1, end); }
  79.91% { opacity: 0; d: path("M13 2A3 3 0 0 1 16 5C16 7.6 12 9.4 12 12L12 22"); animation-timing-function: steps(1, end); }
  100% { opacity: 0; d: path("M13 2A3 3 0 0 1 16 5C16 7.6 12 9.4 12 12L12 22"); }
}
@keyframes la-jacket-suit {
  0% { opacity: 0; d: path("M8 5C8 7.6 12 9.4 12 12L12 22L12 22L12 12C12 9.4 16 7.6 16 5C16 7.6 12 9.4 12 12C12 9.4 8 7.6 8 5z"); animation-timing-function: steps(1, end); }
  21.05% { opacity: 1; d: path("M8 5C8 7.6 12 9.4 12 12L12 22L12 22L12 12C12 9.4 16 7.6 16 5C16 7.6 12 9.4 12 12C12 9.4 8 7.6 8 5z"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.46% { opacity: 1; d: path("M8 5C7.6 7.6 7 9.4 7 12L7.6 21.7L16.4 21.7L17 12C17 9.4 16.4 7.6 16 5C15.6 7.2 14 8.4 12 8.4C10 8.4 8.4 7.2 8 5z"); animation-timing-function: linear; }
  70.18% { opacity: 1; d: path("M8 5C7.6 7.6 7 9.4 7 12L7.6 21.7L16.4 21.7L17 12C17 9.4 16.4 7.6 16 5C15.6 7.2 14 8.4 12 8.4C10 8.4 8.4 7.2 8 5z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.82% { opacity: 1; d: path("M8 5C8 7.6 12 9.4 12 12L12 22L12 22L12 12C12 9.4 16 7.6 16 5C16 7.6 12 9.4 12 12C12 9.4 8 7.6 8 5z"); animation-timing-function: steps(1, end); }
  79.91% { opacity: 0; d: path("M8 5C8 7.6 12 9.4 12 12L12 22L12 22L12 12C12 9.4 16 7.6 16 5C16 7.6 12 9.4 12 12C12 9.4 8 7.6 8 5z"); animation-timing-function: steps(1, end); }
  100% { opacity: 0; d: path("M8 5C8 7.6 12 9.4 12 12L12 22L12 22L12 12C12 9.4 16 7.6 16 5C16 7.6 12 9.4 12 12C12 9.4 8 7.6 8 5z"); }
}
@keyframes la-jacket-star {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  25.44% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.72% { transform: none; animation-timing-function: linear; }
  45.61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.75% { transform: scale(1.09); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.53% { transform: none; animation-timing-function: linear; }
  67.54% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.93% { transform: scale(.3); animation-timing-function: steps(1, end); }
  72.02% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-jacket-pull {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.3% { opacity: 1; transform: translateY(8.6px); animation-timing-function: steps(1, end); }
  21.05% { opacity: 0; transform: translateY(8.6px); animation-timing-function: steps(1, end); }
  79.82% { opacity: 1; transform: translateY(8.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.86% { opacity: 1; transform: none; animation-timing-function: linear; }
  97.37% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.46% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-jacket .la-jacket__front, .la-jacket .la-jacket__fx-left, .la-jacket .la-jacket__fx-right, .la-jacket .la-jacket__fx-suit, .la-jacket .la-jacket__fx-suit-star, .la-jacket .la-jacket__fx-pull { animation: none !important; } }
`

export function JacketIcon({ size = 24, animate, className, ...props }: JacketIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const chestId = `la-jacket-chest-${uid}`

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
      className={`la-jacket${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={chestId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-jacket__fx-suit-star" fill="black" stroke="black" strokeWidth={.6} d="M12 11.4L13.03 13.48L15.33 13.82L13.66 15.44L14.06 17.73L12 16.65L9.94 17.73L10.34 15.44L8.67 13.82L10.97 13.48z" />
        </mask>
      </defs>
      <g className="la-jacket__front">
        <path d="M11 2a3 3 0 0 0-3 3c0 2.6 4 4.4 4 7 0-2.6 4-4.4 4-7a3 3 0 0 0-3-3" />
        <path d="M12 12v10" />
      </g>
      <g mask={`url(#${chestId})`}>
        <path className="la-jacket__fx-suit" fill="currentColor" stroke="none" d="M8 5C8 7.6 12 9.4 12 12L12 22L12 22L12 12C12 9.4 16 7.6 16 5C16 7.6 12 9.4 12 12C12 9.4 8 7.6 8 5z" />
      </g>
      <path className="la-jacket__fx-left" d="M11 2A3 3 0 0 0 8 5C8 7.6 12 9.4 12 12L12 22" />
      <path className="la-jacket__fx-right" d="M13 2A3 3 0 0 1 16 5C16 7.6 12 9.4 12 12L12 22" />
      <path d="M18 10v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10" />
      <path d="M18 17h-2" />
      <path d="M18 20h3a1 1 0 0 0 1-1V9a7 7 0 0 0-7-7H9a7 7 0 0 0-7 7v10a1 1 0 0 0 1 1h3" />
      <path d="M6 17h2" />
      <path className="la-jacket__fx-pull" fill="currentColor" stroke="none" d="M12 9.6l2.3 3-2.3 3-2.3-3z" />
    </svg>
  )
}

export default JacketIcon
