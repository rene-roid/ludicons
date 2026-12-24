import { useId, type SVGProps } from 'react'

export interface ScrollIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolled up and unrolled: the bottom roll winds up until the scroll is closed, holds a beat, and then runs back down
// to its place. The same move as scroll-text.
// A mask riding with the roll cuts both paper edges where they go into it.
const css = `
.la-scroll__fx-roll, .la-scroll__fx-edge, .la-scroll__fx-cut { opacity: 0; }
.la-scroll:hover .la-scroll__body, .la-scroll.la-on .la-scroll__body { animation: la-scroll-away 1.1s linear both; }
.la-scroll:hover .la-scroll__fx-edge, .la-scroll.la-on .la-scroll__fx-edge { animation: la-scroll-show 1.1s linear both; }
.la-scroll:hover .la-scroll__fx-roll, .la-scroll.la-on .la-scroll__fx-roll { animation: la-scroll-show 1.1s linear both, la-scroll-roll 1.1s linear both; }
.la-scroll:hover .la-scroll__fx-cut, .la-scroll.la-on .la-scroll__fx-cut { animation: la-scroll-show 1.1s linear both, la-scroll-roll 1.1s linear both; }
@keyframes la-scroll-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  34%, 43% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-scroll-show {
  0% { opacity: 0; }
  .1%, 90% { opacity: 1; }
  90.1%, 100% { opacity: 0; }
}
@keyframes la-scroll-away {
  0% { opacity: 1; }
  .1%, 90% { opacity: 0; }
  90.1%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-scroll .la-scroll__body, .la-scroll .la-scroll__fx-edge, .la-scroll .la-scroll__fx-roll, .la-scroll .la-scroll__fx-cut { animation: none !important; } }
`

export function ScrollIcon({ size = 24, animate, className, ...props }: ScrollIconProps) {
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
      className={`la-scroll${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-scroll-page-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-scroll__fx-cut" d="M0 19h12v-2h12v24H0z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-scroll-page-${id})`}>
        <path d="M19 17V5a2 2 0 0 0-2-2H4" />
        <path className="la-scroll__fx-edge" d="M6 19V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      </g>
      <path className="la-scroll__body" d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      <path className="la-scroll__fx-roll" d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0" />
    </svg>
  )
}

export default ScrollIcon
