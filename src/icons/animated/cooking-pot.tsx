import { type SVGProps, useId } from 'react'

export interface CookingPotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the boil: the pot fills with soup, bubbles come up through it thick and fast, and the steam makes the lid
// clatter, down with a clank and blown open again, three times over; then the heat is turned off and the soup goes
// down.
const css = `
.la-cooking-pot .la-cooking-pot__lid { transform-box: view-box; transform-origin: 4px 8px; }
.la-cooking-pot .la-cooking-pot__fx-soup { opacity: 0; }
.la-cooking-pot:hover .la-cooking-pot__lid, .la-cooking-pot.la-on .la-cooking-pot__lid { animation: la-cooking-pot-clatter 1.35s both; }
.la-cooking-pot:hover .la-cooking-pot__pot, .la-cooking-pot.la-on .la-cooking-pot__pot { animation: la-cooking-pot-clank 1.35s both; }
.la-cooking-pot:hover .la-cooking-pot__fx-soup, .la-cooking-pot.la-on .la-cooking-pot__fx-soup { animation: la-cooking-pot-level 1.35s both, la-cooking-pot-soup-show 1.35s both; }
.la-cooking-pot:hover .la-cooking-pot__bubble-1, .la-cooking-pot.la-on .la-cooking-pot__bubble-1 { animation: la-cooking-pot-bubble-1 1.35s both; }
.la-cooking-pot:hover .la-cooking-pot__bubble-2, .la-cooking-pot.la-on .la-cooking-pot__bubble-2 { animation: la-cooking-pot-bubble-2 1.35s both; }
.la-cooking-pot:hover .la-cooking-pot__bubble-3, .la-cooking-pot.la-on .la-cooking-pot__bubble-3 { animation: la-cooking-pot-bubble-3 1.35s both; }
.la-cooking-pot:hover .la-cooking-pot__bubble-4, .la-cooking-pot.la-on .la-cooking-pot__bubble-4 { animation: la-cooking-pot-bubble-4 1.35s both; }
.la-cooking-pot:hover .la-cooking-pot__bubble-5, .la-cooking-pot.la-on .la-cooking-pot__bubble-5 { animation: la-cooking-pot-bubble-5 1.35s both; }
@keyframes la-cooking-pot-clatter {
  0% { transform: none; animation-timing-function: linear; }
  18.89% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  24.44% { transform: translate(0px, 1px) rotate(14deg); animation-timing-function: linear; }
  27.04% { transform: translate(0px, 1px) rotate(14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.07% { transform: none; animation-timing-function: linear; }
  35.93% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  41.48% { transform: translate(0px, 1px) rotate(14deg); animation-timing-function: linear; }
  44.07% { transform: translate(0px, 1px) rotate(14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.11% { transform: none; animation-timing-function: linear; }
  52.96% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  58.52% { transform: translate(0px, 1px) rotate(14deg); animation-timing-function: linear; }
  61.11% { transform: translate(0px, 1px) rotate(14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.15%, 100% { transform: none; }
}
@keyframes la-cooking-pot-clank {
  0% { transform: none; animation-timing-function: linear; }
  24.37% { transform: none; animation-timing-function: steps(1, end); }
  24.44% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.11% { transform: none; animation-timing-function: linear; }
  41.41% { transform: none; animation-timing-function: steps(1, end); }
  41.48% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.15% { transform: none; animation-timing-function: linear; }
  58.44% { transform: none; animation-timing-function: steps(1, end); }
  58.52% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.19%, 100% { transform: none; }
}
@keyframes la-cooking-pot-level {
  0% { transform: translate(0px, 9px); animation-timing-function: linear; }
  2.22% { transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.04% { transform: none; animation-timing-function: linear; }
  75.56% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.59%, 100% { transform: translate(0px, 9px); }
}
@keyframes la-cooking-pot-soup-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.85% { opacity: 1; animation-timing-function: steps(1, end); }
  92.96%, 100% { opacity: 0; }
}
@keyframes la-cooking-pot-bubble-1 {
  0% { transform: none; animation-timing-function: linear; }
  4.44% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  26.67% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  31.11% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  53.33% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  56.3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  78.52% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  78.59%, 100% { transform: none; }
}
@keyframes la-cooking-pot-bubble-2 {
  0% { transform: none; animation-timing-function: linear; }
  13.33% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  35.56% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  41.48% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  63.7% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  63.78%, 100% { transform: none; }
}
@keyframes la-cooking-pot-bubble-3 {
  0% { transform: none; animation-timing-function: linear; }
  7.41% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  29.63% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  34.07% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  56.3% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  59.26% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  81.48% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  81.56%, 100% { transform: none; }
}
@keyframes la-cooking-pot-bubble-4 {
  0% { transform: none; animation-timing-function: linear; }
  22.22% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  44.44% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  50.37% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  72.59% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  72.67%, 100% { transform: none; }
}
@keyframes la-cooking-pot-bubble-5 {
  0% { transform: none; animation-timing-function: linear; }
  25.19% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  47.41% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  47.41% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, 1); }
  69.63% { transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  69.7%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cooking-pot .la-cooking-pot__lid, .la-cooking-pot .la-cooking-pot__pot, .la-cooking-pot .la-cooking-pot__fx-soup, .la-cooking-pot .la-cooking-pot__bubble-1, .la-cooking-pot .la-cooking-pot__bubble-2, .la-cooking-pot .la-cooking-pot__bubble-3, .la-cooking-pot .la-cooking-pot__bubble-4, .la-cooking-pot .la-cooking-pot__bubble-5 { animation: none !important; } }
`

export function CookingPotIcon({ size = 24, animate, className, ...props }: CookingPotIconProps) {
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
      className={`la-cooking-pot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-cooking-pot-bubbles-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g fill="#000" stroke="none">
            <circle className="la-cooking-pot__bubble-1" cx="8" cy="25" r="1.5" />
            <circle className="la-cooking-pot__bubble-2" cx="12.4" cy="25" r="1.9" />
            <circle className="la-cooking-pot__bubble-3" cx="16" cy="25" r="1.4" />
            <circle className="la-cooking-pot__bubble-4" cx="10.2" cy="25" r="1.2" />
            <circle className="la-cooking-pot__bubble-5" cx="14.6" cy="25" r="1.2" />
          </g>
        </mask>
        <clipPath id={`la-cooking-pot-inside-${uid}`}>
          <path d="M4 12h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        </clipPath>
      </defs>
      <g className="la-cooking-pot__pot">
        <path d="M2 12h20" />
        <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
        <g mask={`url(#la-cooking-pot-bubbles-${uid})`}>
          <g clipPath={`url(#la-cooking-pot-inside-${uid})`}>
            <path className="la-cooking-pot__fx-soup" fill="currentColor" stroke="none" d="M3 14.6h18v8H3z" />
          </g>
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
