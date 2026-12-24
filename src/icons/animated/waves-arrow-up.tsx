import { type SVGProps, useId } from 'react'

export interface WavesArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tide comes in: the arrow drops into the sea and a little sailing boat bobs up in its place on the ebb; the water swells
// and lifts it, higher and higher, right up to the top; then the boat goes down behind a wave and the arrow shoots up out of it.
const css = `
.la-waves-arrow-up .la-waves-arrow-up__fx-roll, .la-waves-arrow-up .la-waves-arrow-up__fx-roll-far, .la-waves-arrow-up .la-waves-arrow-up__fx-boat { opacity: 0; }
.la-waves-arrow-up .la-waves-arrow-up__fx-boat { transform-box: view-box; transform-origin: 12px 12px; }
.la-waves-arrow-up:hover .la-waves-arrow-up__line, .la-waves-arrow-up.la-on .la-waves-arrow-up__line { animation: la-waves-arrow-up-line 1.3s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__fx-roll, .la-waves-arrow-up.la-on .la-waves-arrow-up__fx-roll { animation: la-waves-arrow-up-roll 1.3s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__fx-roll-far, .la-waves-arrow-up.la-on .la-waves-arrow-up__fx-roll-far { animation: la-waves-arrow-up-roll-far 1.3s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__surf, .la-waves-arrow-up.la-on .la-waves-arrow-up__surf { animation: la-waves-arrow-up-surf 1.3s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__level, .la-waves-arrow-up.la-on .la-waves-arrow-up__level { animation: la-waves-arrow-up-level 1.3s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__arrow, .la-waves-arrow-up.la-on .la-waves-arrow-up__arrow { animation: la-waves-arrow-up-arrow 1.3s both; }
.la-waves-arrow-up:hover .la-waves-arrow-up__fx-boat, .la-waves-arrow-up.la-on .la-waves-arrow-up__fx-boat { animation: la-waves-arrow-up-boat 1.3s both; }
@keyframes la-waves-arrow-up-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.8% { opacity: 0; animation-timing-function: steps(1, end); }
  99.2% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-waves-arrow-up-roll {
  0% { opacity: 0; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.3% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  95.4% { opacity: 1; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; animation-timing-function: steps(1, end); }
  99.2% { opacity: 0; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
  100% { opacity: 0; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
}
@keyframes la-waves-arrow-up-roll-far {
  0% { opacity: 0; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.3% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  95.4% { opacity: 1; transform: translateX(-10px); stroke-dasharray: 20 300; stroke-dashoffset: -10; animation-timing-function: steps(1, end); }
  99.2% { opacity: 0; transform: translateX(-10px); stroke-dasharray: 20 300; stroke-dashoffset: -10; }
  100% { opacity: 0; transform: translateX(-10px); stroke-dasharray: 20 300; stroke-dashoffset: -10; }
}
@keyframes la-waves-arrow-up-surf {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.3% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  95.4% { transform: translateX(-20px); animation-timing-function: steps(1, end); }
  99.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-waves-arrow-up-level {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23.1% { transform: translate(0px, 1.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.2% { transform: translate(0px, -2.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.6% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86.2% { transform: none; }
  100% { transform: none; }
}
@keyframes la-waves-arrow-up-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.6% { transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  77.7% { transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.7% { transform: none; }
  100% { transform: none; }
}
@keyframes la-waves-arrow-up-boat {
  0% { opacity: 0; transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.7% { opacity: 1; transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.7% { opacity: 1; transform: translate(0px, 0.3px) rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.2% { opacity: 1; transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.2% { opacity: 1; transform: translate(0px, 0.3px) rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.5% { opacity: 0; transform: translate(0px, 13px); }
  100% { opacity: 0; transform: translate(0px, 13px); }
}
@media (prefers-reduced-motion: reduce) { .la-waves-arrow-up .la-waves-arrow-up__line, .la-waves-arrow-up .la-waves-arrow-up__fx-roll, .la-waves-arrow-up .la-waves-arrow-up__fx-roll-far, .la-waves-arrow-up .la-waves-arrow-up__surf, .la-waves-arrow-up .la-waves-arrow-up__level, .la-waves-arrow-up .la-waves-arrow-up__arrow, .la-waves-arrow-up .la-waves-arrow-up__fx-boat { animation: none !important; } }
`

export function WavesArrowUpIcon({ size = 24, animate, className, ...props }: WavesArrowUpIconProps) {
  const id = `la-waves-arrow-up-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-waves-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-sea`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-waves-arrow-up__surf" d="M2 14c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1V40H2z" fill="#000" stroke="#000" strokeWidth={3.4} />
        </mask>
      </defs>
      <g className="la-waves-arrow-up__level">
        <g mask={`url(#${id}-sea)`}>
          <path className="la-waves-arrow-up__fx-boat" fill="currentColor" stroke="none" d="M6 10.3h12.2a.7.7 0 0 1 .6 1L16.5 16h-9L5.4 11.3a.7.7 0 0 1 .6-1ZM11.3 3.9a.6.6 0 0 1 1.1-.3L16.5 9.3H11.3ZM9.9 5.3v4H7.3Z" />
          <g className="la-waves-arrow-up__arrow">
            <path d="M12 3v6" />
            <path d="m9 6 3-3 3 3" />
          </g>
        </g>
        <path className="la-waves-arrow-up__line" d="M2 14c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path className="la-waves-arrow-up__line" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path className="la-waves-arrow-up__fx-roll" pathLength={40} d="M2 14c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path className="la-waves-arrow-up__fx-roll-far" pathLength={30} d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </g>
    </svg>
  )
}

export default WavesArrowUpIcon
