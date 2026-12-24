import { type SVGProps, useId } from 'react'

export interface ReplaceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swapped for a new one: a solid tile grows in the empty slot while the arrow draws back; then the arrow strikes
// down, the tile runs off after it and the box below fills up with it, holds, and drains to its outline.
const css = `
.la-replace .la-replace__fx-new { transform-box: view-box; transform-origin: 17.5px 6.5px; transform: scale(0); }
.la-replace .la-replace__fx-ink-1 { transform: translateY(-9px); }
.la-replace .la-replace__fx-ink-1 { opacity: 0; }
.la-replace:hover .la-replace__fx-new, .la-replace.la-on .la-replace__fx-new { animation: la-replace-fx-new 0.97s both; }
.la-replace:hover .la-replace__head, .la-replace.la-on .la-replace__head { animation: la-replace-head 0.97s both; }
.la-replace:hover .la-replace__line, .la-replace.la-on .la-replace__line { animation: la-replace-line 0.97s both; }
.la-replace:hover .la-replace__fx-ink-1, .la-replace.la-on .la-replace__fx-ink-1 { animation: la-replace-fx-ink-1 0.97s both; }
@keyframes la-replace-fx-new {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.65%, 25.77% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .9); }
  44.33% { transform: translateX(-9px); animation-timing-function: steps(1, end); }
  45.36%, 100% { transform: scale(0); }
}
@keyframes la-replace-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.62%, 27.84% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  42.27% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.98%, 100% { transform: none; }
}
@keyframes la-replace-line {
  0% { stroke-dasharray: 10.2 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.62%, 27.84% { stroke-dasharray: 10.2 30; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  40.72%, 100% { stroke-dasharray: 10.2 30; stroke-dashoffset: 0; }
}
@keyframes la-replace-fx-ink-1 {
  0%, 40.21% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  57.73%, 70.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.85%, 100% { opacity: 1; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-replace .la-replace__fx-new, .la-replace .la-replace__head, .la-replace .la-replace__line, .la-replace .la-replace__fx-ink-1 { animation: none !important; } }
`

export function ReplaceIcon({ size = 24, animate, className, ...props }: ReplaceIconProps) {
  const id = `la-replace-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-replace${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-slot`}>
          <path d="M13 2h9v9h-9z" />
        </clipPath>
        <clipPath id={`${id}-box`}>
          <path d="M2 13.5h20v8H2z" />
        </clipPath>
      </defs>
      <path d="M14 4a1 1 0 0 1 1-1" />
      <path d="M15 10a1 1 0 0 1-1-1" />
      <path d="M21 4a1 1 0 0 0-1-1" />
      <path d="M21 9a1 1 0 0 1-1 1" />
      <g clipPath={`url(#${id}-slot)`}>
        <rect className="la-replace__fx-new" x="13" y="2" width="9" height="9" rx="2" fill="currentColor" stroke="none" />
      </g>
      <path className="la-replace__head" d="m3 7 3 3 3-3" />
      <path className="la-replace__line" d="M6 10V5a2 2 0 0 1 2-2h2" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <g clipPath={`url(#${id}-box)`} fill="currentColor" stroke="none">
        <path className="la-replace__fx-ink-1" d="M3.5 13.5h6v8h-6z" />
      </g>
    </svg>
  )
}

export default ReplaceIcon
