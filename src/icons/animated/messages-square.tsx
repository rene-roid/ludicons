import { type SVGProps } from 'react'

export interface MessagesSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A conversation: the second bubble ducks into its tail while the first one says something, two lines of text;
// then the second comes back up in front with the reply, and the text runs out (messages-circle does the same).
const css = `
.la-messages-square .la-messages-square__reply { transform-box: view-box; transform-origin: 21.6px 21.6px; }
.la-messages-square .la-messages-square__fx-one, .la-messages-square .la-messages-square__fx-two { opacity: 0; }
.la-messages-square:hover .la-messages-square__reply, .la-messages-square.la-on .la-messages-square__reply { animation: la-messages-square-reply 0.98s both; }
.la-messages-square:hover .la-messages-square__fx-one, .la-messages-square.la-on .la-messages-square__fx-one { animation: la-messages-square-one 0.98s both; }
.la-messages-square:hover .la-messages-square__fx-two, .la-messages-square.la-on .la-messages-square__fx-two { animation: la-messages-square-two 0.98s both; }
@keyframes la-messages-square-reply {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.37% { transform: scale(0); animation-timing-function: linear; }
  46.94% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  70.41%, 100% { transform: none; }
}
@keyframes la-messages-square-one {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11.22% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  16.33% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.51% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.39% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.63% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  87.76% { opacity: 1; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  87.86%, 100% { opacity: 0; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@keyframes la-messages-square-two {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  23.47% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  28.57% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.73% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  74.49% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.73% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  92.86% { opacity: 1; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  92.96%, 100% { opacity: 0; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-messages-square .la-messages-square__reply, .la-messages-square .la-messages-square__fx-one, .la-messages-square .la-messages-square__fx-two { animation: none !important; } }
`

export function MessagesSquareIcon({ size = 24, animate, className, ...props }: MessagesSquareIconProps) {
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
      className={`la-messages-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      <path className="la-messages-square__reply" d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
      <path className="la-messages-square__fx-one" pathLength={1} d="M5.6 5.4h6.8" />
      <path className="la-messages-square__fx-two" pathLength={1} d="M5.6 8.7h4" />
    </svg>
  )
}

export default MessagesSquareIcon
