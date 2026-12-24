import { type SVGProps, useId } from 'react'

export interface CookingPotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the boil: the pot fills with soup, three bubbles rise through it one after another, and the steam lifts the lid
// and lets it down again, twice and gently; then the heat is off and the soup goes down.
const css = `
.la-cooking-pot .la-cooking-pot__lid { transform-box: view-box; transform-origin: 4px 8px; }
.la-cooking-pot .la-cooking-pot__fx-soup { opacity: 0; }
.la-cooking-pot:hover .la-cooking-pot__lid, .la-cooking-pot.la-on .la-cooking-pot__lid { animation: la-cooking-pot-lid 1.1s both; }
.la-cooking-pot:hover .la-cooking-pot__fx-soup, .la-cooking-pot.la-on .la-cooking-pot__fx-soup { animation: la-cooking-pot-soup 1.1s both; }
.la-cooking-pot:hover .la-cooking-pot__bubble-1, .la-cooking-pot.la-on .la-cooking-pot__bubble-1 { animation: la-cooking-pot-bubble-1 1.1s both; }
.la-cooking-pot:hover .la-cooking-pot__bubble-2, .la-cooking-pot.la-on .la-cooking-pot__bubble-2 { animation: la-cooking-pot-bubble-2 1.1s both; }
.la-cooking-pot:hover .la-cooking-pot__bubble-3, .la-cooking-pot.la-on .la-cooking-pot__bubble-3 { animation: la-cooking-pot-bubble-3 1.1s both; }
@keyframes la-cooking-pot-lid {
  0%, 21.82% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.64% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.09% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.82%, 100% { transform: none; }
}
@keyframes la-cooking-pot-soup {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.55%, 70.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  95.64%, 100% { opacity: 0; transform: translateY(9px); }
}
@keyframes la-cooking-pot-bubble-1 {
  0%, 16.36% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50.91% { transform: translateY(-12.5px); animation-timing-function: steps(1, end); }
  51.09%, 100% { transform: none; }
}
@keyframes la-cooking-pot-bubble-2 {
  0%, 25.45% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  61.82% { transform: translateY(-12.5px); animation-timing-function: steps(1, end); }
  62%, 100% { transform: none; }
}
@keyframes la-cooking-pot-bubble-3 {
  0%, 36.36% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  70.91% { transform: translateY(-12.5px); animation-timing-function: steps(1, end); }
  71.09%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cooking-pot .la-cooking-pot__lid, .la-cooking-pot .la-cooking-pot__fx-soup, .la-cooking-pot .la-cooking-pot__bubble-1, .la-cooking-pot .la-cooking-pot__bubble-2, .la-cooking-pot .la-cooking-pot__bubble-3 { animation: none !important; } }
`

export function CookingPotIcon({ size = 24, animate, className, ...props }: CookingPotIconProps) {
  const id = `la-cooking-pot-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cooking-pot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bubbles`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <circle className="la-cooking-pot__bubble-1" cx="8" cy="25" r="1.5" />
            <circle className="la-cooking-pot__bubble-2" cx="12.4" cy="25" r="1.9" />
            <circle className="la-cooking-pot__bubble-3" cx="16" cy="25" r="1.5" />
          </g>
        </mask>
        <clipPath id={`${id}-inside`}>
          <path d="M4 12h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        </clipPath>
      </defs>
      <path d="M2 12h20" />
      <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <g mask={`url(#${id}-bubbles)`}>
        <g clipPath={`url(#${id}-inside)`}>
          <path className="la-cooking-pot__fx-soup" fill="currentColor" stroke="none" d="M3 14.6h18v8H3z" />
        </g>
      </g>
      <g className="la-cooking-pot__lid">
        <path d="m4 8 16-4" />
        <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />
      </g>
    </svg>
  )
}

export default CookingPotIcon
