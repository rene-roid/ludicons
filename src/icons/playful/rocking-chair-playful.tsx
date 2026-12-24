import type { SVGProps } from 'react'

export interface RockingChairPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The best seat in the house: a cat hops up onto the seat, the chair tips back under it and rocks it to and fro with its
// tail swinging along, then the cat hops off and the chair comes to rest.
const css = `
.la-rocking-chair-playful .la-rocking-chair-playful__chair { transform-box: view-box; transform-origin: 12px 7px; }
.la-rocking-chair-playful .la-rocking-chair-playful__fx-cat { opacity: 0; transform-box: view-box; transform-origin: 13.5px 12px; }
.la-rocking-chair-playful .la-rocking-chair-playful__fx-cat-tail { transform-box: view-box; transform-origin: 15.6px 11px; }
.la-rocking-chair-playful:hover .la-rocking-chair-playful__chair, .la-rocking-chair-playful.la-on .la-rocking-chair-playful__chair { animation: la-rocking-chair-playful-chair 1.4s both; }
.la-rocking-chair-playful:hover .la-rocking-chair-playful__fx-cat, .la-rocking-chair-playful.la-on .la-rocking-chair-playful__fx-cat { animation: la-rocking-chair-playful-cat 1.4s both; }
.la-rocking-chair-playful:hover .la-rocking-chair-playful__fx-cat-tail, .la-rocking-chair-playful.la-on .la-rocking-chair-playful__fx-cat-tail { animation: la-rocking-chair-playful-cat-tail 1.4s both; }
@keyframes la-rocking-chair-playful-chair {
  0% { transform: rotate(0deg); animation-timing-function: linear; }
  13.57% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.71% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.86% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.71% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: rotate(0deg); }
  100% { transform: rotate(0deg); }
}
@keyframes la-rocking-chair-playful-cat {
  0% { opacity: 0; transform: translate(5px, -1px) scale(.35); animation-timing-function: steps(1, end); }
  2.86% { opacity: 1; transform: translate(5px, -1px) scale(.35); animation-timing-function: ease-out; }
  8.57% { opacity: 1; transform: translate(2px, -1.6px) scale(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  71.43% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: ease-out; }
  77.14% { opacity: 1; transform: translate(2px, -1.6px) scale(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.86% { opacity: 1; transform: translate(5.5px, 1px) scale(.35); animation-timing-function: steps(1, end); }
  82.93% { opacity: 0; transform: translate(5.5px, 1px) scale(.35); }
  100% { opacity: 0; transform: translate(5.5px, 1px) scale(.35); }
}
@keyframes la-rocking-chair-playful-cat-tail {
  0% { transform: rotate(0deg); animation-timing-function: linear; }
  14.29% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.14% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.29% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.14% { transform: rotate(0deg); }
  100% { transform: rotate(0deg); }
}
@media (prefers-reduced-motion: reduce) { .la-rocking-chair-playful .la-rocking-chair-playful__chair, .la-rocking-chair-playful .la-rocking-chair-playful__fx-cat, .la-rocking-chair-playful .la-rocking-chair-playful__fx-cat-tail { animation: none !important; } }
`

export function RockingChairPlayfulIcon({ size = 24, animate, className, ...props }: RockingChairPlayfulIconProps) {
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
      className={`la-rocking-chair-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rocking-chair-playful__chair">
        <path d="m15 13 3.708 7.416" />
        <path d="M3 19a15 15 0 0 0 18 0" />
        <path d="m3 2 3.21 9.633A2 2 0 0 0 8.109 13H18" />
        <path d="m9 13-3.708 7.416" />
        {/* the cat */}
        <g className="la-rocking-chair-playful__fx-cat">
          <path className="la-rocking-chair-playful__fx-cat-body" fill="currentColor" strokeWidth={0.8} d="M10.6 11.8C9.8 9.9 10.6 8.4 11.6 7.6 10.7 6.4 10.8 4.8 11 2.8l1.6 1.1h1.8L16 2.8c.2 2 .3 3.6-.6 4.8 1 .8 1.8 2.3 1 4.2z" />
          <path className="la-rocking-chair-playful__fx-cat-tail" strokeWidth={1.6} d="M15.6 11c2 .2 3.4-.6 3.3-2.2" />
        </g>
      </g>
    </svg>
  )
}

export default RockingChairPlayfulIcon
