import { type SVGProps, useId } from 'react'

export interface MousePointer2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A click: the pointer draws back, darts forward and hits the spot with its tip, and at the hit it turns solid,
// the ink closing in from its outline; it stays pressed for a beat and opens again from the middle.
const css = `
.la-mouse-pointer-2 .la-mouse-pointer-2__pointer { transform-box: view-box; transform-origin: 21px 21px; }
.la-mouse-pointer-2 .la-mouse-pointer-2__hole { transform-box: view-box; transform-origin: 9px 9px; }
.la-mouse-pointer-2 .la-mouse-pointer-2__fx-ink { opacity: 0; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__pointer, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__pointer { animation: la-mouse-pointer-2-pointer 1s both; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__hole, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__hole { animation: la-mouse-pointer-2-hole 1s both; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__fx-ink, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__fx-ink { animation: la-mouse-pointer-2-ink 1s both; }
@keyframes la-mouse-pointer-2-pointer {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: scale(0.8); stroke-width: 2.5px; animation-timing-function: linear; }
  30% { transform: scale(0.8); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.6, 0, .5, 1); }
  44%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-mouse-pointer-2-hole {
  0% { transform: none; animation-timing-function: linear; }
  39% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  53% { transform: scale(0); animation-timing-function: linear; }
  70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-2-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.9% { opacity: 1; animation-timing-function: steps(1, end); }
  96.1% { opacity: 0; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-2 .la-mouse-pointer-2__pointer, .la-mouse-pointer-2 .la-mouse-pointer-2__hole, .la-mouse-pointer-2 .la-mouse-pointer-2__fx-ink { animation: none !important; } }
`

export function MousePointer2Icon({ size = 24, animate, className, ...props }: MousePointer2IconProps) {
  const id = `la-mouse-pointer-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mouse-pointer-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-mouse-pointer-2__hole" fill="#000" stroke="#000" strokeWidth={2} d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
        </mask>
      </defs>
      <g className="la-mouse-pointer-2__pointer">
        <path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-mouse-pointer-2__fx-ink" fill="currentColor" stroke="none" d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
        </g>
      </g>
    </svg>
  )
}

export default MousePointer2Icon
