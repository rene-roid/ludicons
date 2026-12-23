import type { SVGProps } from 'react'

export interface FileBracesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snapped shut: as the page is tipped back the braces draw apart; when it is slapped down they snap together so their arms
// clack in the middle, hold a beat, and ease back apart.
const css = `
.la-file-braces__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-braces:hover .la-file-braces__page, .la-file-braces.la-on .la-file-braces__page { animation: la-file-braces-handle 1s both; }
.la-file-braces:hover .la-file-braces__left, .la-file-braces.la-on .la-file-braces__left { animation: la-file-braces-left 1s both; }
.la-file-braces:hover .la-file-braces__right, .la-file-braces.la-on .la-file-braces__right { animation: la-file-braces-right 1s both; }
@keyframes la-file-braces-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-braces-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 58% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-file-braces-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 58% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-braces .la-file-braces__page, .la-file-braces .la-file-braces__left, .la-file-braces .la-file-braces__right { animation: none !important; } }
`

export function FileBracesIcon({ size = 24, animate, className, ...props }: FileBracesIconProps) {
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
      className={`la-file-braces${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-file-braces__page">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-braces__left" d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
        <path className="la-file-braces__right" d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
      </g>
    </svg>
  )
}

export default FileBracesIcon
