import { type SVGProps, useId } from 'react'

export interface MousePointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A click: the pointer draws back, darts forward and hits the spot with its tip, and at the hit it turns solid,
// the ink closing in from its outline; it stays pressed for a beat and opens again from the middle.
const css = `
.la-mouse-pointer .la-mouse-pointer__pointer { transform-box: view-box; transform-origin: 21px 21px; }
.la-mouse-pointer .la-mouse-pointer__hole { transform-box: view-box; transform-origin: 9px 9px; }
.la-mouse-pointer .la-mouse-pointer__fx-ink { opacity: 0; }
.la-mouse-pointer:hover .la-mouse-pointer__pointer, .la-mouse-pointer.la-on .la-mouse-pointer__pointer { animation: la-mouse-pointer-pointer 1s both; }
.la-mouse-pointer:hover .la-mouse-pointer__hole, .la-mouse-pointer.la-on .la-mouse-pointer__hole { animation: la-mouse-pointer-hole 1s both; }
.la-mouse-pointer:hover .la-mouse-pointer__fx-ink, .la-mouse-pointer.la-on .la-mouse-pointer__fx-ink { animation: la-mouse-pointer-ink 1s both; }
@keyframes la-mouse-pointer-pointer {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: scale(0.8); stroke-width: 2.5px; animation-timing-function: linear; }
  30% { transform: scale(0.8); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.6, 0, .5, 1); }
  44%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-mouse-pointer-hole {
  0% { transform: none; animation-timing-function: linear; }
  39% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  53% { transform: scale(0); animation-timing-function: linear; }
  70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.9% { opacity: 1; animation-timing-function: steps(1, end); }
  96.1% { opacity: 0; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer .la-mouse-pointer__pointer, .la-mouse-pointer .la-mouse-pointer__hole, .la-mouse-pointer .la-mouse-pointer__fx-ink { animation: none !important; } }
`

export function MousePointerIcon({ size = 24, animate, className, ...props }: MousePointerIconProps) {
  const id = `la-mouse-pointer-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mouse-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-mouse-pointer__hole" fill="#000" stroke="#000" strokeWidth={2} d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01z" />
        </mask>
      </defs>
      <g className="la-mouse-pointer__pointer">
        <path d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01z" />
        <path d="M13.47 13.47 21 21" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-mouse-pointer__fx-ink" fill="currentColor" stroke="none" d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01z" />
        </g>
      </g>
    </svg>
  )
}

export default MousePointerIcon
