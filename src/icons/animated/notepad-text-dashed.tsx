import type { SVGProps } from 'react'

export interface NotepadTextDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed off: the dashes of the draft run together down both sides until the page is whole, its lines are cleared
// away and one big tick is flicked across it; then the ink runs out, and it is a draft again.
const css = `
.la-notepad-text-dashed__fx-tick, .la-notepad-text-dashed__fx-gap1, .la-notepad-text-dashed__fx-gap2, .la-notepad-text-dashed__fx-gap3 { opacity: 0; }
.la-notepad-text-dashed:hover .la-notepad-text-dashed__dip, .la-notepad-text-dashed.la-on .la-notepad-text-dashed__dip { animation: la-notepad-text-dashed-dip 1.2s both; }
.la-notepad-text-dashed:hover .la-notepad-text-dashed__line1, .la-notepad-text-dashed.la-on .la-notepad-text-dashed__line1 { animation: la-notepad-text-dashed-line1 1.2s both; }
.la-notepad-text-dashed:hover .la-notepad-text-dashed__line2, .la-notepad-text-dashed.la-on .la-notepad-text-dashed__line2 { animation: la-notepad-text-dashed-line2 1.2s both; }
.la-notepad-text-dashed:hover .la-notepad-text-dashed__line3, .la-notepad-text-dashed.la-on .la-notepad-text-dashed__line3 { animation: la-notepad-text-dashed-line3 1.2s both; }
.la-notepad-text-dashed:hover .la-notepad-text-dashed__fx-gap1, .la-notepad-text-dashed.la-on .la-notepad-text-dashed__fx-gap1 { animation: la-notepad-text-dashed-gap1 1.2s both; }
.la-notepad-text-dashed:hover .la-notepad-text-dashed__fx-gap2, .la-notepad-text-dashed.la-on .la-notepad-text-dashed__fx-gap2 { animation: la-notepad-text-dashed-gap2 1.2s both; }
.la-notepad-text-dashed:hover .la-notepad-text-dashed__fx-gap3, .la-notepad-text-dashed.la-on .la-notepad-text-dashed__fx-gap3 { animation: la-notepad-text-dashed-gap3 1.2s both; }
.la-notepad-text-dashed:hover .la-notepad-text-dashed__fx-tick, .la-notepad-text-dashed.la-on .la-notepad-text-dashed__fx-tick { animation: la-notepad-text-dashed-tick 1.2s both; }
@keyframes la-notepad-text-dashed-dip {
  0% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-notepad-text-dashed-line1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  9.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notepad-text-dashed-line2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  79% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notepad-text-dashed-line3 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notepad-text-dashed-gap1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  76.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
}
@keyframes la-notepad-text-dashed-gap2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  82.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
}
@keyframes la-notepad-text-dashed-gap3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  88.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
}
@keyframes la-notepad-text-dashed-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.63; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  80.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-notepad-text-dashed .la-notepad-text-dashed__dip, .la-notepad-text-dashed .la-notepad-text-dashed__line1, .la-notepad-text-dashed .la-notepad-text-dashed__line2, .la-notepad-text-dashed .la-notepad-text-dashed__line3, .la-notepad-text-dashed .la-notepad-text-dashed__fx-gap1, .la-notepad-text-dashed .la-notepad-text-dashed__fx-gap2, .la-notepad-text-dashed .la-notepad-text-dashed__fx-gap3, .la-notepad-text-dashed .la-notepad-text-dashed__fx-tick { animation: none !important; } }
`

export function NotepadTextDashedIcon({ size = 24, animate, className, ...props }: NotepadTextDashedIconProps) {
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
      className={`la-notepad-text-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-notepad-text-dashed__dip">
        <path d="M8 2v4" />
        <path d="M12 2v4" />
        <path d="M16 2v4" />
        <path d="M16 4h2a2 2 0 0 1 2 2v2" />
        <path d="M20 12v2" />
        <path d="M20 18v2a2 2 0 0 1-2 2h-1" />
        <path d="M13 22h-2" />
        <path d="M7 22H6a2 2 0 0 1-2-2v-2" />
        <path d="M4 14v-2" />
        <path d="M4 8V6a2 2 0 0 1 2-2h2" />
        <path className="la-notepad-text-dashed__fx-gap1" pathLength={1} d="M20 8v4" />
        <path className="la-notepad-text-dashed__fx-gap2" pathLength={1} d="M20 14v4" />
        <path className="la-notepad-text-dashed__fx-gap3" pathLength={1} d="M17 22h-4" />
        <path className="la-notepad-text-dashed__fx-gap1" pathLength={1} d="M4 8v4" />
        <path className="la-notepad-text-dashed__fx-gap2" pathLength={1} d="M4 14v4" />
        <path className="la-notepad-text-dashed__fx-gap3" pathLength={1} d="M7 22h4" />
        <path className="la-notepad-text-dashed__line1" pathLength={1} d="M8 10h6" />
        <path className="la-notepad-text-dashed__line2" pathLength={1} d="M8 14h8" />
        <path className="la-notepad-text-dashed__line3" pathLength={1} d="M8 18h5" />
        <path className="la-notepad-text-dashed__fx-tick" pathLength={1} strokeWidth={3} d="M8 14.6l3.2 3.4 5.4-8" />
      </g>
    </svg>
  )
}

export default NotepadTextDashedIcon
