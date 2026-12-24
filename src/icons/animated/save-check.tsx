import { type SVGProps, useId } from 'react'

export interface SaveCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the shutter of the disk slides open, ink rises in it until it is full, and as the shutter closes the ink
// runs out again. Once it is full the tick, pulled back at first, is flicked out.
const css = `
.la-save-check .la-save-check__fx-ink { opacity: 0; }
.la-save-check:hover .la-save-check__shutter, .la-save-check.la-on .la-save-check__shutter { animation: la-save-check-shutter 0.96s both; }
.la-save-check:hover .la-save-check__fx-ink, .la-save-check.la-on .la-save-check__fx-ink { animation: la-save-check-fx-ink 0.96s both; }
.la-save-check:hover .la-save-check__check, .la-save-check.la-on .la-save-check__check { animation: la-save-check-check 0.96s both; }
@keyframes la-save-check-shutter {
  0%, 4.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.96%, 44.79% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.83%, 100% { transform: none; }
}
@keyframes la-save-check-fx-ink {
  0%, 9.38% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  47.92%, 61.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  96.88%, 100% { opacity: 1; transform: translateY(19px); }
}
@keyframes la-save-check-check {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.71%, 44.79% { stroke-dasharray: 1.05 2; stroke-dashoffset: .62; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-save-check .la-save-check__shutter, .la-save-check .la-save-check__fx-ink, .la-save-check .la-save-check__check { animation: none !important; } }
`

export function SaveCheckIcon({ size = 24, animate, className, ...props }: SaveCheckIconProps) {
  const id = `la-save-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-save-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-disk`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="none" />
          <path d="M8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1z" fill="#000" stroke="none" />
          <path className="la-save-check__shutter" d="M7 2h8.5v6H8a1 1 0 0 1-1-1z" fill="#000" stroke="none" />
          <path d="m16 19 2 2 4-4" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <path d="M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4v4.35" />
      <path d="M17 15.13V14a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
      <path className="la-save-check__shutter" d="M7 3v4a1 1 0 0 0 1 1h7" />
      <g mask={`url(#${id}-disk)`}>
        <path className="la-save-check__fx-ink" fill="currentColor" stroke="none" d="M3 3h18v18H3z" />
      </g>
      <path className="la-save-check__check" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default SaveCheckIcon
