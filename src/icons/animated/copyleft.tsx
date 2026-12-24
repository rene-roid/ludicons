import { type SVGProps, useId } from 'react'

export interface CopyleftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All rights reversed: ink closes in from the ring until it is one solid seal, the backwards C is drawn on it in
// white in one stroke, and the seal opens up again from the middle.
const css = `
.la-copyleft .la-copyleft__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-copyleft .la-copyleft__fx-ink { opacity: 0; }
.la-copyleft .la-copyleft__fx-cut { opacity: 0; }
.la-copyleft:hover .la-copyleft__hole, .la-copyleft.la-on .la-copyleft__hole { animation: la-copyleft-hole 1.05s both; }
.la-copyleft:hover .la-copyleft__fx-ink, .la-copyleft.la-on .la-copyleft__fx-ink { animation: la-copyleft-ink 1.05s both; }
.la-copyleft:hover .la-copyleft__fx-cut, .la-copyleft.la-on .la-copyleft__fx-cut { animation: la-copyleft-cut 1.05s both; }
@keyframes la-copyleft-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19%, 70.48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-copyleft-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; }
}
@keyframes la-copyleft-cut {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.35, .2, .4, 1); }
  42%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-copyleft .la-copyleft__hole, .la-copyleft .la-copyleft__fx-ink, .la-copyleft .la-copyleft__fx-cut { animation: none !important; } }
`

export function CopyleftIcon({ size = 24, animate, className, ...props }: CopyleftIconProps) {
  const id = `la-copyleft-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-copyleft${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-copyleft__fx-cut" pathLength={1} d="M9.17 14.83a4 4 0 1 0 0-5.66" />
            <circle className="la-copyleft__hole" cx="12" cy="12" r="10" fill="#000" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-copyleft__hole" cx="12" cy="12" r="10" fill="#fff" stroke="#fff" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M9.17 14.83a4 4 0 1 0 0-5.66" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-copyleft__fx-ink" cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CopyleftIcon
