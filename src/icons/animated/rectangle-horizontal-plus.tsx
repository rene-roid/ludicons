import { useId } from 'react'
import type { SVGProps } from 'react'

export interface RectangleHorizontalPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add a picture: the plus in the empty placeholder is pressed, and a landscape fills the frame: the hills come up and the sun
// rises over them. Then they sink away and the placeholder waits for the next one.
const css = `
.la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-hills, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-sun { opacity: 0; }
.la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__plus { transform-box: view-box; transform-origin: 12px 12px; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__plus, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__plus { animation: la-rectangle-horizontal-plus-press 1.3s both, la-rectangle-horizontal-plus-plus-off 1.3s both; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__hills, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__hills { animation: la-rectangle-horizontal-plus-rise 1.3s both; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__fx-hills, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__fx-hills { animation: la-rectangle-horizontal-plus-hills-on 1.3s both; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__sun, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__sun { animation: la-rectangle-horizontal-plus-sun-up 1.3s both; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__fx-sun, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__fx-sun { animation: la-rectangle-horizontal-plus-sun-on 1.3s both; }
@keyframes la-rectangle-horizontal-plus-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12% { transform: scale(.6); animation-timing-function: steps(1, end); }
  84% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-rectangle-horizontal-plus-plus-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13% { opacity: 0; animation-timing-function: steps(1, end); }
  84% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-rectangle-horizontal-plus-rise {
  0%, 12% { transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  30%, 66% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82% { transform: translate(0px, 10px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-rectangle-horizontal-plus-hills-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  83% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-rectangle-horizontal-plus-sun-up {
  0%, 22% { transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46%, 62% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { transform: translate(0px, 10px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-rectangle-horizontal-plus-sun-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; animation-timing-function: steps(1, end); }
  79% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__plus, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__hills, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-hills, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__sun, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-sun { animation: none !important; } }
`

export function RectangleHorizontalPlusIcon({ size = 24, animate, className, ...props }: RectangleHorizontalPlusIconProps) {
  const id = `la-rectangle-horizontal-plus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-rectangle-horizontal-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-frame`}><rect x="2.5" y="5.5" width="19" height="13" rx="1.5" /></clipPath>
        <mask id={`${id}-hills`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-rectangle-horizontal-plus__hills"><path d="M2.5 16 8.5 9.8 13 14.3l2.4-1.9 6.1 5V26h-19z" fill="#000" stroke="#000" strokeWidth={3} /></g>
        </mask>
      </defs>
      <g className="la-rectangle-horizontal-plus__plus">
        <path d="M12 9v6" />
        <path d="M9 12h6" />
      </g>
      <g clipPath={`url(#${id}-frame)`}>
        <g mask={`url(#${id}-hills)`}>
          <g className="la-rectangle-horizontal-plus__sun"><circle className="la-rectangle-horizontal-plus__fx-sun" cx="16.3" cy="9.6" r="2" fill="currentColor" stroke="none" /></g>
        </g>
        <g className="la-rectangle-horizontal-plus__hills"><path className="la-rectangle-horizontal-plus__fx-hills" d="M2.5 16 8.5 9.8 13 14.3l2.4-1.9 6.1 5V26h-19z" fill="currentColor" strokeWidth={1} /></g>
      </g>
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}

export default RectangleHorizontalPlusIcon
