import { useId, type SVGProps } from 'react'

export interface BadgeMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One taken away: the badge fills up solid while the bar draws in to its middle; the bar shoots out in white
// across the full badge, and the ink is cleared out above and below it.
const css = `
.la-badge-minus .la-badge-minus__bar, .la-badge-minus .la-badge-minus__hole, .la-badge-minus .la-badge-minus__band { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-minus .la-badge-minus__fx-ink { opacity: 0; }
.la-badge-minus .la-badge-minus__band { transform: scaleY(0); }
.la-badge-minus:hover .la-badge-minus__fx-ink, .la-badge-minus.la-on .la-badge-minus__fx-ink { animation: la-badge-minus-ink .88s both; }
.la-badge-minus:hover .la-badge-minus__hole, .la-badge-minus.la-on .la-badge-minus__hole { animation: la-badge-minus-hole .88s both; }
.la-badge-minus:hover .la-badge-minus__bar, .la-badge-minus.la-on .la-badge-minus__bar { animation: la-badge-minus-bar .88s both; }
.la-badge-minus:hover .la-badge-minus__band, .la-badge-minus.la-on .la-badge-minus__band { animation: la-badge-minus-band .88s both; }
@keyframes la-badge-minus-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.73%, 100% { opacity: 0; }
}
@keyframes la-badge-minus-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  22.73% { transform: scale(0); animation-timing-function: steps(1, end); }
  97.84%, 100% { transform: none; }
}
@keyframes la-badge-minus-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.73%, 32.95% { transform: scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.45%, 63.64% { transform: scaleX(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.18%, 100% { transform: none; }
}
@keyframes la-badge-minus-band {
  0% { transform: scaleY(0); animation-timing-function: linear; }
  59.09% { transform: scaleY(0); animation-timing-function: steps(1, end); }
  59.2% { transform: scaleY(.22); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95.45%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-minus .la-badge-minus__fx-ink, .la-badge-minus .la-badge-minus__hole, .la-badge-minus .la-badge-minus__bar, .la-badge-minus .la-badge-minus__band { animation: none !important; } }
`

export function BadgeMinusIcon({ size = 24, animate, className, ...props }: BadgeMinusIconProps) {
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
      className={`la-badge-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-badge-minus-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-badge-minus__bar" stroke="#000" d="M8 12h8" />
          <path className="la-badge-minus__hole" fill="#000" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <path className="la-badge-minus__band" fill="#000" stroke="none" d="M0 1h24v22H0z" />
        </mask>
        <mask id={`la-badge-minus-bare-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-minus__hole" fill="#fff" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <path className="la-badge-minus__band" fill="#fff" stroke="none" d="M0 4h24v16H0z" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#la-badge-minus-bare-${uid})`}>
        <line className="la-badge-minus__bar" x1="8" x2="16" y1="12" y2="12" />
      </g>
      <g mask={`url(#la-badge-minus-ink-${uid})`}>
        <path className="la-badge-minus__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgeMinusIcon
