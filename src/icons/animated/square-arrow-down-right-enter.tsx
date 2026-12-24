import { useId, type SVGProps } from 'react'

export interface SquareArrowDownRightEnterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Come in: the arrow is drawn right out through the opening, waits at the door and darts in to the middle of the
// box; the opening slides shut behind it and the box lights up solid around a white arrow: it is in. Then the light
// runs on out the way the arrow points, the doors slide open and the arrow eases back to its place on the doorstep.
// It starts outside the box, so it is meant to leave the frame.
const css = `
.la-square-arrow-down-right-enter { overflow: visible; }
.la-square-arrow-down-right-enter .la-square-arrow-down-right-enter__fx-ink, .la-square-arrow-down-right-enter .la-square-arrow-down-right-enter__fx-door { opacity: 0; }
.la-square-arrow-down-right-enter:hover .la-square-arrow-down-right-enter__arrow, .la-square-arrow-down-right-enter.la-on .la-square-arrow-down-right-enter__arrow { animation: la-square-arrow-down-right-enter-dart 1.2s both; }
.la-square-arrow-down-right-enter:hover .la-square-arrow-down-right-enter__fx-door, .la-square-arrow-down-right-enter.la-on .la-square-arrow-down-right-enter__fx-door { animation: la-square-arrow-down-right-enter-door 1.2s both; }
.la-square-arrow-down-right-enter:hover .la-square-arrow-down-right-enter__fx-ink, .la-square-arrow-down-right-enter.la-on .la-square-arrow-down-right-enter__fx-ink { animation: la-square-arrow-down-right-enter-ink 1.2s both; }
@keyframes la-square-arrow-down-right-enter-dart {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  20%, 26% { transform: translate(-10px, -10px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  40%, 82% { transform: translate(3.5px, 3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-right-enter-door {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  35% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  42%, 77% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; }
}
@keyframes la-square-arrow-down-right-enter-ink {
  0% { transform: translate(-20px, -20px); opacity: 0; animation-timing-function: steps(1, end); }
  41% { transform: translate(-18.5px, -18.5px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53%, 68% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: translate(18.5px, 18.5px); opacity: 1; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-right-enter .la-square-arrow-down-right-enter__arrow, .la-square-arrow-down-right-enter .la-square-arrow-down-right-enter__fx-door, .la-square-arrow-down-right-enter .la-square-arrow-down-right-enter__fx-ink { animation: none !important; } }
`

export function SquareArrowDownRightEnterIcon({ size = 24, animate, className, ...props }: SquareArrowDownRightEnterIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outsideId = `la-square-arrow-down-right-enter-outside-${uid}`
  const cutoutId = `la-square-arrow-down-right-enter-cutout-${uid}`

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
      className={`la-square-arrow-down-right-enter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-square-arrow-down-right-enter__fx-ink" d="M12-8 32 12 12 32-8 12Z" fill="#000" stroke="none" />
        </mask>
        <mask id={cutoutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="#fff" stroke="none" />
          <g className="la-square-arrow-down-right-enter__arrow" stroke="#000">
            <path d="M13 7v6H7" />
            <path d="m4 4 9 9" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${outsideId})`}>
        <g className="la-square-arrow-down-right-enter__arrow">
          <path d="M13 7v6H7" />
          <path d="m4 4 9 9" />
        </g>
      </g>
      <g mask={`url(#${cutoutId})`}>
        <path className="la-square-arrow-down-right-enter__fx-ink" d="M12-8 32 12 12 32-8 12Z" fill="currentColor" stroke="none" />
      </g>
      <path d="M8.67 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8.67" />
      <path className="la-square-arrow-down-right-enter__fx-door" pathLength={1} d="M8.67 3L5 3C4.47 3 3.96 3.21 3.59 3.59" />
      <path className="la-square-arrow-down-right-enter__fx-door" pathLength={1} d="M3 8.67L3 5C3 4.47 3.21 3.96 3.59 3.59" />
    </svg>
  )
}

export default SquareArrowDownRightEnterIcon
