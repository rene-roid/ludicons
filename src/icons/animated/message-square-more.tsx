import type { SVGProps } from 'react'

export interface MessageSquareMoreIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing, and it is good news: the three dots hop in a wave, then the outer two jump up to be the eyes and the middle one drops and
// opens into a big smile. It winks, and goes back to typing.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-more .la-message-square-more__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-more .la-message-square-more__fx-wink, .la-message-square-more .la-message-square-more__fx-smile { opacity: 0; }
.la-message-square-more:hover .la-message-square-more__bubble, .la-message-square-more.la-on .la-message-square-more__bubble { animation: la-message-square-more-bubble 1.25s both; }
.la-message-square-more:hover .la-message-square-more__l, .la-message-square-more.la-on .la-message-square-more__l { animation: la-message-square-more-l 1.25s both; }
.la-message-square-more:hover .la-message-square-more__r, .la-message-square-more.la-on .la-message-square-more__r { animation: la-message-square-more-r 1.25s both; }
.la-message-square-more:hover .la-message-square-more__m, .la-message-square-more.la-on .la-message-square-more__m { animation: la-message-square-more-m 1.25s both; }
.la-message-square-more:hover .la-message-square-more__r-dot, .la-message-square-more.la-on .la-message-square-more__r-dot { animation: la-message-square-more-r-dot 1.25s both; }
.la-message-square-more:hover .la-message-square-more__fx-wink, .la-message-square-more.la-on .la-message-square-more__fx-wink { animation: la-message-square-more-wink 1.25s both; }
.la-message-square-more:hover .la-message-square-more__fx-smile, .la-message-square-more.la-on .la-message-square-more__fx-smile { animation: la-message-square-more-smile 1.25s both; }
@keyframes la-message-square-more-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-square-more-l {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  23.2% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  30.4%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 78.4% { transform: translateY(-2.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-message-square-more-r {
  0%, 28.8% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  36% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  43.2%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 78.4% { transform: translateY(-2.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-message-square-more-m {
  0%, 22.4% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  29.6% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  36.8%, 48% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.8%, 84% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-message-square-more-r-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  64% { opacity: 0; animation-timing-function: steps(1, end); }
  73.6%, 100% { opacity: 1; }
}
@keyframes la-message-square-more-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; animation-timing-function: steps(1, end); }
  73.6%, 100% { opacity: 0; }
}
@keyframes la-message-square-more-smile {
  0% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: steps(1, end); }
  52.4% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.4%, 76.8% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .025; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.4% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: steps(1, end); }
  84.48%, 100% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: -.48; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-more .la-message-square-more__bubble, .la-message-square-more .la-message-square-more__l, .la-message-square-more .la-message-square-more__r, .la-message-square-more .la-message-square-more__m, .la-message-square-more .la-message-square-more__r-dot, .la-message-square-more .la-message-square-more__fx-wink, .la-message-square-more .la-message-square-more__fx-smile { animation: none !important; } }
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
      <g className="la-message-square-more__bubble">
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <path className="la-message-square-more__m" d="M12 11h.01" />
        <g className="la-message-square-more__r">
          <path className="la-message-square-more__r-dot" d="M16 11h.01" />
          <path className="la-message-square-more__fx-wink" d="M14.6 11h2.8" />
        </g>
        <path className="la-message-square-more__l" d="M8 11h.01" />
        <path className="la-message-square-more__fx-smile" pathLength={1} d="M7.4 12.6q4.6 4.8 9.2 0" />
      </g>
    </svg>
  )
}

export default MessageSquareMoreIcon
