import { useId, type SVGProps } from 'react'

export interface DessertIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hot chocolate sauce: the old drips are drawn back up and the scoop is bare; then thick dark sauce wells out from under
// the cherry and runs down over it, every drip racing to its place, and sets.
const css = `
.la-dessert .la-dessert__fx-scoop { opacity: 0; }
.la-dessert .la-dessert__fx-drips { opacity: 0; }
.la-dessert .la-dessert__fx-pour, .la-dessert .la-dessert__fx-dry { opacity: 0; }
.la-dessert:hover .la-dessert__sauce, .la-dessert.la-on .la-dessert__sauce { animation: la-dessert-sauce 1.1s both; }
.la-dessert:hover .la-dessert__fx-scoop, .la-dessert.la-on .la-dessert__fx-scoop { animation: la-dessert-fx-scoop 1.1s both; }
.la-dessert:hover .la-dessert__fx-drips, .la-dessert.la-on .la-dessert__fx-drips { animation: la-dessert-fx-drips 1.1s both; }
.la-dessert:hover .la-dessert__fx-pour, .la-dessert.la-on .la-dessert__fx-pour { animation: la-dessert-fx-pour 1.1s both; }
.la-dessert:hover .la-dessert__fx-dry, .la-dessert.la-on .la-dessert__fx-dry { animation: la-dessert-dry 1.1s both; }
@keyframes la-dessert-sauce {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-dessert-fx-scoop {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  62% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-dessert-fx-drips {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.36% { opacity: 1; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  16.45% { opacity: 0; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-15px); }
}
@keyframes la-dessert-fx-pour {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  23.64% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  60%, 97% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-dessert-dry {
  0%, 66% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: translateY(17px); }
}
@media (prefers-reduced-motion: reduce) { .la-dessert .la-dessert__sauce, .la-dessert .la-dessert__fx-scoop, .la-dessert .la-dessert__fx-drips, .la-dessert .la-dessert__fx-pour, .la-dessert .la-dessert__fx-dry { animation: none !important; } }
`

export function DessertIcon({ size = 24, animate, className, ...props }: DessertIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-dessert${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-dessert-scoop-${id}`}><path d="M1.5 13a10.5 10.5 0 0 1 21 0v6h-21z" /></clipPath>
        <clipPath id={`la-dessert-dry-${id}`}><path className="la-dessert__fx-dry" d="M0 0h24v24H0z" /></clipPath>
        <mask id={`la-dessert-cherry-${id}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <circle cx="12" cy="4" r="4.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-dessert__sauce" d="M10.162 3.167A10 10 0 0 0 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4-.006 10 10 0 0 0-8.161-9.826" />
      <path d="M20.804 14.869a9 9 0 0 1-17.608 0" />
      {/* the bare scoop, the old drips and the dark sauce, both clipped to the scoop */}
      <path className="la-dessert__fx-scoop" d="M10.162 3.167A10 10 0 0 0 2 13q0 1 .6 1.6M22 12.994a10 10 0 0 0-8.161-9.826M22 12.994q0 1-.6 1.6" />
      <g clipPath={`url(#la-dessert-scoop-${id})`}>
        <path className="la-dessert__fx-drips" d="M2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4-.006" />
        <g mask={`url(#la-dessert-cherry-${id})`}>
          <g clipPath={`url(#la-dessert-dry-${id})`}>
            <path className="la-dessert__fx-pour" fill="currentColor" d="M22 13V2H2v11a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4-.006" />
          </g>
        </g>
      </g>
      <circle cx="12" cy="4" r="2" />
    </svg>
  )
}

export default DessertIcon
