import { type SVGProps, useId } from 'react'

export interface SproutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Growing: the seedling folds its leaves and draws down into the soil until only the bud shows, then the stem grows
// up again and the leaves open, the left one first and the right one after it. The stem and right leaf are one Lucide
// path, so stand-ins cut at the joint play the growth.
const css = `
.la-sprout .la-sprout__fx-plant { opacity: 0; }
.la-sprout .la-sprout__left { transform-box: view-box; transform-origin: 12px 13px; }
.la-sprout .la-sprout__right { transform-box: view-box; transform-origin: 15px 9.3px; }
.la-sprout:hover .la-sprout__whole, .la-sprout.la-on .la-sprout__whole { animation: la-sprout-whole 1.08s both; }
.la-sprout:hover .la-sprout__fx-plant, .la-sprout.la-on .la-sprout__fx-plant { animation: la-sprout-plant 1.08s both; }
.la-sprout:hover .la-sprout__grow, .la-sprout.la-on .la-sprout__grow { animation: la-sprout-grow 1.08s both; }
.la-sprout:hover .la-sprout__left, .la-sprout.la-on .la-sprout__left { animation: la-sprout-left 1.08s both; }
.la-sprout:hover .la-sprout__right, .la-sprout.la-on .la-sprout__right { animation: la-sprout-right 1.08s both; }
@keyframes la-sprout-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.41%, 100% { opacity: 1; }
}
@keyframes la-sprout-plant {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.41%, 100% { opacity: 0; }
}
@keyframes la-sprout-grow {
  0%, 5.56% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.56%, 36.11% { transform: translate(0px, 7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.93%, 100% { transform: none; }
}
@keyframes la-sprout-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.3%, 51.85% { transform: scale(0.35); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  85.19%, 100% { transform: none; }
}
@keyframes la-sprout-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.3%, 62.96% { transform: scale(0.35); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97.22%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sprout .la-sprout__whole, .la-sprout .la-sprout__fx-plant, .la-sprout .la-sprout__grow, .la-sprout .la-sprout__left, .la-sprout .la-sprout__right { animation: none !important; } }
`

export function SproutIcon({ size = 24, animate, className, ...props }: SproutIconProps) {
  const id = `la-sprout-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sprout${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-air`}>
          <path d="M0 0h24v21H0z" />
        </clipPath>
      </defs>
      <path d="M5 21h14" />
      <g clipPath={`url(#${id}-air)`}>
        <g className="la-sprout__grow">
          <path className="la-sprout__whole" d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
          <path className="la-sprout__left" d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
          <g className="la-sprout__fx-plant">
            <path className="la-sprout__fx-plant-stem" d="M16 9a4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
            <path className="la-sprout__right la-sprout__fx-plant-right" d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default SproutIcon
