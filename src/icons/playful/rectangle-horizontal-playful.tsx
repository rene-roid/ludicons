import { useId } from 'react'
import type { SVGProps } from 'react'

export interface RectangleHorizontalPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The old DVD screensaver: a little logo drifts across the screen, bouncing off its sides, and this time it lands exactly in
// the corner: the whole screen flashes in celebration.
const css = `
.la-rectangle-horizontal-playful .la-rectangle-horizontal-playful__fx-logo, .la-rectangle-horizontal-playful .la-rectangle-horizontal-playful__fx-flash { opacity: 0; }
.la-rectangle-horizontal-playful .la-rectangle-horizontal-playful__fx-logo { transform-box: view-box; transform-origin: 0 0; }
.la-rectangle-horizontal-playful:hover .la-rectangle-horizontal-playful__logo, .la-rectangle-horizontal-playful.la-on .la-rectangle-horizontal-playful__logo { animation: la-rectangle-horizontal-playful-bounce 1.3s both; }
.la-rectangle-horizontal-playful:hover .la-rectangle-horizontal-playful__fx-logo, .la-rectangle-horizontal-playful.la-on .la-rectangle-horizontal-playful__fx-logo { animation: la-rectangle-horizontal-playful-logo-on 1.3s both, la-rectangle-horizontal-playful-pop 1.3s both; }
.la-rectangle-horizontal-playful:hover .la-rectangle-horizontal-playful__fx-flash, .la-rectangle-horizontal-playful.la-on .la-rectangle-horizontal-playful__fx-flash { animation: la-rectangle-horizontal-playful-flash 1.3s both; }
@keyframes la-rectangle-horizontal-playful-bounce {
  0%, 5% { transform: translate(14px, 12px); animation-timing-function: linear; }
  15.6% { transform: translate(9.7px, 7.7px); animation-timing-function: linear; }
  26% { transform: translate(5.5px, 11.9px); animation-timing-function: linear; }
  36.8% { transform: translate(9.9px, 16.3px); animation-timing-function: linear; }
  58% { transform: translate(18.5px, 7.7px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-rectangle-horizontal-playful-logo-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  58% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  73% { opacity: 0; animation-timing-function: steps(1, end); }
  83% { opacity: 1; animation-timing-function: steps(1, end); }
  95% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-rectangle-horizontal-playful-pop {
  0%, 1% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  6%, 86% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95%, 100% { transform: scale(.3); }
}
@keyframes la-rectangle-horizontal-playful-flash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 0; animation-timing-function: steps(1, end); }
  73% { opacity: 1; animation-timing-function: steps(1, end); }
  83% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-horizontal-playful .la-rectangle-horizontal-playful__logo, .la-rectangle-horizontal-playful .la-rectangle-horizontal-playful__fx-logo, .la-rectangle-horizontal-playful .la-rectangle-horizontal-playful__fx-flash { animation: none !important; } }
`

export function RectangleHorizontalPlayfulIcon({ size = 24, animate, className, ...props }: RectangleHorizontalPlayfulIconProps) {
  const id = `la-rectangle-horizontal-playful-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-rectangle-horizontal-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-corner`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect x="16" y="6" width="5" height="3.4" rx="1.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path className="la-rectangle-horizontal-playful__fx-flash" d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="currentColor" mask={`url(#${id}-corner)`} />
      <g className="la-rectangle-horizontal-playful__logo"><rect className="la-rectangle-horizontal-playful__fx-logo" x="-2.5" y="-1.7" width="5" height="3.4" rx="1.2" fill="currentColor" stroke="none" /></g>
    </svg>
  )
}

export default RectangleHorizontalPlayfulIcon
