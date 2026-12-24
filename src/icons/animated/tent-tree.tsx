import { type SVGProps, useId } from 'react'

export interface TentTreeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dusk at the camp: the sun turns into a crescent moon as the lamp goes on and the light fills the tent, both stay on
// for a while, and the light sinks back to the door as the sun comes round again.
const css = `
.la-tent-tree .la-tent-tree__fx-lamp { transform-box: view-box; transform-origin: 9.5px 21px; transform: scale(0); }
.la-tent-tree .la-tent-tree__fx-moon, .la-tent-tree .la-tent-tree__fx-canvas { opacity: 0; }
.la-tent-tree .la-tent-tree__hole { transform-box: view-box; transform-origin: 4px 4px; }
.la-tent-tree:hover .la-tent-tree__fx-lamp, .la-tent-tree.la-on .la-tent-tree__fx-lamp { animation: la-tent-tree-lamp 1s both; }
.la-tent-tree:hover .la-tent-tree__sun, .la-tent-tree.la-on .la-tent-tree__sun { animation: la-tent-tree-sun 1s both; }
.la-tent-tree:hover .la-tent-tree__fx-moon, .la-tent-tree.la-on .la-tent-tree__fx-moon, .la-tent-tree:hover .la-tent-tree__fx-canvas, .la-tent-tree.la-on .la-tent-tree__fx-canvas { animation: la-tent-tree-moon 1s both; }
.la-tent-tree:hover .la-tent-tree__hole, .la-tent-tree.la-on .la-tent-tree__hole { animation: la-tent-tree-hole 1s both; }
.la-tent-tree:hover .la-tent-tree__bite, .la-tent-tree.la-on .la-tent-tree__bite { animation: la-tent-tree-bite 1s both; }
@keyframes la-tent-tree-lamp {
  0%, 19% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43%, 60% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89%, 100% { transform: scale(0); }
}
@keyframes la-tent-tree-sun {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 1; }
}
@keyframes la-tent-tree-moon {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-tent-tree-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15%, 74% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-tent-tree-bite {
  0%, 6% { transform: translate(5px, -5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33%, 60% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89% { transform: translate(5px, -5px); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tent-tree .la-tent-tree__fx-lamp, .la-tent-tree .la-tent-tree__sun, .la-tent-tree .la-tent-tree__fx-moon, .la-tent-tree .la-tent-tree__hole, .la-tent-tree .la-tent-tree__bite, .la-tent-tree .la-tent-tree__fx-canvas { animation: none !important; } }
`

export function TentTreeIcon({ size = 24, animate, className, ...props }: TentTreeIconProps) {
  const id = `la-tent-tree-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tent-tree${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lit`}>
          <circle className="la-tent-tree__fx-lamp" cx="9.5" cy="21" r="13" />
        </clipPath>
        <mask id={`${id}-crescent`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-tent-tree__hole" cx="4" cy="4" r="1" fill="#000" stroke="none" />
          <circle className="la-tent-tree__bite" cx="5.6" cy="2.9" r="2.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-crescent)`}>
        <circle className="la-tent-tree__fx-moon" cx="4" cy="4" r="3" fill="currentColor" stroke="none" />
      </g>
      <g className="la-tent-tree__sun">
        <circle cx="4" cy="4" r="2" />
      </g>
      <path d="m14 5 3-3 3 3" />
      <path d="m14 10 3-3 3 3" />
      <path d="M17 14V2" />
      <g clipPath={`url(#${id}-lit)`}>
        <path className="la-tent-tree__fx-canvas" fill="currentColor" stroke="none" d="M7 14h1v8H2ZM9 14h8l5 8h-8Z" />
      </g>
      <path d="M17 14H7l-5 8h20Z" />
      <path d="M8 14v8" />
      <path d="m9 14 5 8" />
    </svg>
  )
}

export default TentTreeIcon
