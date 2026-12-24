import type { SVGProps } from 'react'

export interface MessageCircleMoreIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing: the three dots hop one after another, and the message they were waiting for is written out in three
// lines of text; it is held long enough to be seen and runs back into the dots.
const css = `
.la-message-circle-more .la-message-circle-more__fx-top, .la-message-circle-more .la-message-circle-more__fx-mid, .la-message-circle-more .la-message-circle-more__fx-low { opacity: 0; }
.la-message-circle-more:hover .la-message-circle-more__one, .la-message-circle-more.la-on .la-message-circle-more__one { animation: la-message-circle-more-one 1.05s both; }
.la-message-circle-more:hover .la-message-circle-more__two, .la-message-circle-more.la-on .la-message-circle-more__two { animation: la-message-circle-more-two 1.05s both; }
.la-message-circle-more:hover .la-message-circle-more__three, .la-message-circle-more.la-on .la-message-circle-more__three { animation: la-message-circle-more-three 1.05s both; }
.la-message-circle-more:hover .la-message-circle-more__fx-top, .la-message-circle-more.la-on .la-message-circle-more__fx-top { animation: la-message-circle-more-top 1.05s both; }
.la-message-circle-more:hover .la-message-circle-more__fx-mid, .la-message-circle-more.la-on .la-message-circle-more__fx-mid { animation: la-message-circle-more-mid 1.05s both; }
.la-message-circle-more:hover .la-message-circle-more__fx-low, .la-message-circle-more.la-on .la-message-circle-more__fx-low { animation: la-message-circle-more-low 1.05s both; }
@keyframes la-message-circle-more-one {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  9.52% { transform: translateY(-3.6px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  19.05%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-message-circle-more-two {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  9.52% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  19.05% { transform: translateY(-3.6px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  28.57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-message-circle-more-three {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  19.05% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  28.57% { transform: translateY(-3.6px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  38.1%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-message-circle-more-top {
  0% { opacity: 0; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  47.62%, 78.1% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  90.48% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  90.57%, 100% { opacity: 0; stroke-dasharray: .1 2.1; }
}
@keyframes la-message-circle-more-mid {
  0% { opacity: 0; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  41.9% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56.19%, 73.33% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  85.71% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; stroke-dasharray: .1 2.1; }
}
@keyframes la-message-circle-more-low {
  0% { opacity: 0; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  50.48% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  60.95%, 68.57% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80.95% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  81.05%, 100% { opacity: 0; stroke-dasharray: .1 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-more .la-message-circle-more__one, .la-message-circle-more .la-message-circle-more__two, .la-message-circle-more .la-message-circle-more__three, .la-message-circle-more .la-message-circle-more__fx-top, .la-message-circle-more .la-message-circle-more__fx-mid, .la-message-circle-more .la-message-circle-more__fx-low { animation: none !important; } }
`

export function MessageCircleMoreIcon({ size = 24, animate, className, ...props }: MessageCircleMoreIconProps) {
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
      className={`la-message-circle-more${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <path className="la-message-circle-more__one" d="M8 12h.01" />
      <path className="la-message-circle-more__two" d="M12 12h.01" />
      <path className="la-message-circle-more__three" d="M16 12h.01" />
      <path className="la-message-circle-more__fx-top" pathLength={1} d="M8 8h7" />
      <path className="la-message-circle-more__fx-mid" pathLength={1} d="M8 12h8" />
      <path className="la-message-circle-more__fx-low" pathLength={1} d="M8 16h5" />
    </svg>
  )
}

export default MessageCircleMoreIcon
