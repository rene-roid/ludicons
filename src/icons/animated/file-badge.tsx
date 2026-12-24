import type { SVGProps } from 'react'

export interface FileBadgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Awarded: the ribbon rolls up behind the medal as it is lifted toward you, the medal is pressed onto the page and
// turns solid, the ribbon tails drop open under it, and it opens up to a ring again. The roll is a symmetric dash:
// the ribbon is one line running down one tail and up the other.
const css = `
.la-file-badge__medal { transform-box: view-box; transform-origin: 6px 14px; }
.la-file-badge:hover .la-file-badge__page, .la-file-badge.la-on .la-file-badge__page { animation: la-file-badge-knock 1.1s both; }
.la-file-badge:hover .la-file-badge__medal, .la-file-badge.la-on .la-file-badge__medal { animation: la-file-badge-medal 1.1s both; }
.la-file-badge:hover .la-file-badge__face, .la-file-badge.la-on .la-file-badge__face { animation: la-file-badge-ink 1.1s both; }
.la-file-badge:hover .la-file-badge__tails, .la-file-badge.la-on .la-file-badge__tails { animation: la-file-badge-tails 1.1s both; }
@keyframes la-file-badge-knock {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-file-badge-medal {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 27% { transform: scale(1.32); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 100% { transform: none; }
}
@keyframes la-file-badge-ink {
  0%, 32% { r: 3px; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 68% { r: 2px; stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { r: 3px; stroke-width: 2px; }
}
@keyframes la-file-badge-tails {
  0% { stroke-dasharray: .51 0 .51 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 40% { stroke-dasharray: .001 .998 .001 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 99.9% { stroke-dasharray: .51 0 .51 1; }
  100% { stroke-dasharray: 1.05 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-badge .la-file-badge__page, .la-file-badge .la-file-badge__medal, .la-file-badge .la-file-badge__face, .la-file-badge .la-file-badge__tails { animation: none !important; } }
`

export function FileBadgeIcon({ size = 24, animate, className, ...props }: FileBadgeIconProps) {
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
      className={`la-file-badge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-file-badge__page">
        <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.3" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <g className="la-file-badge__medal">
        <path className="la-file-badge__tails" pathLength={1} d="m7.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88" />
        <circle className="la-file-badge__face" cx="6" cy="14" r="3" />
      </g>
    </svg>
  )
}

export default FileBadgeIcon
