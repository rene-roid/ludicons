import type { SVGProps } from 'react'

export interface FileCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the page is tipped back while the tick presses down and pulls its long stroke into the corner, like a pen at
// the bottom of the mark; then the tick is flicked out, kicking up, and the page is slapped straight by the stroke.
const css = `
.la-file-check__tick { transform-box: view-box; transform-origin: 11px 17px; }
.la-file-check__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-check:hover .la-file-check__page, .la-file-check.la-on .la-file-check__page { animation: la-file-check-handle 1s both; }
.la-file-check:hover .la-file-check__tick, .la-file-check.la-on .la-file-check__tick { animation: la-file-check-tick 1s both; }
.la-file-check:hover .la-file-check__mark, .la-file-check.la-on .la-file-check__mark { animation: la-file-check-flick 1s both; }
@keyframes la-file-check-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translate(-.4px, 1.4px) rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 56% { transform: translate(.6px, -1.8px) rotate(-8deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-file-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  20%, 30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-check .la-file-check__page, .la-file-check .la-file-check__tick, .la-file-check .la-file-check__mark { animation: none !important; } }
`

export function FileCheckIcon({ size = 24, animate, className, ...props }: FileCheckIconProps) {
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
      className={`la-file-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-file-check__page">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <g className="la-file-check__tick">
          <path className="la-file-check__mark" pathLength={1} d="m9 15 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default FileCheckIcon
