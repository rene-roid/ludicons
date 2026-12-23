import type { SVGProps } from 'react'

export interface LayersArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brought up the stack: the arrow is drawn back down into the top sheet, then shoots up and lifts first the top and
// then the lower sheet along before they sink back.
const css = `
.la-layers-arrow-up:hover .la-layers-arrow-up__head, .la-layers-arrow-up.la-on .la-layers-arrow-up__head { animation: la-layers-arrow-up-head 1.05s both; }
.la-layers-arrow-up:hover .la-layers-arrow-up__shaft, .la-layers-arrow-up.la-on .la-layers-arrow-up__shaft { animation: la-layers-arrow-up-shaft 1.05s both; }
.la-layers-arrow-up:hover .la-layers-arrow-up__top, .la-layers-arrow-up.la-on .la-layers-arrow-up__top { animation: la-layers-arrow-up-top 1.05s both; }
.la-layers-arrow-up:hover .la-layers-arrow-up__bottom, .la-layers-arrow-up.la-on .la-layers-arrow-up__bottom { animation: la-layers-arrow-up-bottom 1.05s both; }
@keyframes la-layers-arrow-up-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 33% { transform: translate(0, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; }
}
@keyframes la-layers-arrow-up-shaft {
  0% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .1% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: ease-in-out; }
  27%, 33% { transform: translate(0, 2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: steps(1, end); }
  45.1%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-layers-arrow-up-top {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 34% { transform: translate(0, .8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 53% { transform: translate(0, -1.6px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-layers-arrow-up-bottom {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 38% { transform: translate(0, .8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 57% { transform: translate(0, -2.8px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-arrow-up .la-layers-arrow-up__head, .la-layers-arrow-up .la-layers-arrow-up__shaft, .la-layers-arrow-up .la-layers-arrow-up__top, .la-layers-arrow-up .la-layers-arrow-up__bottom { animation: none !important; } }
`

export function LayersArrowUpIcon({ size = 24, animate, className, ...props }: LayersArrowUpIconProps) {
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
      className={`la-layers-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-layers-arrow-up__top" d="M7.674 8.774 2.58 11.09a1 1 0 0 0 0 1.822l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 .59-.92 1 1 0 0 0-.59-.922l-5.078-2.308" />
      <path className="la-layers-arrow-up__bottom" d="M2 17.002a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 .59-.92" />
      <path className="la-layers-arrow-up__shaft" pathLength={1} d="M12 12V2" />
      <path className="la-layers-arrow-up__head" d="m9 5 3-3 3 3" />
    </svg>
  )
}

export default LayersArrowUpIcon
