import type { SVGProps } from 'react'

export interface FileBracesCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snapped shut: file-braces' beat at the page's corner: the braces draw apart as the page is tipped back, then snap together
// so their arms clack when it is slapped down, hold a beat, and ease back apart.
const css = `
.la-file-braces-corner__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-braces-corner:hover .la-file-braces-corner__page, .la-file-braces-corner.la-on .la-file-braces-corner__page { animation: la-file-braces-corner-handle 1s both; }
.la-file-braces-corner:hover .la-file-braces-corner__left, .la-file-braces-corner.la-on .la-file-braces-corner__left { animation: la-file-braces-corner-left 1s both; }
.la-file-braces-corner:hover .la-file-braces-corner__right, .la-file-braces-corner.la-on .la-file-braces-corner__right { animation: la-file-braces-corner-right 1s both; }
@keyframes la-file-braces-corner-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-braces-corner-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 58% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-file-braces-corner-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 58% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-braces-corner .la-file-braces-corner__page, .la-file-braces-corner .la-file-braces-corner__left, .la-file-braces-corner .la-file-braces-corner__right { animation: none !important; } }
`

export function FileBracesCornerIcon({ size = 24, animate, className, ...props }: FileBracesCornerIconProps) {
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
      className={`la-file-braces-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-file-braces-corner__page">
        <path d="M14 22h4a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-braces-corner__left" d="M5 14a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1 1 1 0 0 1 1 1v2a1 1 0 0 0 1 1" />
        <path className="la-file-braces-corner__right" d="M9 22a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1" />
      </g>
    </svg>
  )
}

export default FileBracesCornerIcon
