import { type SVGProps, useId } from 'react'

export interface CreativeCommonsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Free to share: ink closes in from the ring until it is one solid seal, the two Cs are written on it in white, one
// after the other, and the seal opens up again from the middle (as copyleft).
const css = `
.la-creative-commons .la-creative-commons__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-creative-commons .la-creative-commons__fx-ink { opacity: 0; }
.la-creative-commons .la-creative-commons__fx-cut-1, .la-creative-commons .la-creative-commons__fx-cut-2 { opacity: 0; }
.la-creative-commons:hover .la-creative-commons__hole, .la-creative-commons.la-on .la-creative-commons__hole { animation: la-creative-commons-hole 1.05s both; }
.la-creative-commons:hover .la-creative-commons__fx-ink, .la-creative-commons.la-on .la-creative-commons__fx-ink { animation: la-creative-commons-ink 1.05s both; }
.la-creative-commons:hover .la-creative-commons__fx-cut-1, .la-creative-commons.la-on .la-creative-commons__fx-cut-1 { animation: la-creative-commons-cut-1 1.05s both; }
.la-creative-commons:hover .la-creative-commons__fx-cut-2, .la-creative-commons.la-on .la-creative-commons__fx-cut-2 { animation: la-creative-commons-cut-2 1.05s both; }
@keyframes la-creative-commons-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19%, 70.48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-creative-commons-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; }
}
@keyframes la-creative-commons-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.35, .2, .4, 1); }
  31%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-creative-commons-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.35, .2, .4, 1); }
  45%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-creative-commons .la-creative-commons__hole, .la-creative-commons .la-creative-commons__fx-ink, .la-creative-commons .la-creative-commons__fx-cut-1, .la-creative-commons .la-creative-commons__fx-cut-2 { animation: none !important; } }
`

export function CreativeCommonsIcon({ size = 24, animate, className, ...props }: CreativeCommonsIconProps) {
  const id = `la-creative-commons-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-creative-commons${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-creative-commons__fx-cut-1" pathLength={1} d="M10 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" />
            <path className="la-creative-commons__fx-cut-2" pathLength={1} d="M17 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" />
            <circle className="la-creative-commons__hole" cx="12" cy="12" r="10" fill="#000" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-creative-commons__hole" cx="12" cy="12" r="10" fill="#fff" stroke="#fff" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M10 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" />
        <path d="M17 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-creative-commons__fx-ink" cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CreativeCommonsIcon
