import { useId } from 'react'
import type { SVGProps } from 'react'

export interface RectangleVerticalPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Who's there? The slab is a door: a knob pops onto it, it creaks open on its left-hand hinges, two eyes blink in the dark, and
// it is slammed shut. The leaf is two halves skewed about the hinge, cut out of the dark doorway.
const css = `
.la-rectangle-vertical-playful .la-rectangle-vertical-playful__fx-dark, .la-rectangle-vertical-playful .la-rectangle-vertical-playful__fx-knob { opacity: 0; }
.la-rectangle-vertical-playful .la-rectangle-vertical-playful__top { transform-box: view-box; transform-origin: 5px 2px; }
.la-rectangle-vertical-playful .la-rectangle-vertical-playful__bottom { transform-box: view-box; transform-origin: 5px 22px; }
.la-rectangle-vertical-playful .la-rectangle-vertical-playful__eye { transform-box: fill-box; transform-origin: center; }
.la-rectangle-vertical-playful .la-rectangle-vertical-playful__fx-knob { transform-box: fill-box; transform-origin: center; }
.la-rectangle-vertical-playful:hover .la-rectangle-vertical-playful__top, .la-rectangle-vertical-playful.la-on .la-rectangle-vertical-playful__top { animation: la-rectangle-vertical-playful-swing-top 1.3s both; }
.la-rectangle-vertical-playful:hover .la-rectangle-vertical-playful__bottom, .la-rectangle-vertical-playful.la-on .la-rectangle-vertical-playful__bottom { animation: la-rectangle-vertical-playful-swing-bottom 1.3s both; }
.la-rectangle-vertical-playful:hover .la-rectangle-vertical-playful__fx-dark, .la-rectangle-vertical-playful.la-on .la-rectangle-vertical-playful__fx-dark { animation: la-rectangle-vertical-playful-dark 1.3s both; }
.la-rectangle-vertical-playful:hover .la-rectangle-vertical-playful__eye, .la-rectangle-vertical-playful.la-on .la-rectangle-vertical-playful__eye { animation: la-rectangle-vertical-playful-blink 1.3s both; }
.la-rectangle-vertical-playful:hover .la-rectangle-vertical-playful__fx-knob, .la-rectangle-vertical-playful.la-on .la-rectangle-vertical-playful__fx-knob { animation: la-rectangle-vertical-playful-knob-on 1.3s both, la-rectangle-vertical-playful-pop 1.3s both; }
.la-rectangle-vertical-playful:hover .la-rectangle-vertical-playful__hand, .la-rectangle-vertical-playful.la-on .la-rectangle-vertical-playful__hand { animation: la-rectangle-vertical-playful-pull 1.3s both; }
@keyframes la-rectangle-vertical-playful-swing-top {
  0%, 8% { transform: skewY(0deg) scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 68% { transform: skewY(24deg) scaleX(.4); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { transform: skewY(0deg) scaleX(1); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-rectangle-vertical-playful-swing-bottom {
  0%, 8% { transform: skewY(0deg) scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 68% { transform: skewY(-24deg) scaleX(.4); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { transform: skewY(0deg) scaleX(1); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-rectangle-vertical-playful-dark {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  78% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-rectangle-vertical-playful-blink {
  0%, 32% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  37%, 47% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-rectangle-vertical-playful-knob-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  88% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-rectangle-vertical-playful-pop {
  0%, 1% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  6%, 80% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88%, 100% { transform: scale(.2); }
}
@keyframes la-rectangle-vertical-playful-pull {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 68% { transform: translate(-6.7px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-vertical-playful .la-rectangle-vertical-playful__top, .la-rectangle-vertical-playful .la-rectangle-vertical-playful__bottom, .la-rectangle-vertical-playful .la-rectangle-vertical-playful__fx-dark, .la-rectangle-vertical-playful .la-rectangle-vertical-playful__eye, .la-rectangle-vertical-playful .la-rectangle-vertical-playful__fx-knob, .la-rectangle-vertical-playful .la-rectangle-vertical-playful__hand { animation: none !important; } }
`

export function RectangleVerticalPlayfulIcon({ size = 24, animate, className, ...props }: RectangleVerticalPlayfulIconProps) {
  const id = `la-rectangle-vertical-playful-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-rectangle-vertical-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-doorway`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-rectangle-vertical-playful__top" x="5" y="2" width="14" height="10.5" fill="#000" stroke="none" />
          <rect className="la-rectangle-vertical-playful__bottom" x="5" y="11.5" width="14" height="10.5" fill="#000" stroke="none" />
          <circle className="la-rectangle-vertical-playful__eye" cx="13" cy="9.5" r="1.25" fill="#000" stroke="none" />
          <circle className="la-rectangle-vertical-playful__eye" cx="16.5" cy="9.5" r="1.25" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-rectangle-vertical-playful__fx-dark" d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="currentColor" stroke="none" mask={`url(#${id}-doorway)`} />
      <rect width="14" height="20" x="5" y="2" rx="2" />
      <g className="la-rectangle-vertical-playful__hand"><circle className="la-rectangle-vertical-playful__fx-knob" cx="15.2" cy="12.5" r="1.2" fill="currentColor" stroke="none" /></g>
    </svg>
  )
}

export default RectangleVerticalPlayfulIcon
