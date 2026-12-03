import type { SVGProps } from 'react'

export interface BalconyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fresh air: someone rattles the French doors, flings them wide so they bang back against the walls and
// bounce, the drapes tied at the door edges billow in on the breeze, then the doors swing shut with a slam that shakes
// the balcony (the drapes are only shown while the doors are open).
// The middle line is one Lucide path (door seam + baluster), so it is swapped for stand-ins while it plays.
const css = `
.la-balcony .la-balcony__fx-door-l, .la-balcony .la-balcony__fx-door-r, .la-balcony .la-balcony__fx-post, .la-balcony .la-balcony__fx-drape-l, .la-balcony .la-balcony__fx-drape-r { opacity: 0; }
.la-balcony .la-balcony__fx-drape-l { transform-box: view-box; transform-origin: 8.6px 12px; }
.la-balcony .la-balcony__fx-drape-r { transform-box: view-box; transform-origin: 15.4px 12px; }
.la-balcony .la-balcony__shake { transform-box: view-box; transform-origin: 12px 22px; }
.la-balcony:hover .la-balcony__mid, .la-balcony.la-on .la-balcony__mid { animation: la-balcony-hide 1.1s both; }
.la-balcony:hover .la-balcony__fx-post, .la-balcony.la-on .la-balcony__fx-post { animation: la-balcony-show 1.1s both; }
.la-balcony:hover .la-balcony__fx-door-l, .la-balcony.la-on .la-balcony__fx-door-l { animation: la-balcony-show 1.1s both, la-balcony-door-l 1.1s both; }
.la-balcony:hover .la-balcony__fx-door-r, .la-balcony.la-on .la-balcony__fx-door-r { animation: la-balcony-show 1.1s both, la-balcony-door-r 1.1s both; }
.la-balcony:hover .la-balcony__fx-drape-l, .la-balcony.la-on .la-balcony__fx-drape-l { animation: la-balcony-billow 1.1s both; }
.la-balcony:hover .la-balcony__fx-drape-r, .la-balcony.la-on .la-balcony__fx-drape-r { animation: la-balcony-billow 1.1s both; }
.la-balcony:hover .la-balcony__shake, .la-balcony.la-on .la-balcony__shake { animation: la-balcony-shake 1.1s both; }
@keyframes la-balcony-hide {
  0%, 99% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-balcony-show {
  0%, 99% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-balcony-door-l {
  0% { transform: none; animation-timing-function: ease-in-out; }
  4% { transform: translateX(.6px); animation-timing-function: ease-in-out; }
  8% { transform: translateX(-.6px); animation-timing-function: ease-in-out; }
  12% { transform: translateX(.5px); animation-timing-function: ease-in-out; }
  16% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { transform: translateX(-4.1px); animation-timing-function: ease-out; }
  32% { transform: translateX(-3.4px); animation-timing-function: ease-in-out; }
  39% { transform: translateX(-3.9px); animation-timing-function: ease-in-out; }
  46%, 62% { transform: translateX(-3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: none; animation-timing-function: ease-out; }
  74% { transform: translateX(-.6px); animation-timing-function: ease-in; }
  79%, 100% { transform: none; }
}
@keyframes la-balcony-door-r {
  0% { transform: none; animation-timing-function: ease-in-out; }
  4% { transform: translateX(.6px); animation-timing-function: ease-in-out; }
  8% { transform: translateX(-.6px); animation-timing-function: ease-in-out; }
  12% { transform: translateX(.5px); animation-timing-function: ease-in-out; }
  16% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { transform: translateX(4.1px); animation-timing-function: ease-out; }
  32% { transform: translateX(3.4px); animation-timing-function: ease-in-out; }
  39% { transform: translateX(3.9px); animation-timing-function: ease-in-out; }
  46%, 62% { transform: translateX(3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: none; animation-timing-function: ease-out; }
  74% { transform: translateX(.6px); animation-timing-function: ease-in; }
  79%, 100% { transform: none; }
}
@keyframes la-balcony-billow {
  0%, 24% { opacity: 0; transform: scaleX(.3); animation-timing-function: ease-out; }
  28% { opacity: 1; transform: scaleX(.6); animation-timing-function: ease-out; }
  36% { opacity: 1; transform: scaleX(1.15); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: scaleX(.7); animation-timing-function: ease-in-out; }
  52% { opacity: 1; transform: scaleX(1.05); animation-timing-function: ease-in-out; }
  60% { opacity: 1; transform: scaleX(.8); animation-timing-function: ease-in; }
  65%, 100% { opacity: 0; transform: scaleX(.3); }
}
@keyframes la-balcony-shake {
  0%, 70% { transform: none; animation-timing-function: ease-out; }
  73% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  77% { transform: rotate(1.6deg); animation-timing-function: ease-in-out; }
  82% { transform: rotate(-.9deg); animation-timing-function: ease-in-out; }
  87% { transform: rotate(.4deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-balcony .la-balcony__mid, .la-balcony .la-balcony__fx-door-l, .la-balcony .la-balcony__fx-door-r, .la-balcony .la-balcony__fx-post, .la-balcony .la-balcony__fx-drape-l, .la-balcony .la-balcony__fx-drape-r, .la-balcony .la-balcony__shake { animation: none !important; } }
`

export function BalconyIcon({ size = 24, animate, className, ...props }: BalconyIconProps) {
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
      className={`la-balcony${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-balcony__shake">
        <path d="M18 15V8A6 6 0 0 0 6 8h12" />
        <path d="M6 8v7" />
        <path className="la-balcony__fx-drape-l" strokeWidth={1.5} d="M8.6 9.2c2.6 1.4 2.6 4.2 0 5.4" />
        <path className="la-balcony__fx-drape-r" strokeWidth={1.5} d="M15.4 9.2c-2.6 1.4-2.6 4.2 0 5.4" />
        <path className="la-balcony__mid" d="M12 8v14" />
        <path className="la-balcony__fx-door-l" d="M12 8v7" />
        <path className="la-balcony__fx-door-r" d="M12 8v7" />
        <path className="la-balcony__fx-post" d="M12 15v7" />
        <path d="M3 15h18" />
        <path d="M20 15v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5" />
        <path d="M8 15v7" />
        <path d="M16 15v7" />
      </g>
    </svg>
  )
}

export default BalconyIcon
