import { type SVGProps, useId } from 'react'

export interface UtensilsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Table for one: the fork and the knife swing over and are laid one across the other, stay crossed for a beat, and
// swing back side by side.
const css = `
.la-utensils .la-utensils__fork { transform-box: view-box; transform-origin: 7px 12px; }
.la-utensils .la-utensils__knife, .la-utensils .la-utensils__halo { transform-box: view-box; transform-origin: 18.5px 12px; }
.la-utensils:hover .la-utensils__fork, .la-utensils.la-on .la-utensils__fork { animation: la-utensils-fork 0.95s both; }
.la-utensils:hover .la-utensils__knife, .la-utensils.la-on .la-utensils__knife { animation: la-utensils-knife 0.95s both; }
.la-utensils:hover .la-utensils__halo, .la-utensils.la-on .la-utensils__halo { animation: la-utensils-halo 0.95s both; }
@keyframes la-utensils-fork {
  0% { transform: none; animation-timing-function: cubic-bezier(.7, 0, .25, 1); }
  35%, 55% { transform: translate(6.1px, 0.9px) rotate(45deg) scale(.86); animation-timing-function: cubic-bezier(.7, 0, .25, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-utensils-knife {
  0% { transform: none; animation-timing-function: cubic-bezier(.7, 0, .25, 1); }
  35%, 55% { transform: translate(-11.9px, 0.8px) rotate(-45deg) scale(.86); animation-timing-function: cubic-bezier(.7, 0, .25, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-utensils-halo {
  0% { transform: none; animation-timing-function: cubic-bezier(.7, 0, .25, 1); }
  35%, 55% { transform: translate(-11.9px, 0.8px) rotate(-45deg) scale(.86); animation-timing-function: cubic-bezier(.7, 0, .25, 1); }
  92.63%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-utensils .la-utensils__fork, .la-utensils .la-utensils__knife, .la-utensils .la-utensils__halo { animation: none !important; } }
`

export function UtensilsIcon({ size = 24, animate, className, ...props }: UtensilsIconProps) {
  const id = `la-utensils-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-utensils${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-under`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-utensils__halo" stroke="#000" strokeWidth={4.8} fill="#000" d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />
        </mask>
      </defs>
      <g mask={`url(#${id}-under)`}>
        <g className="la-utensils__fork">
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
        </g>
      </g>
      <path className="la-utensils__knife" d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />
    </svg>
  )
}

export default UtensilsIcon
