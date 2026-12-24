import { useId, type SVGProps } from 'react'

export interface HexagonPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A honeycomb cell: thick honey wells up inside it, its surface rolling from wall to wall, until the cell is full to the
// brim; it stays full a beat, then the honey runs out again.
const css = `
.la-hexagon-playful .la-hexagon-playful__fx-honey { opacity: 0; }
.la-hexagon-playful:hover .la-hexagon-playful__fx-honey, .la-hexagon-playful.la-on .la-hexagon-playful__fx-honey { animation: la-hexagon-playful-fill 1.15s both; }
@keyframes la-hexagon-playful-fill {
  0% { opacity: 1; transform: translate(-24px, 21.5px); animation-timing-function: cubic-bezier(.35, .1, .6, 1); }
  52%, 58% { opacity: 1; transform: translate(0, -1.5px); animation-timing-function: cubic-bezier(.4, 0, .7, .9); }
  98%, 100% { opacity: 1; transform: translate(-24px, 21.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-hexagon-playful .la-hexagon-playful__fx-honey { animation: none !important; } }
`

export function HexagonPlayfulIcon({ size = 24, animate, className, ...props }: HexagonPlayfulIconProps) {
  const uid = `la-hexagon-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-hexagon-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={uid}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid})`}>
        <path className="la-hexagon-playful__fx-honey" d="M0 2q6-5 12 0t12 0 12 0 12 0v32H0z" fill="currentColor" stroke="none" />
      </g>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
    </svg>
  )
}

export default HexagonPlayfulIcon
