import type { SVGProps } from 'react'

export interface MessageSquareMoreIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing: the three dots hop one after another, and the message they were waiting for is written out in three
// lines of text; it is held long enough to be seen and runs back into the dots.
const css = `
.la-message-square-more .la-message-square-more__fx-top, .la-message-square-more .la-message-square-more__fx-mid, .la-message-square-more .la-message-square-more__fx-low { opacity: 0; }
.la-message-square-more:hover .la-message-square-more__one, .la-message-square-more.la-on .la-message-square-more__one { animation: la-message-square-more-one 1.05s both; }
.la-message-square-more:hover .la-message-square-more__two, .la-message-square-more.la-on .la-message-square-more__two { animation: la-message-square-more-two 1.05s both; }
.la-message-square-more:hover .la-message-square-more__three, .la-message-square-more.la-on .la-message-square-more__three { animation: la-message-square-more-three 1.05s both; }
.la-message-square-more:hover .la-message-square-more__fx-top, .la-message-square-more.la-on .la-message-square-more__fx-top { animation: la-message-square-more-top 1.05s both; }
.la-message-square-more:hover .la-message-square-more__fx-mid, .la-message-square-more.la-on .la-message-square-more__fx-mid { animation: la-message-square-more-mid 1.05s both; }
.la-message-square-more:hover .la-message-square-more__fx-low, .la-message-square-more.la-on .la-message-square-more__fx-low { animation: la-message-square-more-low 1.05s both; }
@keyframes la-message-square-more-one {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  9.52% { transform: translateY(-3.6px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  19.05%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-message-square-more-two {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  9.52% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  19.05% { transform: translateY(-3.6px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  28.57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-message-square-more-three {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  19.05% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  28.57% { transform: translateY(-3.6px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  38.1%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-message-square-more-top {
  0% { opacity: 0; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  47.62%, 78.1% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  90.48% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  90.57%, 100% { opacity: 0; stroke-dasharray: .1 2.1; }
}
@keyframes la-message-square-more-mid {
  0% { opacity: 0; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  41.9% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56.19%, 73.33% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  85.71% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; stroke-dasharray: .1 2.1; }
}
@keyframes la-message-square-more-low {
  0% { opacity: 0; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  50.48% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  60.95%, 68.57% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80.95% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  81.05%, 100% { opacity: 0; stroke-dasharray: .1 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-more .la-message-square-more__one, .la-message-square-more .la-message-square-more__two, .la-message-square-more .la-message-square-more__three, .la-message-square-more .la-message-square-more__fx-top, .la-message-square-more .la-message-square-more__fx-mid, .la-message-square-more .la-message-square-more__fx-low { animation: none !important; } }
`

export function MessageSquareMoreIcon({ size = 24, animate, className, ...props }: MessageSquareMoreIconProps) {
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
      className={`la-message-square-more${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <path className="la-message-square-more__two" d="M12 11h.01" />
      <path className="la-message-square-more__three" d="M16 11h.01" />
      <path className="la-message-square-more__one" d="M8 11h.01" />
      <path className="la-message-square-more__fx-top" pathLength={1} d="M8 7h7" />
      <path className="la-message-square-more__fx-mid" pathLength={1} d="M8 11h8" />
      <path className="la-message-square-more__fx-low" pathLength={1} d="M8 15h5" />
    </svg>
  )
}

export default MessageSquareMoreIcon
