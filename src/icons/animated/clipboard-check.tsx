import type { SVGProps } from 'react'

export interface ClipboardCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clipped, then ticked: clipboard's clip is pushed down, held and snaps shut with a clack that knocks the board up;
// with the sheet held fast, the check's long stroke is pulled part way back into its corner while the tick presses
// down like a pen, then flicked out fast as the tick kicks up and to the right, and eases back. The path starts at
// the short stroke, so a positive dash offset pulls the long stroke back (to .42, leaving a 2u stub: further reads as
// a speck).
const css = `
.la-clipboard-check .la-clipboard-check__tick { transform-box: view-box; transform-origin: 11px 16px; }
.la-clipboard-check:hover .la-clipboard-check__clip, .la-clipboard-check.la-on .la-clipboard-check__clip { animation: la-clipboard-check-press 1.2s both; }
.la-clipboard-check:hover .la-clipboard-check__board, .la-clipboard-check.la-on .la-clipboard-check__board { animation: la-clipboard-check-clack 1.2s both; }
.la-clipboard-check:hover .la-clipboard-check__tick, .la-clipboard-check.la-on .la-clipboard-check__tick { animation: la-clipboard-check-tick 1.2s both; }
.la-clipboard-check:hover .la-clipboard-check__mark, .la-clipboard-check.la-on .la-clipboard-check__mark { animation: la-clipboard-check-flick 1.2s both; }
@keyframes la-clipboard-check-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20%, 35% { transform: translateY(2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42%, 100% { transform: none; }
}
@keyframes la-clipboard-check-clack {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(-.9px); animation-timing-function: ease-in-out; }
  62%, 100% { transform: none; }
}
@keyframes la-clipboard-check-tick {
  0%, 46% { transform: none; animation-timing-function: ease-in-out; }
  60%, 63% { transform: translate(-.3px, 1.4px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-clipboard-check-flick {
  0%, 46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  60%, 63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-check .la-clipboard-check__clip, .la-clipboard-check .la-clipboard-check__board, .la-clipboard-check .la-clipboard-check__tick, .la-clipboard-check .la-clipboard-check__mark { animation: none !important; } }
`

export function ClipboardCheckIcon({ size = 24, animate, className, ...props }: ClipboardCheckIconProps) {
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
      className={`la-clipboard-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-check__board">
        <rect className="la-clipboard-check__clip" width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <g className="la-clipboard-check__tick">
          <path className="la-clipboard-check__mark" pathLength={1} d="m9 14 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default ClipboardCheckIcon
