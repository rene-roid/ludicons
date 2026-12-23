import type { SVGProps } from 'react'

export interface MessageCircleOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the slash pulls back up into its top-left end and the bubble heals whole behind it. It starts to speak, crouching onto the
// tip of its tail and popping up (shared by message-*), but the slash swipes back down across it, each cut opening as the
// tip reaches it, and the bubble is knocked still.
// The gaps are filled by arcs of the same circle, shown with steps() as the slash's tip passes them.
const css = `
.la-message-circle-off .la-message-circle-off__fx-gap-tl, .la-message-circle-off .la-message-circle-off__fx-gap-br { opacity: 0; }
.la-message-circle-off:hover .la-message-circle-off__sign, .la-message-circle-off.la-on .la-message-circle-off__sign { animation: la-message-circle-off-jolt 1.15s both; }
@keyframes la-message-circle-off-jolt {
  0%, 70% { transform: none; animation-timing-function: steps(1, end); }
  70.1% { transform: translate(.9px, .9px); animation-timing-function: steps(1, end); }
  78%, 100% { transform: none; }
}
.la-message-circle-off .la-message-circle-off__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-off:hover .la-message-circle-off__bubble, .la-message-circle-off.la-on .la-message-circle-off__bubble { animation: la-message-circle-off-say 1.15s both; }
@keyframes la-message-circle-off-say {
  0%, 16% { transform: none; animation-timing-function: ease-in-out; }
  34%, 37% { transform: scale(.86) rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 51% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  61%, 100% { transform: none; }
}
.la-message-circle-off:hover .la-message-circle-off__slash, .la-message-circle-off.la-on .la-message-circle-off__slash { animation: la-message-circle-off-slash 1.15s both; }
@keyframes la-message-circle-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  17%, 57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
.la-message-circle-off:hover .la-message-circle-off__fx-gap-br, .la-message-circle-off.la-on .la-message-circle-off__fx-gap-br { animation: la-message-circle-off-heal-br 1.15s both; }
@keyframes la-message-circle-off-heal-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; }
}
.la-message-circle-off:hover .la-message-circle-off__fx-gap-tl, .la-message-circle-off.la-on .la-message-circle-off__fx-gap-tl { animation: la-message-circle-off-heal-tl 1.15s both; }
@keyframes la-message-circle-off-heal-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  63.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-off .la-message-circle-off__sign, .la-message-circle-off .la-message-circle-off__bubble, .la-message-circle-off .la-message-circle-off__slash, .la-message-circle-off .la-message-circle-off__fx-gap-br, .la-message-circle-off .la-message-circle-off__fx-gap-tl { animation: none !important; } }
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
      <g className="la-message-circle-off__sign">
        <g className="la-message-circle-off__bubble">
          <path d="M4.93 4.929a10 10 0 0 0-1.938 11.412 2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 0 0 11.302-1.989" />
          <path d="M8.35 2.69A10 10 0 0 1 21.3 15.65" />
          <path className="la-message-circle-off__fx-gap-tl" d="M4.93 4.929A10 10 0 0 1 8.35 2.69" />
          <path className="la-message-circle-off__fx-gap-br" d="M21.3 15.65A10 10 0 0 1 19.071 19.071" />
        </g>
        <path className="la-message-circle-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MessageCircleOffIcon
