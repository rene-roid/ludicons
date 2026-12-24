import { type SVGProps } from 'react'

export interface TrendingUpDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Both arrows draw back to the fork, bold ink runs along the line from the left, and where the line forks it
// drives one arrow into the top corner and then the other into the bottom one.
const css = `
.la-trending-up-down .la-trending-up-down__fx-ink { opacity: 0; }
.la-trending-up-down:hover .la-trending-up-down__line, .la-trending-up-down.la-on .la-trending-up-down__line { animation: la-trending-up-down-line 0.9s both; }
.la-trending-up-down:hover .la-trending-up-down__fx-ink, .la-trending-up-down.la-on .la-trending-up-down__fx-ink { animation: la-trending-up-down-ink 0.9s both; }
.la-trending-up-down:hover .la-trending-up-down__head, .la-trending-up-down.la-on .la-trending-up-down__head { animation: la-trending-up-down-head 0.9s both; }
.la-trending-up-down:hover .la-trending-up-down__fork, .la-trending-up-down.la-on .la-trending-up-down__fork { animation: la-trending-up-down-fork 0.9s both; }
.la-trending-up-down:hover .la-trending-up-down__head-down, .la-trending-up-down.la-on .la-trending-up-down__head-down { animation: la-trending-up-down-head-down 0.9s both; }
@keyframes la-trending-up-down-line {
  0% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.11%, 51.11% { stroke-dasharray: 1.1 3; stroke-dashoffset: -0.132; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  68.89%, 100% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-down-ink {
  0% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.1 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  12.22% { opacity: 1; stroke-width: 3px; stroke-dasharray: 1.1 3; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, .1, .6, .8); }
  51.11% { opacity: 1; stroke-width: 3px; stroke-dasharray: 1.1 3; stroke-dashoffset: -0.132; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  68.89% { opacity: 1; stroke-width: 3px; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.11% { opacity: 1; stroke-width: 3px; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-down-head {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.11%, 42.11% { transform: translate(-2.5px, 2.5px); stroke-width: 2px; animation-timing-function: linear; }
  51.11% { transform: translate(-2.5px, 2.5px); stroke-width: 3px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  68.89%, 81.11% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-trending-up-down-fork {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.11%, 54.44% { stroke-dasharray: 0.595 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  72.22%, 82.22% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-trending-up-down-head-down {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.11%, 45.44% { transform: translate(-2.5px, -2.5px); stroke-width: 2px; animation-timing-function: linear; }
  54.44% { transform: translate(-2.5px, -2.5px); stroke-width: 3px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  72.22%, 82.22% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-trending-up-down .la-trending-up-down__line, .la-trending-up-down .la-trending-up-down__fx-ink, .la-trending-up-down .la-trending-up-down__head, .la-trending-up-down .la-trending-up-down__fork, .la-trending-up-down .la-trending-up-down__head-down { animation: none !important; } }
`

export function TrendingUpDownIcon({ size = 24, animate, className, ...props }: TrendingUpDownIconProps) {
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
      className={`la-trending-up-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-trending-up-down__fork" pathLength={1} d="M14.828 14.828 21 21" />
      <path className="la-trending-up-down__head-down" d="M21 16v5h-5" />
      <path className="la-trending-up-down__line" pathLength={1} d="m21 3-9 9-4-4-6 6" />
      <path className="la-trending-up-down__fx-ink" pathLength={1} d="m21 3-9 9-4-4-6 6" />
      <path className="la-trending-up-down__head" d="M21 8V3h-5" />
    </svg>
  )
}

export default TrendingUpDownIcon
