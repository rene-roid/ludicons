import type { SVGProps } from 'react'

export interface MessageCircleOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the slash pulls out, the bubble heals and starts to say hi, like message-circle, an H, an i, but the slash strikes through it
// and shuts it up in the middle of the word.
// A whole bubble stands in for the cut one while it talks.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-circle-off .la-message-circle-off__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-off .la-message-circle-off__fx-whole { opacity: 0; }
.la-message-circle-off .la-message-circle-off__fx-h { opacity: 0; transform-box: view-box; transform-origin: 8.5px 16px; }
.la-message-circle-off .la-message-circle-off__fx-i { opacity: 0; transform-box: view-box; transform-origin: 14.2px 16px; }
.la-message-circle-off:hover .la-message-circle-off__jolt, .la-message-circle-off.la-on .la-message-circle-off__jolt { animation: la-message-circle-off-jolt 1.15s both; }
.la-message-circle-off:hover .la-message-circle-off__bubble, .la-message-circle-off.la-on .la-message-circle-off__bubble { animation: la-message-circle-off-bubble 1.15s both; }
.la-message-circle-off:hover .la-message-circle-off__cut, .la-message-circle-off.la-on .la-message-circle-off__cut { animation: la-message-circle-off-cut 1.15s both; }
.la-message-circle-off:hover .la-message-circle-off__fx-whole, .la-message-circle-off.la-on .la-message-circle-off__fx-whole { animation: la-message-circle-off-whole 1.15s both; }
.la-message-circle-off:hover .la-message-circle-off__fx-h, .la-message-circle-off.la-on .la-message-circle-off__fx-h { animation: la-message-circle-off-h 1.15s both; }
.la-message-circle-off:hover .la-message-circle-off__fx-i, .la-message-circle-off.la-on .la-message-circle-off__fx-i { animation: la-message-circle-off-i 1.15s both; }
.la-message-circle-off:hover .la-message-circle-off__slash, .la-message-circle-off.la-on .la-message-circle-off__slash { animation: la-message-circle-off-slash 1.15s both; }
@keyframes la-message-circle-off-jolt {
  0%, 69.48% { transform: none; animation-timing-function: steps(1, end); }
  69.57% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.09%, 100% { transform: none; }
}
@keyframes la-message-circle-off-bubble {
  0%, 11.3% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.13% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.17%, 100% { transform: none; }
}
@keyframes la-message-circle-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.57% { opacity: 0; animation-timing-function: steps(1, end); }
  67.83%, 100% { opacity: 1; }
}
@keyframes la-message-circle-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.57% { opacity: 1; animation-timing-function: steps(1, end); }
  67.83%, 100% { opacity: 0; }
}
@keyframes la-message-circle-off-h {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.43%, 64.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64.78%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-circle-off-i {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  35.65% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.09%, 67.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  67.39%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-circle-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  11.39% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  69.57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-off .la-message-circle-off__jolt, .la-message-circle-off .la-message-circle-off__bubble, .la-message-circle-off .la-message-circle-off__cut, .la-message-circle-off .la-message-circle-off__fx-whole, .la-message-circle-off .la-message-circle-off__fx-h, .la-message-circle-off .la-message-circle-off__fx-i, .la-message-circle-off .la-message-circle-off__slash { animation: none !important; } }
`

export function MessageCircleOffIcon({ size = 24, animate, className, ...props }: MessageCircleOffIconProps) {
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
      className={`la-message-circle-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-off__jolt">
        <g className="la-message-circle-off__cut">
          <path d="M4.93 4.929a10 10 0 0 0-1.938 11.412 2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 0 0 11.302-1.989" />
          <path d="M8.35 2.69A10 10 0 0 1 21.3 15.65" />
        </g>
        <g className="la-message-circle-off__bubble">
          <path className="la-message-circle-off__fx-whole" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
          <path className="la-message-circle-off__fx-h" d="M6.4 8v8M6.4 12h4.2M10.6 8v8" />
          <path className="la-message-circle-off__fx-i" d="M14.2 11.8V16M14.2 8h.01" />
        </g>
        <path className="la-message-circle-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MessageCircleOffIcon
