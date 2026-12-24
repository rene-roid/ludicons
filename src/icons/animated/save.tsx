import { type SVGProps, useId } from 'react'

export interface SaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the shutter of the disk slides open, ink rises in it until it is full, and as the shutter closes the ink
// runs out again. The other save-* disks work the same way.
const css = `
.la-save .la-save__fx-ink { opacity: 0; }
.la-save:hover .la-save__shutter, .la-save.la-on .la-save__shutter { animation: la-save-shutter 0.96s both; }
.la-save:hover .la-save__fx-ink, .la-save.la-on .la-save__fx-ink { animation: la-save-fx-ink 0.96s both; }
@keyframes la-save-shutter {
  0%, 4.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.96%, 44.79% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.83%, 100% { transform: none; }
}
@keyframes la-save-fx-ink {
  0%, 9.38% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  47.92%, 61.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  96.88%, 100% { opacity: 1; transform: translateY(19px); }
}
@media (prefers-reduced-motion: reduce) { .la-save .la-save__shutter, .la-save .la-save__fx-ink { animation: none !important; } }
`

export function SaveIcon({ size = 24, animate, className, ...props }: SaveIconProps) {
  const id = `la-save-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-save${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-disk`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="none" />
          <path d="M8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1z" fill="#000" stroke="none" />
          <path className="la-save__shutter" d="M7 2h8.5v6H8a1 1 0 0 1-1-1z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
      <path className="la-save__shutter" d="M7 3v4a1 1 0 0 0 1 1h7" />
      <g mask={`url(#${id}-disk)`}>
        <path className="la-save__fx-ink" fill="currentColor" stroke="none" d="M3 3h18v18H3z" />
      </g>
    </svg>
  )
}

export default SaveIcon
