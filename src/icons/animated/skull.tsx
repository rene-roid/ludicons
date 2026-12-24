import { type SVGProps, useId } from 'react'

export interface SkullIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Danger: ink closes in from the rim until the skull is solid with its sockets and nose shining white, it is held
// for a beat, and opens up again from the middle.
const css = `
.la-skull .la-skull__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-skull .la-skull__fx-ink { opacity: 0; }
.la-skull:hover .la-skull__hole, .la-skull.la-on .la-skull__hole { animation: la-skull-hole 1s both; }
.la-skull:hover .la-skull__fx-ink, .la-skull.la-on .la-skull__fx-ink { animation: la-skull-fx-ink 1s both; }
@keyframes la-skull-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  30%, 56% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-skull-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-skull .la-skull__hole, .la-skull .la-skull__fx-ink { animation: none !important; } }
`

export function SkullIcon({ size = 24, animate, className, ...props }: SkullIconProps) {
  const id = `la-skull-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-skull${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000" fill="#000">
            <path d="m12.5 17-.5-1-.5 1z" />
            <circle cx="15" cy="12" r="1.1" />
            <circle cx="9" cy="12" r="1.1" />
          </g>
          <path className="la-skull__hole" fill="#000" stroke="#000" d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-skull__hole" fill="#fff" stroke="#fff" d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
        </mask>
      </defs>
      <path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m12.5 17-.5-1-.5 1z" />
        <circle cx="15" cy="12" r="1" />
        <circle cx="9" cy="12" r="1" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-skull__fx-ink" fill="currentColor" stroke="none" d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
      </g>
    </svg>
  )
}

export default SkullIcon
