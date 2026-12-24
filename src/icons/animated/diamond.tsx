import { type SVGProps, useId } from 'react'

export interface DiamondIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set, like a keyframe: ink closes in from the outline until the diamond is solid, stays for a beat, and opens up again from the
// middle (same as circle).
const css = `
.la-diamond .la-diamond__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond .la-diamond__fx-ink { opacity: 0; }
.la-diamond:hover .la-diamond__hole, .la-diamond.la-on .la-diamond__hole { animation: la-diamond-hole 0.9s both; }
.la-diamond:hover .la-diamond__fx-ink, .la-diamond.la-on .la-diamond__fx-ink { animation: la-diamond-ink 0.9s both; }
@keyframes la-diamond-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  24%, 48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-diamond-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-diamond .la-diamond__hole, .la-diamond .la-diamond__fx-ink { animation: none !important; } }
`

export function DiamondIcon({ size = 24, animate, className, ...props }: DiamondIconProps) {
  const id = `la-diamond-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-diamond${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-diamond__hole" fill="#000" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
        </mask>
      </defs>
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
      <g mask={`url(#${id}-ink)`}>
        <path className="la-diamond__fx-ink" fill="currentColor" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
      </g>
    </svg>
  )
}

export default DiamondIcon
