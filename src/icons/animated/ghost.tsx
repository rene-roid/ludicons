import type { SVGProps } from 'react'

export interface GhostIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peekaboo: the ghost vanishes into thin air until only its two eyes are left, they sneak down low and look around, never
// out of sight, and then, BOO, it is back at full size with wide eyes and a big round mouth.
const css = `
.la-ghost .la-ghost__fx-wide, .la-ghost .la-ghost__fx-mouth { opacity: 0; }
.la-ghost .la-ghost__body { transform-box: view-box; transform-origin: 12px 23px; }
.la-ghost .la-ghost__fx-mouth { transform-box: view-box; transform-origin: 12px 14.6px; }
.la-ghost:hover .la-ghost__body, .la-ghost.la-on .la-ghost__body { animation: la-ghost-body 1.1s both; }
.la-ghost:hover .la-ghost__eyes, .la-ghost.la-on .la-ghost__eyes { animation: la-ghost-eyes 1.1s both; }
.la-ghost:hover .la-ghost__look, .la-ghost.la-on .la-ghost__look { animation: la-ghost-look 1.1s steps(1, end) both; }
.la-ghost:hover .la-ghost__fx-wide, .la-ghost.la-on .la-ghost__fx-wide { animation: la-ghost-fx-wide 1.1s steps(1, end) both; }
.la-ghost:hover .la-ghost__fx-mouth, .la-ghost.la-on .la-ghost__fx-mouth { animation: la-ghost-fx-mouth 1.1s both; }
@keyframes la-ghost-body {
  0% { opacity: 1; transform: none; }
  7% { opacity: 1; transform: none; animation-timing-function: linear; }
  17% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-ghost-eyes {
  0% { transform: none; }
  17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: translate(-3px, 7px); }
  36% { transform: translate(-3px, 7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: translate(3px, 7px); }
  55.9% { transform: translate(3px, 7px); animation-timing-function: steps(1, end); }
  56% { transform: none; }
  100% { transform: none; }
}
@keyframes la-ghost-look { 0% { opacity: 1; } 56% { opacity: 0; } 93%, 100% { opacity: 1; } }
@keyframes la-ghost-fx-wide {
  0% { opacity: 0; stroke-width: 2.6px; stroke-dasharray: 1.7 9; transform: none; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-width: 2.6px; stroke-dasharray: 1.7 9; transform: none; animation-timing-function: steps(1, end); }
  76% { opacity: 1; stroke-width: 2.6px; stroke-dasharray: 1.7 9; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1 9; transform: translateY(2.2px); animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1 9; transform: translateY(2.2px); }
}
@keyframes la-ghost-fx-mouth {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63% { opacity: 1; transform: none; }
  76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; transform: scale(.05); }
  100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-ghost .la-ghost__body, .la-ghost .la-ghost__eyes, .la-ghost .la-ghost__look, .la-ghost .la-ghost__fx-wide, .la-ghost .la-ghost__fx-mouth { animation: none !important; } }
`

export function GhostIcon({ size = 24, animate, className, ...props }: GhostIconProps) {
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
      className={`la-ghost${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ghost__body" d="M7.528 20.472a1.6 1.6 0 0 1 2.277 0l1.057 1.056a1.6 1.6 0 0 0 2.276 0l1.057-1.056a1.6 1.6 0 0 1 2.277 0l1.114 1.114a1.4 1.4 0 0 0 2.414-1V10a8 8 0 0 0-16 0v10.586a1.4 1.4 0 0 0 2.414 1z" />
      <g className="la-ghost__eyes">
        <g className="la-ghost__look">
          <path d="M15 10v1" />
          <path d="M9 10v1" />
        </g>
      </g>
      <path className="la-ghost__fx-wide" strokeWidth={2.6} d="M15 7.8v2M9 7.8v2" />
      <ellipse className="la-ghost__fx-mouth" fill="currentColor" stroke="none" cx="12" cy="14.8" rx="2.3" ry="3" />
    </svg>
  )
}

export default GhostIcon
