import { type SVGProps } from 'react'

export interface MessageSquareTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written: the three lines run back to their first letters, from the last one up, and the cursor writes them out
// again, line after line; at the end of the last one it ducks away.
const css = `
.la-message-square-text .la-message-square-text__fx-cursor-bar { transform-box: fill-box; transform-origin: center; }
.la-message-square-text .la-message-square-text__fx-cursor { opacity: 0; }
.la-message-square-text:hover .la-message-square-text__line-1, .la-message-square-text.la-on .la-message-square-text__line-1 { animation: la-message-square-text-line-1 1.05s both; }
.la-message-square-text:hover .la-message-square-text__line-2, .la-message-square-text.la-on .la-message-square-text__line-2 { animation: la-message-square-text-line-2 1.05s both; }
.la-message-square-text:hover .la-message-square-text__line-3, .la-message-square-text.la-on .la-message-square-text__line-3 { animation: la-message-square-text-line-3 1.05s both; }
.la-message-square-text:hover .la-message-square-text__fx-cursor, .la-message-square-text.la-on .la-message-square-text__fx-cursor { animation: la-message-square-text-cursor 1.05s both; }
.la-message-square-text:hover .la-message-square-text__fx-cursor-bar, .la-message-square-text.la-on .la-message-square-text__fx-cursor-bar { animation: la-message-square-text-cursor-bar 1.05s both; }
@keyframes la-message-square-text-line-1 {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  10.48% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.81% { stroke-dasharray: .01 2.1; animation-timing-function: linear; }
  26.67% { stroke-dasharray: .01 2.1; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  41.9%, 100% { stroke-dasharray: 1.05 2.1; }
}
@keyframes la-message-square-text-line-2 {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  5.71% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { stroke-dasharray: .01 2.1; animation-timing-function: linear; }
  46.67% { stroke-dasharray: .01 2.1; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  64.76%, 100% { stroke-dasharray: 1.05 2.1; }
}
@keyframes la-message-square-text-line-3 {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.38% { stroke-dasharray: .01 2.1; animation-timing-function: linear; }
  69.52% { stroke-dasharray: .01 2.1; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  80.95%, 100% { stroke-dasharray: 1.05 2.1; }
}
@keyframes la-message-square-text-cursor {
  0% { opacity: 0; transform: translate(2.6px, 0px); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translate(2.6px, 0px); animation-timing-function: linear; }
  26.67% { opacity: 1; transform: translate(2.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  41.9% { opacity: 1; transform: translate(10.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { opacity: 1; transform: translate(2.6px, 4px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  64.76% { opacity: 1; transform: translate(12.6px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.52% { opacity: 1; transform: translate(2.6px, 8px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  80.95% { opacity: 1; transform: translate(8.6px, 8px); animation-timing-function: steps(1, end); }
  81.05%, 100% { opacity: 0; transform: translate(8.6px, 8px); }
}
@keyframes la-message-square-text-cursor-bar {
  0% { transform: scale(0); animation-timing-function: linear; }
  20% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  26.67% { transform: none; animation-timing-function: linear; }
  83.81% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  96.19%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-text .la-message-square-text__line-1, .la-message-square-text .la-message-square-text__line-2, .la-message-square-text .la-message-square-text__line-3, .la-message-square-text .la-message-square-text__fx-cursor, .la-message-square-text .la-message-square-text__fx-cursor-bar { animation: none !important; } }
`

export function MessageSquareTextIcon({ size = 24, animate, className, ...props }: MessageSquareTextIconProps) {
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
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <path className="la-message-square-text__line-2" pathLength={1} d="M7 11h10" />
      <path className="la-message-square-text__line-3" pathLength={1} d="M7 15h6" />
      <path className="la-message-square-text__line-1" pathLength={1} d="M7 7h8" />
      <g className="la-message-square-text__fx-cursor">
        <path className="la-message-square-text__fx-cursor-bar" d="M7 6.3v1.4" />
      </g>
    </svg>
  )
}

export default MessageSquareTextIcon
