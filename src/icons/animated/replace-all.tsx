import { type SVGProps, useId } from 'react'

export interface ReplaceAllIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swapped, the lot: a solid tile grows in the empty slot while the arrow draws back; then the arrow strikes down,
// the tile runs off after it and the three boxes below fill up one after another, hold, and drain to their
// outlines.
const css = `
.la-replace-all .la-replace-all__fx-new { transform-box: view-box; transform-origin: 17.5px 6.5px; transform: scale(0); }
.la-replace-all .la-replace-all__fx-ink-1, .la-replace-all .la-replace-all__fx-ink-2, .la-replace-all .la-replace-all__fx-ink-3 { transform: translateY(-9px); }
.la-replace-all .la-replace-all__fx-ink-1 { opacity: 0; }
.la-replace-all .la-replace-all__fx-ink-2 { opacity: 0; }
.la-replace-all .la-replace-all__fx-ink-3 { opacity: 0; }
.la-replace-all:hover .la-replace-all__fx-new, .la-replace-all.la-on .la-replace-all__fx-new { animation: la-replace-all-fx-new 1.05s both; }
.la-replace-all:hover .la-replace-all__head, .la-replace-all.la-on .la-replace-all__head { animation: la-replace-all-head 1.05s both; }
.la-replace-all:hover .la-replace-all__line, .la-replace-all.la-on .la-replace-all__line { animation: la-replace-all-line 1.05s both; }
.la-replace-all:hover .la-replace-all__fx-ink-1, .la-replace-all.la-on .la-replace-all__fx-ink-1 { animation: la-replace-all-fx-ink-1 1.05s both; }
.la-replace-all:hover .la-replace-all__fx-ink-2, .la-replace-all.la-on .la-replace-all__fx-ink-2 { animation: la-replace-all-fx-ink-2 1.05s both; }
.la-replace-all:hover .la-replace-all__fx-ink-3, .la-replace-all.la-on .la-replace-all__fx-ink-3 { animation: la-replace-all-fx-ink-3 1.05s both; }
@keyframes la-replace-all-fx-new {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 23.81% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .9); }
  40.95% { transform: translateX(-9px); animation-timing-function: steps(1, end); }
  41.9%, 100% { transform: scale(0); }
}
@keyframes la-replace-all-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 25.71% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  39.05% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.95%, 100% { transform: none; }
}
@keyframes la-replace-all-line {
  0% { stroke-dasharray: 10.2 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 25.71% { stroke-dasharray: 10.2 30; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  37.62%, 100% { stroke-dasharray: 10.2 30; stroke-dashoffset: 0; }
}
@keyframes la-replace-all-fx-ink-1 {
  0%, 37.14% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  53.33%, 64.76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.62%, 100% { opacity: 1; transform: translateY(9px); }
}
@keyframes la-replace-all-fx-ink-2 {
  0%, 42.86% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  59.05%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { opacity: 1; transform: translateY(9px); }
}
@keyframes la-replace-all-fx-ink-3 {
  0%, 48.57% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  64.76%, 72.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { opacity: 1; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-replace-all .la-replace-all__fx-new, .la-replace-all .la-replace-all__head, .la-replace-all .la-replace-all__line, .la-replace-all .la-replace-all__fx-ink-1, .la-replace-all .la-replace-all__fx-ink-2, .la-replace-all .la-replace-all__fx-ink-3 { animation: none !important; } }
`

export function ReplaceAllIcon({ size = 24, animate, className, ...props }: ReplaceAllIconProps) {
  const id = `la-replace-all-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-replace-all${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <rect className="la-replace-all__fx-new" x="13" y="2" width="9" height="9" rx="2" fill="currentColor" stroke="none" />
      </g>
      <path className="la-replace-all__head" d="m3 7 3 3 3-3" />
      <path className="la-replace-all__line" d="M6 10V5a2 2 0 0 1 2-2h2" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
      <path d="M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
      <g clipPath={`url(#${id}-box)`} fill="currentColor" stroke="none">
        <path className="la-replace-all__fx-ink-1" d="M3.5 13.5h6v8h-6z" />
        <path className="la-replace-all__fx-ink-2" d="M12 13.5h2.5v8H12z" />
        <path className="la-replace-all__fx-ink-3" d="M17 13.5h2.5v8H17z" />
      </g>
    </svg>
  )
}

export default ReplaceAllIcon
