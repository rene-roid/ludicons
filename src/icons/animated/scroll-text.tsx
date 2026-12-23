import { useId, type SVGProps } from 'react'

export interface ScrollTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolled up and unrolled: the bottom roll winds up over the text until the scroll is closed, holds a beat, and then it
// runs back down and the lines are there to read again, one after the other.
// A mask riding with the roll cuts both paper edges where they go into it.
const css = `
.la-scroll-text__fx-roll, .la-scroll-text__fx-edge, .la-scroll-text__fx-cut { opacity: 0; }
.la-scroll-text:hover .la-scroll-text__body, .la-scroll-text.la-on .la-scroll-text__body { animation: la-scroll-text-away 1.1s linear both; }
.la-scroll-text:hover .la-scroll-text__fx-edge, .la-scroll-text.la-on .la-scroll-text__fx-edge { animation: la-scroll-text-show 1.1s linear both; }
.la-scroll-text:hover .la-scroll-text__fx-roll, .la-scroll-text.la-on .la-scroll-text__fx-roll { animation: la-scroll-text-show 1.1s linear both, la-scroll-text-roll 1.1s linear both; }
.la-scroll-text:hover .la-scroll-text__fx-cut, .la-scroll-text.la-on .la-scroll-text__fx-cut { animation: la-scroll-text-show 1.1s linear both, la-scroll-text-roll 1.1s linear both; }
.la-scroll-text:hover .la-scroll-text__line-one, .la-scroll-text.la-on .la-scroll-text__line-one { animation: la-scroll-text-line-one 1.1s steps(1, end) both; }
.la-scroll-text:hover .la-scroll-text__line-two, .la-scroll-text.la-on .la-scroll-text__line-two { animation: la-scroll-text-line-two 1.1s steps(1, end) both; }
@keyframes la-scroll-text-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  34%, 43% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-scroll-text-show {
  0% { opacity: 0; }
  .1%, 90% { opacity: 1; }
  90.1%, 100% { opacity: 0; }
}
@keyframes la-scroll-text-away {
  0% { opacity: 1; }
  .1%, 90% { opacity: 0; }
  90.1%, 100% { opacity: 1; }
}
@keyframes la-scroll-text-line-one {
  0% { opacity: 1; }
  14.7% { opacity: 0; }
  58.4%, 100% { opacity: 1; }
}
@keyframes la-scroll-text-line-two {
  0% { opacity: 1; }
  8.5% { opacity: 0; }
  69.3%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-scroll-text .la-scroll-text__body, .la-scroll-text .la-scroll-text__fx-edge, .la-scroll-text .la-scroll-text__fx-roll, .la-scroll-text .la-scroll-text__fx-cut, .la-scroll-text .la-scroll-text__line-one, .la-scroll-text .la-scroll-text__line-two { animation: none !important; } }
`

export function ScrollTextIcon({ size = 24, animate, className, ...props }: ScrollTextIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-scroll-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-scroll-text-page-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-scroll-text__fx-cut" d="M0 19h12v-2h12v24H0z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-scroll-text-page-${id})`}>
        <path d="M19 17V5a2 2 0 0 0-2-2H4" />
        <path className="la-scroll-text__fx-edge" d="M6 19V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      </g>
      <path className="la-scroll-text__line-one" d="M15 8h-5" />
      <path className="la-scroll-text__line-two" d="M15 12h-5" />
      <path className="la-scroll-text__body" d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      <path className="la-scroll-text__fx-roll" d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0" />
    </svg>
  )
}

export default ScrollTextIcon
