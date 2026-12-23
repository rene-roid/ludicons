import type { SVGProps } from 'react'

export interface FileCheckCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: file-check's beat with the tick at the page's corner: the page is tipped back while the tick presses down and
// pulls its long stroke in, then the tick is flicked out, kicking up, and the page is slapped straight by the stroke.
const css = `
.la-file-check-corner__tick { transform-box: view-box; transform-origin: 16px 22px; }
.la-file-check-corner__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-check-corner:hover .la-file-check-corner__page, .la-file-check-corner.la-on .la-file-check-corner__page { animation: la-file-check-corner-handle 1s both; }
.la-file-check-corner:hover .la-file-check-corner__tick, .la-file-check-corner.la-on .la-file-check-corner__tick { animation: la-file-check-corner-tick 1s both; }
.la-file-check-corner:hover .la-file-check-corner__mark, .la-file-check-corner.la-on .la-file-check-corner__mark { animation: la-file-check-corner-flick 1s both; }
@keyframes la-file-check-corner-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-check-corner-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translate(-.4px, .6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 56% { transform: translate(.6px, -1.8px) rotate(-8deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-file-check-corner-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  20%, 30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-check-corner .la-file-check-corner__page, .la-file-check-corner .la-file-check-corner__tick, .la-file-check-corner .la-file-check-corner__mark { animation: none !important; } }
`

export function FileCheckCornerIcon({ size = 24, animate, className, ...props }: FileCheckCornerIconProps) {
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
      className={`la-file-check-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-file-check-corner__page">
        <path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <g className="la-file-check-corner__tick">
          <path className="la-file-check-corner__mark" pathLength={1} d="m14 20 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default FileCheckCornerIcon
