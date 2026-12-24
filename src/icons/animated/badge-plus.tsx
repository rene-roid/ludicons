import { useId, type SVGProps } from 'react'

export interface BadgePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: the plus is pressed in, then its four arms shoot out together and push ink ahead of them to the
// rim, until the badge is solid round a white plus; the ink clears from the middle.
const css = `
.la-badge-plus .la-badge-plus__plus, .la-badge-plus .la-badge-plus__fx-ink, .la-badge-plus .la-badge-plus__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-plus .la-badge-plus__fx-ink, .la-badge-plus .la-badge-plus__hole { transform: scale(0); }
.la-badge-plus:hover .la-badge-plus__plus, .la-badge-plus.la-on .la-badge-plus__plus { animation: la-badge-plus-plus .95s both; }
.la-badge-plus:hover .la-badge-plus__fx-ink, .la-badge-plus.la-on .la-badge-plus__fx-ink { animation: la-badge-plus-ink .95s both; }
.la-badge-plus:hover .la-badge-plus__hole, .la-badge-plus.la-on .la-badge-plus__hole { animation: la-badge-plus-hole .95s both; }
@keyframes la-badge-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.95%, 25.26% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11%, 63.16% { transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.53%, 100% { transform: none; }
}
@keyframes la-badge-plus-ink {
  0% { transform: scale(0); animation-timing-function: linear; }
  25.26% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26% { transform: none; animation-timing-function: steps(1, end); }
  93.68%, 100% { transform: scale(0); }
}
@keyframes la-badge-plus-hole {
  0% { transform: scale(0); animation-timing-function: linear; }
  63.16% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.58% { transform: none; animation-timing-function: steps(1, end); }
  93.79%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-badge-plus .la-badge-plus__plus, .la-badge-plus .la-badge-plus__fx-ink, .la-badge-plus .la-badge-plus__hole { animation: none !important; } }
`

export function BadgePlusIcon({ size = 24, animate, className, ...props }: BadgePlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-badge-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-badge-plus-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-badge-plus__plus" stroke="#000" d="M12 8v8M8 12h8" />
          <path className="la-badge-plus__hole" fill="#000" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
        <mask id={`la-badge-plus-bare-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-badge-plus__fx-ink" fill="#000" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <path className="la-badge-plus__hole" fill="#fff" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#la-badge-plus-bare-${uid})`}>
        <g className="la-badge-plus__plus">
          <line x1="12" x2="12" y1="8" y2="16" />
          <line x1="8" x2="16" y1="12" y2="12" />
        </g>
      </g>
      <g mask={`url(#la-badge-plus-ink-${uid})`}>
        <path className="la-badge-plus__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgePlusIcon
