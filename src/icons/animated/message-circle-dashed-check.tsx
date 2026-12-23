import type { SVGProps } from 'react'

export interface MessageCircleDashedCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A draft approved: the bubble crouches onto the tip of its tail, leaning back, and pops up out of it tipping forward (shared by message-*).
// The tick's long stroke is pulled part way back while the bubble crouches, and is flicked out as it pops up; the flick seals
// the draft, all its dashes stretching until the outline is solid. It holds, then breaks back into dashes.
// The gaps are filled by stand-in arcs of message-circle's outline that start hidden inside a dash's round cap.
const css = `
.la-message-circle-dashed-check .la-message-circle-dashed-check__fx-gap { opacity: 0; }
.la-message-circle-dashed-check .la-message-circle-dashed-check__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__bubble, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__bubble { animation: la-message-circle-dashed-check-say 1.15s both; }
@keyframes la-message-circle-dashed-check-say {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 46% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-dashed-check .la-message-circle-dashed-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__tick, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__tick { animation: la-message-circle-dashed-check-tick 1.15s both; }
@keyframes la-message-circle-dashed-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translate(-.3px, 1.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 46% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__mark, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__mark { animation: la-message-circle-dashed-check-flick 1.15s both; }
@keyframes la-message-circle-dashed-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  22%, 26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__fx-gap, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__fx-gap { animation: la-message-circle-dashed-check-join 1.15s both; }
@keyframes la-message-circle-dashed-check-join {
  0%, 30% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  31% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  46%, 70% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-dashed-check .la-message-circle-dashed-check__bubble, .la-message-circle-dashed-check .la-message-circle-dashed-check__tick, .la-message-circle-dashed-check .la-message-circle-dashed-check__mark, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-gap { animation: none !important; } }
`

export function MessageCircleDashedCheckIcon({ size = 24, animate, className, ...props }: MessageCircleDashedCheckIconProps) {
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
      className={`la-message-circle-dashed-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-dashed-check__bubble">
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
        <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
        <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" />
        <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
        <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" />
        <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
        <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
        <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" />
        <path className="la-message-circle-dashed-check__fx-gap" pathLength={1} d="M2.986 17.818 3.086 17.509A2 2 0 0 0 2.992 16.342A10 10 0 0 1 2.182 13.9" />
        <path className="la-message-circle-dashed-check__fx-gap" pathLength={1} d="M6.163 21.117 6.67 20.969A2 2 0 0 1 7.769 21.061A10 10 0 0 0 10.1 21.818" />
        <path className="la-message-circle-dashed-check__fx-gap" pathLength={1} d="M2.182 10.1A10 10 0 0 1 3.721 6.391" />
        <path className="la-message-circle-dashed-check__fx-gap" pathLength={1} d="M13.9 21.818A10 10 0 0 0 17.58 20.3" />
        <path className="la-message-circle-dashed-check__fx-gap" pathLength={1} d="M6.421 3.701A10 10 0 0 1 10.1 2.182" />
        <path className="la-message-circle-dashed-check__fx-gap" pathLength={1} d="M20.28 17.61A10 10 0 0 0 21.818 13.9" />
        <path className="la-message-circle-dashed-check__fx-gap" pathLength={1} d="M13.9 2.182A10 10 0 0 1 17.609 3.72" />
        <path className="la-message-circle-dashed-check__fx-gap" pathLength={1} d="M21.818 10.1A10 10 0 0 0 20.299 6.42" />
        <g className="la-message-circle-dashed-check__tick">
          <path className="la-message-circle-dashed-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleDashedCheckIcon
