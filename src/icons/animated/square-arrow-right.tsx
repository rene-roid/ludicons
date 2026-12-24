import { useId, type SVGProps } from 'react'

export interface SquareArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A direction sign lights up: ink floods the box to the right until it is a solid sign with a white arrow, and
// arrows stream through it the way it points, one after another, slowing down until the last one stops in the
// middle; then the light runs out the same way and the arrow is black again. Whatever part of an arrow is over the
// ink is cut out of it, so it is always white on black or black on white.
const css = `
.la-square-arrow-right .la-square-arrow-right__fx-ink, .la-square-arrow-right .la-square-arrow-right__fx-next { opacity: 0; }
.la-square-arrow-right:hover .la-square-arrow-right__run, .la-square-arrow-right.la-on .la-square-arrow-right__run { animation: la-square-arrow-right-run 1.15s both; }
.la-square-arrow-right:hover .la-square-arrow-right__fx-ink, .la-square-arrow-right.la-on .la-square-arrow-right__fx-ink { animation: la-square-arrow-right-ink 1.15s both; }
.la-square-arrow-right:hover .la-square-arrow-right__fx-next, .la-square-arrow-right.la-on .la-square-arrow-right__fx-next { animation: la-square-arrow-right-next 1.15s both; }
@keyframes la-square-arrow-right-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.4% { transform: translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  76.5%, 93% { transform: translate(30px, 0px); animation-timing-function: steps(1, end); }
  93.1%, 100% { transform: none; }
}
@keyframes la-square-arrow-right-ink {
  0% { transform: translate(-24px, 0px); opacity: 0; animation-timing-function: steps(1, end); }
  5.2% { transform: translate(-21px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.6%, 74.8% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.2% { transform: translate(21px, 0px); opacity: 1; animation-timing-function: steps(1, end); }
  92.3%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-arrow-right-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.3% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-right .la-square-arrow-right__run, .la-square-arrow-right .la-square-arrow-right__fx-ink, .la-square-arrow-right .la-square-arrow-right__fx-next { animation: none !important; } }
`

export function SquareArrowRightIcon({ size = 24, animate, className, ...props }: SquareArrowRightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outsideId = `la-square-arrow-right-outside-${uid}`
  const cutoutId = `la-square-arrow-right-cutout-${uid}`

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
      className={`la-square-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="#fff" stroke="none" />
          <rect className="la-square-arrow-right__fx-ink" x="0" y="0" width="24" height="24" fill="#000" stroke="none" />
        </mask>
        <mask id={cutoutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="#fff" stroke="none" />
          <g className="la-square-arrow-right__run" stroke="#000">
            <path d="M8 12h8" />
            <path d="m12 16 4-4-4-4" />
            <g transform="translate(-15 0)"><path d="M8 12h8" /><path d="m12 16 4-4-4-4" /></g>
            <g transform="translate(-30 0)"><path d="M8 12h8" /><path d="m12 16 4-4-4-4" /></g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${outsideId})`}>
        <g className="la-square-arrow-right__run">
          <path d="M8 12h8" />
          <path d="m12 16 4-4-4-4" />
          <path className="la-square-arrow-right__fx-next" transform="translate(-15 0)" d="M8 12h8" />
          <path className="la-square-arrow-right__fx-next" transform="translate(-15 0)" d="m12 16 4-4-4-4" />
          <path className="la-square-arrow-right__fx-next" transform="translate(-30 0)" d="M8 12h8" />
          <path className="la-square-arrow-right__fx-next" transform="translate(-30 0)" d="m12 16 4-4-4-4" />
        </g>
      </g>
      <g mask={`url(#${cutoutId})`}>
        <rect className="la-square-arrow-right__fx-ink" x="0" y="0" width="24" height="24" fill="currentColor" stroke="none" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareArrowRightIcon
