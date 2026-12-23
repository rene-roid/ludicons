import type { SVGProps } from 'react'

export interface FileBadgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Certified: the page is tipped back and slapped down, then the award seal is peeled off its corner, ribbons askew, and
// pressed back on hard, knocking the page down once more.
const css = `
.la-file-badge__seal { transform-box: view-box; transform-origin: 6px 14px; }
.la-file-badge__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-badge:hover .la-file-badge__page, .la-file-badge.la-on .la-file-badge__page { animation: la-file-badge-handle 1s both; }
.la-file-badge:hover .la-file-badge__seal, .la-file-badge.la-on .la-file-badge__seal { animation: la-file-badge-seal 1s both; }
@keyframes la-file-badge-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 70% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-file-badge-seal {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  52%, 60% { transform: translate(3px, -3px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-badge .la-file-badge__page, .la-file-badge .la-file-badge__seal { animation: none !important; } }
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
        <g className="la-file-badge__seal">
          <path d="m7.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88" />
          <circle cx="6" cy="14" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default FileBadgeIcon
