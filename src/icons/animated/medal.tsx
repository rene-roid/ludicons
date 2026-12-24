import { type SVGProps, useId } from 'react'

export interface MedalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// First place: gold is poured down over the disc, with the 1 standing out of it in white; it shines for a moment
// and runs out again below (award does the same).
const css = `
.la-medal .la-medal__fx-gold { opacity: 0; }
.la-medal:hover .la-medal__fx-gold, .la-medal.la-on .la-medal__fx-gold { animation: la-medal-gold 1.02s both; }
.la-medal:hover .la-medal__pour, .la-medal.la-on .la-medal__pour { animation: la-medal-pour 1.02s both; }
.la-medal:hover .la-medal__bare, .la-medal.la-on .la-medal__bare { animation: la-medal-bare 1.02s both; }
@keyframes la-medal-gold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.22% { opacity: 0; animation-timing-function: steps(1, end); }
  94.31%, 100% { opacity: 0; }
}
@keyframes la-medal-pour {
  0% { transform: none; animation-timing-function: linear; }
  3.92% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  32.35% { transform: translate(0px, 12.4px); animation-timing-function: linear; }
  62.75% { transform: translate(0px, 12.4px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94.12% { transform: translate(0px, 24.8px); animation-timing-function: steps(1, end); }
  94.22%, 100% { transform: none; }
}
@keyframes la-medal-bare {
  0% { transform: none; animation-timing-function: linear; }
  3.92% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  32.35% { transform: translate(0px, 12.4px); animation-timing-function: linear; }
  62.75% { transform: translate(0px, 12.4px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94.12% { transform: translate(0px, 24.8px); animation-timing-function: steps(1, end); }
  94.22%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-medal .la-medal__fx-gold, .la-medal .la-medal__pour, .la-medal .la-medal__bare { animation: none !important; } }
`

export function MedalIcon({ size = 24, animate, className, ...props }: MedalIconProps) {
  const id = `la-medal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-medal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-one`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect className="la-medal__pour" x="5" y="-1" width="14" height="12.4" fill="#fff" stroke="none" />
          <path d="M12 18v-2h-.5" stroke="#000" />
        </mask>
        <mask id={`${id}-rest`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-medal__bare" x="5" y="-1" width="14" height="12.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
      <path d="M11 12 5.12 2.2" />
      <path d="m13 12 5.88-9.8" />
      <path d="M8 7h8" />
      <circle cx="12" cy="17" r="5" />
      <g mask={`url(#${id}-rest)`}>
        <path d="M12 18v-2h-.5" />
      </g>
      <g mask={`url(#${id}-one)`}>
        <circle className="la-medal__fx-gold" cx="12" cy="17" r="5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default MedalIcon
