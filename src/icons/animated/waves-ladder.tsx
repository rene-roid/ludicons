import { type SVGProps, useId } from 'react'

export interface WavesLadderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pool time: a swimmer in goggles comes up out of the water between the rails and climbs the ladder, one rung, then the next,
// has a look round, and drops back in.
const css = `
.la-waves-ladder .la-waves-ladder__fx-roll, .la-waves-ladder .la-waves-ladder__fx-swimmer, .la-waves-ladder .la-waves-ladder__fx-gap { opacity: 0; }
.la-waves-ladder:hover .la-waves-ladder__line, .la-waves-ladder.la-on .la-waves-ladder__line { animation: la-waves-ladder-line 1.3s both; }
.la-waves-ladder:hover .la-waves-ladder__fx-roll, .la-waves-ladder.la-on .la-waves-ladder__fx-roll { animation: la-waves-ladder-roll 1.3s both; }
.la-waves-ladder:hover .la-waves-ladder__surf, .la-waves-ladder.la-on .la-waves-ladder__surf { animation: la-waves-ladder-surf 1.3s both; }
.la-waves-ladder:hover .la-waves-ladder__fx-swimmer, .la-waves-ladder.la-on .la-waves-ladder__fx-swimmer { animation: la-waves-ladder-swimmer 1.3s both; }
.la-waves-ladder:hover .la-waves-ladder__fx-gap, .la-waves-ladder.la-on .la-waves-ladder__fx-gap { animation: la-waves-ladder-swimmer 1.3s both; }
@keyframes la-waves-ladder-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.8% { opacity: 0; animation-timing-function: steps(1, end); }
  99.2% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-waves-ladder-roll {
  0% { opacity: 0; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.3% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  95.4% { opacity: 1; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; animation-timing-function: steps(1, end); }
  99.2% { opacity: 0; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
  100% { opacity: 0; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
}
@keyframes la-waves-ladder-surf {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.3% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  95.4% { transform: translateX(-20px); animation-timing-function: steps(1, end); }
  99.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-waves-ladder-swimmer {
  0% { opacity: 0; transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.4% { opacity: 1; transform: translate(0px, 6.2px); animation-timing-function: steps(1, end); }
  33.1% { opacity: 1; transform: translate(0px, 6.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43.1% { opacity: 1; transform: translate(0px, 2.8px); animation-timing-function: steps(1, end); }
  49.2% { opacity: 1; transform: translate(0px, 2.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  59.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.8% { opacity: 1; transform: translate(0px, 14px); animation-timing-function: steps(1, end); }
  83.9% { opacity: 0; transform: translate(0px, 14px); }
  100% { opacity: 0; transform: translate(0px, 14px); }
}
@media (prefers-reduced-motion: reduce) { .la-waves-ladder .la-waves-ladder__line, .la-waves-ladder .la-waves-ladder__fx-roll, .la-waves-ladder .la-waves-ladder__surf, .la-waves-ladder .la-waves-ladder__fx-swimmer, .la-waves-ladder .la-waves-ladder__fx-gap { animation: none !important; } }
`

export function WavesLadderIcon({ size = 24, animate, className, ...props }: WavesLadderIconProps) {
  const id = `la-waves-ladder-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-waves-ladder${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-sea`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-waves-ladder__surf" d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1V40H2z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <g mask={`url(#${id}-sea)`}>
            <path className="la-waves-ladder__fx-gap" d="M8 1H16V26H8Z" fill="#000" />
          </g>
        </mask>
      </defs>
      <path d="M19 5a2 2 0 0 0-2 2v11" />
      <g mask={`url(#${id}-front)`}>
        <path d="M7 13h10" />
        <path d="M7 9h10" />
      </g>
      <path d="M9 5a2 2 0 0 0-2 2v11" />
      <g mask={`url(#${id}-sea)`}>
        <path className="la-waves-ladder__fx-swimmer" fill="currentColor" fillRule="evenodd" stroke="none" d="M12 1.2a3.2 3.2 0 0 1 2.3 5.4L13.9 7.3 17.8 6.3V8.5L14.6 9.6 14 14V26H10V14L9.4 9.6 6.2 8.5V6.3L10.1 7.3 9.7 6.6A3.2 3.2 0 0 1 12 1.2ZM9.7 3.7v1.5h4.6V3.7Z" />
      </g>
      <path className="la-waves-ladder__line" d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-waves-ladder__fx-roll" pathLength={40} d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default WavesLadderIcon
