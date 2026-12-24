import { type SVGProps, useId } from 'react'

export interface TentTreeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A night at camp: the sun is eaten into a crescent moon, the lamp goes on inside and the whole tent glows, the lamp goes
// out again, and two fat Zs float up between the moon and the tree until the sun is back (shared with tent).
const css = `
.la-tent-tree .la-tent-tree__fx-z-0, .la-tent-tree .la-tent-tree__fx-z-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-tent-tree .la-tent-tree__fx-lamp { transform-box: view-box; transform-origin: 10px 20px; transform: scale(0); }
.la-tent-tree .la-tent-tree__fx-moon { opacity: 0; }
.la-tent-tree:hover .la-tent-tree__fx-lamp, .la-tent-tree.la-on .la-tent-tree__fx-lamp { animation: la-tent-tree-fx-lamp 1.2s both; }
.la-tent-tree:hover .la-tent-tree__sun, .la-tent-tree.la-on .la-tent-tree__sun { animation: la-tent-tree-sun 1.2s both; }
.la-tent-tree:hover .la-tent-tree__fx-moon, .la-tent-tree.la-on .la-tent-tree__fx-moon { animation: la-tent-tree-fx-moon 1.2s both; }
.la-tent-tree:hover .la-tent-tree__bite, .la-tent-tree.la-on .la-tent-tree__bite { animation: la-tent-tree-bite 1.2s both; }
.la-tent-tree:hover .la-tent-tree__fx-z-0, .la-tent-tree.la-on .la-tent-tree__fx-z-0 { animation: la-tent-tree-fx-z-0 1.2s both; }
.la-tent-tree:hover .la-tent-tree__fx-z-1, .la-tent-tree.la-on .la-tent-tree__fx-z-1 { animation: la-tent-tree-fx-z-1 1.2s both; }
@keyframes la-tent-tree-fx-lamp {
  0%, 16.67% { transform: scale(0); animation-timing-function: ease-out; }
  25%, 48.33% { transform: scale(1); animation-timing-function: ease-in; }
  54.17%, 100% { transform: scale(0); }
}
@keyframes la-tent-tree-sun {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 1; }
}
@keyframes la-tent-tree-fx-moon {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; }
}
@keyframes la-tent-tree-bite {
  0%, 3.33% { transform: translate(5px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.92% { transform: translate(5px, -5px); animation-timing-function: steps(1, end); }
  99.17%, 100% { transform: none; }
}
@keyframes la-tent-tree-fx-z-0 {
  0% { opacity: 0; transform: translate(0, 2px) scale(.4); animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; transform: translate(0, 2px) scale(.4); animation-timing-function: ease-out; }
  75% { opacity: 1; transform: translate(0px, -4.6px) scale(1.15); animation-timing-function: steps(1, end); }
  75.08%, 100% { opacity: 0; transform: translate(0px, -5px); }
}
@keyframes la-tent-tree-fx-z-1 {
  0% { opacity: 0; transform: translate(0, 2px) scale(.4); animation-timing-function: steps(1, end); }
  65% { opacity: 1; transform: translate(0, 4px) scale(.4); animation-timing-function: linear; }
  75% { opacity: 1; transform: translate(0, 1.8px) scale(.75); animation-timing-function: ease-out; }
  90% { opacity: 1; transform: translate(0, -1.4px); animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; transform: translate(0, -1.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-tent-tree .la-tent-tree__fx-lamp, .la-tent-tree .la-tent-tree__sun, .la-tent-tree .la-tent-tree__fx-moon, .la-tent-tree .la-tent-tree__bite, .la-tent-tree .la-tent-tree__fx-z-0, .la-tent-tree .la-tent-tree__fx-z-1 { animation: none !important; } }
`

export function TentTreeIcon({ size = 24, animate, className, ...props }: TentTreeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const crescentId = `la-tent-tree-crescent-${uid}`
  const lampId = `la-tent-tree-lamp-${uid}`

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
        <clipPath id={lampId}>
          <circle className="la-tent-tree__fx-lamp" cx="10" cy="20" r="14" />
        </clipPath>
        <mask id={crescentId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-tent-tree__bite" cx="5.6" cy="2.9" r="2.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle className="la-tent-tree__sun" cx="4" cy="4" r="2" />
      <g mask={`url(#${crescentId})`}>
        <circle className="la-tent-tree__fx-moon" cx="4" cy="4" r="3" fill="currentColor" stroke="none" />
      </g>
      <path d="m14 5 3-3 3 3" />
      <path d="m14 10 3-3 3 3" />
      <path d="M17 14V2" />
      <g clipPath={`url(#${lampId})`}>
        <path className="la-tent-tree__fx-lamp-canvas" fill="currentColor" stroke="none" d="M7 14h1v8H2ZM9 14h8l5 8h-8Z" />
      </g>
      <path d="M17 14H7l-5 8h20Z" />
      <path d="M8 14v8" />
      <path d="m9 14 5 8" />
      <path className="la-tent-tree__fx-z-0" strokeWidth={1.6} d="M8.4 6.6h2.8l-2.8 3.4h2.8" />
      <path className="la-tent-tree__fx-z-1" strokeWidth={1.6} d="M8.4 6.6h2.8l-2.8 3.4h2.8" />
    </svg>
  )
}

export default TentTreeIcon
