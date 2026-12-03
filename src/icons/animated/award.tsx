import type { SVGProps } from 'react'

export interface AwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Torsion pendulum: the rosette is twisted up on its ribbon and let go. It spins round twice like a
// turning coin (the ribbon tails a beat behind, so it visibly twists), unwinds past the front, swings
// back, and comes to rest facing front with a glint.
const css = `
.la-award .la-award__medal, .la-award .la-award__ribbon { transform-box: view-box; transform-origin: 12px 12px; }
.la-award .la-award__fx-glint { transform-box: fill-box; transform-origin: center; opacity: 0; }
.la-award:hover .la-award__medal, .la-award.la-on .la-award__medal { animation: la-award-turn 1.1s both; }
.la-award:hover .la-award__ribbon, .la-award.la-on .la-award__ribbon { animation: la-award-turn 1.1s .05s both; }
.la-award:hover .la-award__fx-glint, .la-award.la-on .la-award__fx-glint { animation: la-award-glint 1.15s both; }
@keyframes la-award-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: scaleX(.8); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  21% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  29% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  37% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  47% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  59% { transform: scaleX(.38); animation-timing-function: ease-in-out; }
  71% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  81% { transform: scaleX(.86); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-award-glint {
  0%, 74% { transform: scale(0); opacity: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78% { opacity: 1; }
  84% { transform: scale(1.2) rotate(45deg); opacity: 1; animation-timing-function: ease-in; }
  96%, 100% { transform: scale(0) rotate(90deg); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-award .la-award__medal, .la-award .la-award__ribbon, .la-award .la-award__fx-glint { animation: none !important; } }
`

export function AwardIcon({ size = 24, animate, className, ...props }: AwardIconProps) {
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
      className={`la-award${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-award__ribbon" d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle className="la-award__medal" cx="12" cy="8" r="6" />
      <path className="la-award__fx-glint" strokeWidth={1.5} d="M19.6 1.3v2.2M18.5 2.4h2.2" />
    </svg>
  )
}

export default AwardIcon
