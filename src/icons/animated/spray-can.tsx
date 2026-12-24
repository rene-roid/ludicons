import { type SVGProps, useId } from 'react'

export interface SprayCanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spraying: the cap is pressed and a fan of paint shoots out of the nozzle over the drops; the cap comes up, the paint
// flies off behind its last burst, and the drops are left hanging in the air.
const css = `
.la-spray-can .la-spray-can__fx-paint { opacity: 0; }
.la-spray-can:hover .la-spray-can__cap, .la-spray-can.la-on .la-spray-can__cap { animation: la-spray-can-cap 1.0s both; }
.la-spray-can:hover .la-spray-can__fx-paint, .la-spray-can.la-on .la-spray-can__fx-paint { animation: la-spray-can-paint 1.0s both; }
.la-spray-can:hover .la-spray-can__run, .la-spray-can.la-on .la-spray-can__run { animation: la-spray-can-run 1.0s both; }
@keyframes la-spray-can-cap {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16%, 56% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-spray-can-paint {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@keyframes la-spray-can-run {
  0%, 14% { transform: translateX(10px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  36%, 56% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90% { transform: translateX(-10px); animation-timing-function: steps(1, end); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-spray-can .la-spray-can__cap, .la-spray-can .la-spray-can__fx-paint, .la-spray-can .la-spray-can__run { animation: none !important; } }
`

export function SprayCanIcon({ size = 24, animate, className, ...props }: SprayCanIconProps) {
  const id = `la-spray-can-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-spray-can${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-can`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M20 20v-9a3 3 0 0 0-3-3h-2a3 3 0 0 0-3 3v9z" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-run`}>
          <rect className="la-spray-can__run" x="0.5" y="0" width="9.7" height="14" />
        </clipPath>
      </defs>
      <path d="M4 10h.01" />
      <path d="M4 2h.01" />
      <path d="M4 6h.01" />
      <path d="M8 4h.01" />
      <path d="M8 8h.01" />
      <g clipPath={`url(#${id}-run)`}>
        <path className="la-spray-can__fx-paint" d="M9.6 6.4C9 4.6 6.8 2.6 3.8 1.4 2.6 4.6 2.6 7.8 3.8 11 6.8 10 9 8.4 9.6 6.4z" fill="currentColor" strokeWidth={1.2} />
      </g>
      <g mask={`url(#${id}-can)`}>
        <g className="la-spray-can__cap">
          <path d="M14 6h-2" />
          <path d="M18 8.172V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.172" />
        </g>
      </g>
      <path d="m12 19 8-3" />
      <path d="m20 11-8 3" />
      <path d="M20 20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3z" />
    </svg>
  )
}

export default SprayCanIcon
