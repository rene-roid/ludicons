import { type SVGProps, useId } from 'react'

export interface SavePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the shutter of the disk slides open, ink rises in it until it is full, and as the shutter closes the ink
// runs out again. The plus is pressed in as it starts and springs back when the disk is full.
const css = `
.la-save-plus .la-save-plus__fx-ink { opacity: 0; }
.la-save-plus .la-save-plus__plus { transform-box: view-box; transform-origin: 19px 19px; }
.la-save-plus:hover .la-save-plus__shutter, .la-save-plus.la-on .la-save-plus__shutter { animation: la-save-plus-shutter 0.96s both; }
.la-save-plus:hover .la-save-plus__fx-ink, .la-save-plus.la-on .la-save-plus__fx-ink { animation: la-save-plus-fx-ink 0.96s both; }
.la-save-plus:hover .la-save-plus__plus, .la-save-plus.la-on .la-save-plus__plus { animation: la-save-plus-plus 0.96s both; }
@keyframes la-save-plus-shutter {
  0%, 4.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.96%, 44.79% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.83%, 100% { transform: none; }
}
@keyframes la-save-plus-fx-ink {
  0%, 9.38% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  47.92%, 61.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  96.88%, 100% { opacity: 1; transform: translateY(19px); }
}
@keyframes la-save-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.63%, 34.38% { transform: scale(.62); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-save-plus .la-save-plus__shutter, .la-save-plus .la-save-plus__fx-ink, .la-save-plus .la-save-plus__plus { animation: none !important; } }
`

export function SavePlusIcon({ size = 24, animate, className, ...props }: SavePlusIconProps) {
  const id = `la-save-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-save-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-disk`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="none" />
          <path d="M8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1z" fill="#000" stroke="none" />
          <path className="la-save-plus__shutter" d="M7 2h8.5v6H8a1 1 0 0 1-1-1z" fill="#000" stroke="none" />
          <path d="M19 22v-6M22 19h-6" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <path d="M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V12" />
      <path d="M16 13H8a1 1 0 0 0-1 1v7" />
      <path className="la-save-plus__shutter" d="M7 3v4a1 1 0 0 0 1 1h7" />
      <g mask={`url(#${id}-disk)`}>
        <path className="la-save-plus__fx-ink" fill="currentColor" stroke="none" d="M3 3h18v18H3z" />
      </g>
      <g className="la-save-plus__plus">
        <path d="M19 22v-6" />
        <path d="M22 19h-6" />
      </g>
    </svg>
  )
}

export default SavePlusIcon
