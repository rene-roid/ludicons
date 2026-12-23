import type { SVGProps } from 'react'

export interface VeganIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Growing: the plant draws back into the ground, a fat drop of water falls on the spot, and it shoots up again, both
// stems at once, and opens a leaf that is solid green before it lightens to its outline.
const css = `
.la-vegan .la-vegan__leaf, .la-vegan .la-vegan__fx-leaf { transform-box: view-box; transform-origin: 16px 8px; }
.la-vegan .la-vegan__fx-leaf, .la-vegan .la-vegan__fx-drop { opacity: 0; }
.la-vegan .la-vegan__fx-drop { transform-box: view-box; transform-origin: 0 0; }
.la-vegan:hover .la-vegan__stem, .la-vegan.la-on .la-vegan__stem { animation: la-vegan-stem 1.2s both; }
.la-vegan:hover .la-vegan__leaf, .la-vegan.la-on .la-vegan__leaf { animation: la-vegan-leaf 1.2s both; }
.la-vegan:hover .la-vegan__fx-leaf, .la-vegan.la-on .la-vegan__fx-leaf { animation: la-vegan-fx-leaf 1.2s both; }
.la-vegan:hover .la-vegan__fx-drop, .la-vegan.la-on .la-vegan__fx-drop { animation: la-vegan-fx-drop 1.2s both; }
@keyframes la-vegan-stem {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  6% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24% { stroke-dasharray: 0.052 3; stroke-dashoffset: -0.577; animation-timing-function: steps(1, end); }
  43% { stroke-dasharray: 0.052 3; stroke-dashoffset: -0.577; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-vegan-leaf {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9% { opacity: 1; transform: scale(.25); animation-timing-function: steps(1, end); }
  9.1% { opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-vegan-fx-leaf {
  0% { opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  86% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-vegan-fx-drop {
  0% { opacity: 0; transform: translate(12px, 4.6px) scale(0.5); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: translate(12px, 5.4px) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: translate(12px, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { opacity: 1; transform: translate(12px, 18.6px); animation-timing-function: steps(1, end); }
  43.1% { opacity: 0; transform: translate(12px, 18.6px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 18.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-vegan .la-vegan__stem, .la-vegan .la-vegan__leaf, .la-vegan .la-vegan__fx-leaf, .la-vegan .la-vegan__fx-drop { animation: none !important; } }
`

export function VeganIcon({ size = 24, animate, className, ...props }: VeganIconProps) {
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
      className={`la-vegan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M17.41 3.59a10 10 0 1 0 3 3" />
      <path className="la-vegan__stem" pathLength={1} d="M2 2a26.6 26.6 0 0 1 10 20c.9-6.82 1.5-9.5 4-14" />
      <path className="la-vegan__leaf" d="M16 8q6 0 6-6-6 0-6 6" />
      <path className="la-vegan__fx-leaf" fill="currentColor" d="M16 8q6 0 6-6-6 0-6 6" />
      <path className="la-vegan__fx-drop" fill="currentColor" stroke="none" d="M0-3.4C1.4-1.7 2.1-.7 2.1.4a2.1 2.1 0 0 1-4.2 0C-2.1-.7-1.4-1.7 0-3.4z" />
    </svg>
  )
}

export default VeganIcon
