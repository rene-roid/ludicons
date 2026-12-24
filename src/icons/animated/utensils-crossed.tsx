import { type SVGProps, useId } from 'react'

export interface UtensilsCrossedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Table is set: the fork and the knife uncross and stand side by side for a beat, then swing back and are laid one
// across the other.
const css = `
.la-utensils-crossed .la-utensils-crossed__fork, .la-utensils-crossed .la-utensils-crossed__fx-mid { transform-box: view-box; transform-origin: 12px 12px; }
.la-utensils-crossed .la-utensils-crossed__knife, .la-utensils-crossed .la-utensils-crossed__halo { transform-box: view-box; transform-origin: 12.4px 12.4px; }
.la-utensils-crossed .la-utensils-crossed__fx-mid { opacity: 0; }
.la-utensils-crossed:hover .la-utensils-crossed__fork, .la-utensils-crossed.la-on .la-utensils-crossed__fork { animation: la-utensils-crossed-fork 0.95s both; }
.la-utensils-crossed:hover .la-utensils-crossed__knife, .la-utensils-crossed.la-on .la-utensils-crossed__knife { animation: la-utensils-crossed-knife 0.95s both; }
.la-utensils-crossed:hover .la-utensils-crossed__halo, .la-utensils-crossed.la-on .la-utensils-crossed__halo { animation: la-utensils-crossed-halo 0.95s both; }
.la-utensils-crossed:hover .la-utensils-crossed__fx-mid, .la-utensils-crossed.la-on .la-utensils-crossed__fx-mid { animation: la-utensils-crossed-fx-mid 0.95s both; }
@keyframes la-utensils-crossed-fork {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.79%, 50.53% { transform: translate(-5px, 0px) rotate(-45deg) scale(.78); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-utensils-crossed-knife {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.79%, 50.53% { transform: translate(5.4px, 0px) rotate(45deg) scale(.78); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-utensils-crossed-halo {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.79%, 50.53% { transform: translate(5.4px, 0px) rotate(45deg) scale(.78); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-utensils-crossed-fx-mid {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.79%, 50.53% { opacity: 1; transform: translate(-5px, 0px) rotate(-45deg) scale(.78); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.63%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-utensils-crossed .la-utensils-crossed__fork, .la-utensils-crossed .la-utensils-crossed__knife, .la-utensils-crossed .la-utensils-crossed__halo, .la-utensils-crossed .la-utensils-crossed__fx-mid { animation: none !important; } }
`

export function UtensilsCrossedIcon({ size = 24, animate, className, ...props }: UtensilsCrossedIconProps) {
  const id = `la-utensils-crossed-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-utensils-crossed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-under`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-utensils-crossed__halo" stroke="#000" strokeWidth={5.4} fill="#000" d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0zm0 0 7 7" />
        </mask>
      </defs>
      <g className="la-utensils-crossed__fork">
        <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
        <path d="m2.1 21.8 6.4-6.3" />
        <path d="m19 5-7 7" />
      </g>
      <g mask={`url(#${id}-under)`}>
        <path className="la-utensils-crossed__fx-mid" d="m8.5 15.5 3.5-3.5" />
      </g>
      <path className="la-utensils-crossed__knife" d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0zm0 0 7 7" />
    </svg>
  )
}

export default UtensilsCrossedIcon
