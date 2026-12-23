import type { SVGProps } from 'react'

export interface FileCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snapped shut: as the page is tipped back the two angle brackets draw apart; when it is slapped down they snap together
// in the middle and lock into one closed diamond, hold a beat, and ease back apart.
const css = `
.la-file-code__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-code:hover .la-file-code__page, .la-file-code.la-on .la-file-code__page { animation: la-file-code-handle 1s both; }
.la-file-code:hover .la-file-code__left, .la-file-code.la-on .la-file-code__left { animation: la-file-code-left 1s both; }
.la-file-code:hover .la-file-code__right, .la-file-code.la-on .la-file-code__right { animation: la-file-code-right 1s both; }
@keyframes la-file-code-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-code-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 58% { transform: translateX(2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-file-code-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 58% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-code .la-file-code__page, .la-file-code .la-file-code__left, .la-file-code .la-file-code__right { animation: none !important; } }
`

export function FileCodeIcon({ size = 24, animate, className, ...props }: FileCodeIconProps) {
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
      className={`la-file-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-file-code__page">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-code__left" d="M10 12.5 8 15l2 2.5" />
        <path className="la-file-code__right" d="m14 12.5 2 2.5-2 2.5" />
      </g>
    </svg>
  )
}

export default FileCodeIcon
