import type { SVGProps } from 'react'

export interface NotebookTextPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Top marks: the lines are read and run off the cover, an A is written across it in two strokes with a bar through
// it, and a plus is slapped on beside it, knocking the notebook; then it is wiped for the next lines.
const css = `
.la-notebook-text-playful__fx-a, .la-notebook-text-playful__fx-bar, .la-notebook-text-playful__fx-plus { opacity: 0; }
.la-notebook-text-playful__fx-plus { transform-box: view-box; transform-origin: 16px 8px; }
.la-notebook-text-playful:hover .la-notebook-text-playful__dip, .la-notebook-text-playful.la-on .la-notebook-text-playful__dip { animation: la-notebook-text-playful-dip 1.2s both; }
.la-notebook-text-playful:hover .la-notebook-text-playful__line1, .la-notebook-text-playful.la-on .la-notebook-text-playful__line1 { animation: la-notebook-text-playful-line1 1.2s both; }
.la-notebook-text-playful:hover .la-notebook-text-playful__line2, .la-notebook-text-playful.la-on .la-notebook-text-playful__line2 { animation: la-notebook-text-playful-line2 1.2s both; }
.la-notebook-text-playful:hover .la-notebook-text-playful__line3, .la-notebook-text-playful.la-on .la-notebook-text-playful__line3 { animation: la-notebook-text-playful-line3 1.2s both; }
.la-notebook-text-playful:hover .la-notebook-text-playful__fx-a, .la-notebook-text-playful.la-on .la-notebook-text-playful__fx-a { animation: la-notebook-text-playful-a 1.2s both; }
.la-notebook-text-playful:hover .la-notebook-text-playful__fx-bar, .la-notebook-text-playful.la-on .la-notebook-text-playful__fx-bar { animation: la-notebook-text-playful-bar 1.2s both; }
.la-notebook-text-playful:hover .la-notebook-text-playful__fx-plus, .la-notebook-text-playful.la-on .la-notebook-text-playful__fx-plus { animation: la-notebook-text-playful-plus 1.2s both; }
@keyframes la-notebook-text-playful-dip {
  0% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-notebook-text-playful-line1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  9.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notebook-text-playful-line2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  79% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notebook-text-playful-line3 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notebook-text-playful-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  76.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
}
@keyframes la-notebook-text-playful-bar {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  74.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
}
@keyframes la-notebook-text-playful-plus {
  0% { opacity: 0; transform: translate(1px, -3px) rotate(-20deg); animation-timing-function: steps(1, end); }
  41% { opacity: 1; transform: translate(1px, -3px) rotate(-20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook-text-playful .la-notebook-text-playful__dip, .la-notebook-text-playful .la-notebook-text-playful__line1, .la-notebook-text-playful .la-notebook-text-playful__line2, .la-notebook-text-playful .la-notebook-text-playful__line3, .la-notebook-text-playful .la-notebook-text-playful__fx-a, .la-notebook-text-playful .la-notebook-text-playful__fx-bar, .la-notebook-text-playful .la-notebook-text-playful__fx-plus { animation: none !important; } }
`

export function NotebookTextPlayfulIcon({ size = 24, animate, className, ...props }: NotebookTextPlayfulIconProps) {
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
      className={`la-notebook-text-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-notebook-text-playful__dip">
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path className="la-notebook-text-playful__line1" pathLength={1} d="M9.5 8h5" />
        <path className="la-notebook-text-playful__line2" pathLength={1} d="M9.5 12H16" />
        <path className="la-notebook-text-playful__line3" pathLength={1} d="M9.5 16H14" />
        <path className="la-notebook-text-playful__fx-a" pathLength={1} strokeWidth={2.2} d="M9 17.4 11.6 9l2.6 8.4" />
        <path className="la-notebook-text-playful__fx-bar" pathLength={1} d="M10 14.6h3.2" />
        <path className="la-notebook-text-playful__fx-plus" d="M16 6.2v3.6M14.2 8h3.6" />
      </g>
    </svg>
  )
}

export default NotebookTextPlayfulIcon
