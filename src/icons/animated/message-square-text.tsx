import { type SVGProps, useId } from 'react'

export interface MessageSquareTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody loved it: the message comes in, its lines run out one after another, and a heart is stuck on its corner, the way you
// react to a text, and beats twice before it goes.
// The same heart, drawn fatter in a mask, keeps a clear edge round it.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-text .la-message-square-text__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-text .la-message-square-text__fx-love { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-message-square-text:hover .la-message-square-text__bubble, .la-message-square-text.la-on .la-message-square-text__bubble { animation: la-message-square-text-bubble 1.2s both; }
.la-message-square-text:hover .la-message-square-text__l1, .la-message-square-text.la-on .la-message-square-text__l1 { animation: la-message-square-text-l1 1.2s both; }
.la-message-square-text:hover .la-message-square-text__l2, .la-message-square-text.la-on .la-message-square-text__l2 { animation: la-message-square-text-l2 1.2s both; }
.la-message-square-text:hover .la-message-square-text__l3, .la-message-square-text.la-on .la-message-square-text__l3 { animation: la-message-square-text-l3 1.2s both; }
.la-message-square-text:hover .la-message-square-text__fx-love, .la-message-square-text.la-on .la-message-square-text__fx-love { animation: la-message-square-text-love 1.2s both; }
@keyframes la-message-square-text-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-message-square-text-l1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-text-l2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-text-l3 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-text-love {
  0% { opacity: 0; transform: translate(18.4px, 17.6px) scale(.3); animation-timing-function: steps(1, end); }
  39.17% { opacity: 1; transform: translate(18.4px, 17.6px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.5% { opacity: 1; transform: translate(18.4px, 17.6px) scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { opacity: 1; transform: translate(18.4px, 17.6px) scale(.88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.17% { opacity: 1; transform: translate(18.4px, 17.6px) scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33%, 81.67% { opacity: 1; transform: translate(18.4px, 17.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: translate(18.4px, 17.6px) scale(.3); animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; transform: translate(18.4px, 17.6px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-text .la-message-square-text__bubble, .la-message-square-text .la-message-square-text__l1, .la-message-square-text .la-message-square-text__l2, .la-message-square-text .la-message-square-text__l3, .la-message-square-text .la-message-square-text__fx-love { animation: none !important; } }
`

export function MessageSquareTextIcon({ size = 24, animate, className, ...props }: MessageSquareTextIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-message-square-text-halo-${uid}`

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
      className={`la-message-square-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-message-square-text__fx-love" fill="black" stroke="black" strokeWidth={4} d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-message-square-text__bubble">
          <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
          <path className="la-message-square-text__l2" pathLength={1} d="M7 11h10" />
          <path className="la-message-square-text__l3" pathLength={1} d="M7 15h6" />
          <path className="la-message-square-text__l1" pathLength={1} d="M7 7h8" />
        </g>
      </g>
      <path className="la-message-square-text__fx-love" fill="currentColor" strokeWidth={1} d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
    </svg>
  )
}

export default MessageSquareTextIcon
