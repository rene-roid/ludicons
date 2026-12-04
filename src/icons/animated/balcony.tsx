import { useId, type SVGProps } from 'react'

export interface BalconyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sun glint: a bright double shine creeps onto the arched glass from the left, eases back a hair, then whips across
// the doors and out the other side; the railing answers with a sharp "ting": the handrail jolts up 1.5px and rings
// down in a damped shiver. The shine is clipped to the panes, so it never crosses the frame, the mullion or the rail.
const css = `
.la-balcony .la-balcony__fx-glint { opacity: 0; }
.la-balcony .la-balcony__rail { transform-box: view-box; transform-origin: 12px 15px; }
.la-balcony:hover .la-balcony__fx-glint, .la-balcony.la-on .la-balcony__fx-glint { animation: la-balcony-glint 1s both; }
.la-balcony:hover .la-balcony__rail, .la-balcony.la-on .la-balcony__rail { animation: la-balcony-ting 1s both; }
@keyframes la-balcony-glint {
  0% { opacity: 1; transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.4, .2, .6, .9); }
  36% { opacity: 1; transform: translateX(4.2px); animation-timing-function: ease-in-out; }
  43% { opacity: 1; transform: translateX(3.2px); animation-timing-function: cubic-bezier(.7, 0, .9, .5); }
  53% { opacity: 1; transform: translateX(17.5px); animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; transform: translateX(17.5px); }
}
@keyframes la-balcony-ting {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: translateY(-1.5px); animation-timing-function: ease-in-out; }
  57% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  61% { transform: translateY(-.75px); animation-timing-function: ease-in-out; }
  65% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  69% { transform: translateY(-.3px); animation-timing-function: ease-in-out; }
  73% { transform: translateY(.15px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-balcony .la-balcony__fx-glint, .la-balcony .la-balcony__rail { animation: none !important; } }
`

export function BalconyIcon({ size = 24, animate, className, ...props }: BalconyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <clipPath id={`${uid}-glass`}>
          <path d="M7.62 6.6A4.6 4.6 0 0 1 16.38 6.6z" />
          <rect x="7.4" y="9.4" width="3.2" height="4.2" />
          <rect x="13.4" y="9.4" width="3.2" height="4.2" />
        </clipPath>
      </defs>
      <path d="M12 8v14" />
      <path d="M18 15V8A6 6 0 0 0 6 8h12" />
      <path d="M20 15v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5" />
      <path d="M6 8v7" />
      <path d="M8 15v7" />
      <path d="M16 15v7" />
      <path className="la-balcony__rail" d="M3 15h18" />
      <g clipPath={`url(#${uid}-glass)`}>
        <path className="la-balcony__fx-glint" strokeWidth={2.4} strokeLinecap="butt" d="M0 16 9 1" />
        <path className="la-balcony__fx-glint" strokeWidth={1.4} strokeLinecap="butt" d="M3.2 16 12.2 1" />
      </g>
    </svg>
  )
}

export default BalconyIcon
