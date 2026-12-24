import { type SVGProps } from 'react'

export interface FaceExpressionlessIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not a word: the eyes open wide and round, look to one side and then to the other while the mouth is pressed
// together; then the lids drop, everything goes flat and level in three bold strokes, and it stays that way.
const css = `
.la-face-expressionless .la-face-expressionless__mouth { transform-box: view-box; transform-origin: 12px 16px; }
.la-face-expressionless .la-face-expressionless__eyes { transform-box: view-box; transform-origin: 12px 10px; }
.la-face-expressionless:hover .la-face-expressionless__eyes, .la-face-expressionless.la-on .la-face-expressionless__eyes { animation: la-face-expressionless-eyes 0.98s both; }
.la-face-expressionless:hover .la-face-expressionless__mouth, .la-face-expressionless.la-on .la-face-expressionless__mouth { animation: la-face-expressionless-mouth 0.98s both; }
@keyframes la-face-expressionless-eyes {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0px, 0px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.24%, 15.31% { stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: 3.9px; transform: translate(0px, -1px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.47%, 33.67% { stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: 3.9px; transform: translate(-2px, -1px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.86%, 53.06% { stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: 3.9px; transform: translate(2px, -1px) scaleX(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.2%, 77.55% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2.7px; transform: translate(0px, 0.6px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0px, 0px) scaleX(1); }
}
@keyframes la-face-expressionless-mouth {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0px, 0px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.29%, 54.08% { stroke-dasharray: 0.3 3; stroke-dashoffset: -0.35; stroke-width: 2.6px; transform: translate(0px, 0px) scaleX(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.22%, 77.55% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2.7px; transform: translate(0px, 0px) scaleX(1.22); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0px, 0px) scaleX(1); }
}
@media (prefers-reduced-motion: reduce) { .la-face-expressionless .la-face-expressionless__eyes, .la-face-expressionless .la-face-expressionless__mouth { animation: none !important; } }
`

export function FaceExpressionlessIcon({ size = 24, animate, className, ...props }: FaceExpressionlessIconProps) {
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
      className={`la-face-expressionless${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g>
        <path className="la-face-expressionless__eyes" pathLength={1} d="M14 10h2" />
        <path className="la-face-expressionless__eyes" pathLength={1} d="M8 10h2" />
      </g>
      <path className="la-face-expressionless__mouth" pathLength={1} d="M8 16h8" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FaceExpressionlessIcon
