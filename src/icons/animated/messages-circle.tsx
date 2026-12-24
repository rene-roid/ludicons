import type { SVGProps } from 'react'

export interface MessagesCircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A conversation: the second bubble ducks into its tail while the first one says something, two lines of text;
// then the second pops back up in front with the reply, and the text is cleared.
const css = `
.la-messages-circle .la-messages-circle__fx-one, .la-messages-circle .la-messages-circle__fx-two { opacity: 0; }
.la-messages-circle .la-messages-circle__reply { transform-box: view-box; transform-origin: 21.4px 21.4px; }
.la-messages-circle:hover .la-messages-circle__reply, .la-messages-circle.la-on .la-messages-circle__reply { animation: la-messages-circle-reply .98s both; }
.la-messages-circle:hover .la-messages-circle__fx-one, .la-messages-circle.la-on .la-messages-circle__fx-one { animation: la-messages-circle-one .98s both; }
.la-messages-circle:hover .la-messages-circle__fx-two, .la-messages-circle.la-on .la-messages-circle__fx-two { animation: la-messages-circle-two .98s both; }
@keyframes la-messages-circle-reply {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  14.39% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  46.94% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.35%, 100% { opacity: 1; transform: none; }
}
@keyframes la-messages-circle-one {
  0% { opacity: 0; stroke-dasharray: .1 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11.22% { opacity: 1; stroke-dasharray: .1 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24.49%, 71.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  86.84%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; }
}
@keyframes la-messages-circle-two {
  0% { opacity: 0; stroke-dasharray: .1 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  23.47% { opacity: 1; stroke-dasharray: .1 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36.73%, 76.53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  91.94%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; }
}
@media (prefers-reduced-motion: reduce) { .la-messages-circle .la-messages-circle__reply, .la-messages-circle .la-messages-circle__fx-one, .la-messages-circle .la-messages-circle__fx-two { animation: none !important; } }
`

export function MessagesCircleIcon({ size = 24, animate, className, ...props }: MessagesCircleIconProps) {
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
      className={`la-messages-circle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-messages-circle__reply" d="M19.95 10.05a7 7 0 0 1 1.412 7.872 1 1 0 0 0-.058.787l.675 2.089a1 1 0 0 1-1.236 1.168l-2.155-.631a1 1 0 0 0-.745.06 7 7 0 0 1-7.793-1.445" />
      <path d="M2.696 12.708a1 1 0 0 0-.058-.785 7 7 0 1 1 3.518 3.473 1 1 0 0 0-.744-.061l-2.155.63a1 1 0 0 1-1.236-1.167z" />
      <path className="la-messages-circle__fx-one" pathLength={1} d="M6 7.2h6" />
      <path className="la-messages-circle__fx-two" pathLength={1} d="M6 10.8h4" />
    </svg>
  )
}

export default MessagesCircleIcon
