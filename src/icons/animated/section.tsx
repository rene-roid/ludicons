import type { SVGProps } from 'react'

export interface SectionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A section being cited: the sign steps to the margin and turns bold, the three lines of its clause are set
// beside it one after another, then the text clears and the sign takes its place again.
const css = `
.la-section .la-section__fx-line1, .la-section .la-section__fx-line2, .la-section .la-section__fx-line3 { opacity: 0; }
.la-section:hover .la-section__sign, .la-section.la-on .la-section__sign { animation: la-section-sign .98s both; }
.la-section:hover .la-section__fx-line1, .la-section.la-on .la-section__fx-line1 { animation: la-section-line1 .98s both; }
.la-section:hover .la-section__fx-line2, .la-section.la-on .la-section__fx-line2 { animation: la-section-line2 .98s both; }
.la-section:hover .la-section__fx-line3, .la-section.la-on .la-section__fx-line3 { animation: la-section-line3 .98s both; }
@keyframes la-section-sign {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20.41%, 71.43% { transform: translateX(-5px); stroke-width: 2.8; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  95.92%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-section-line1 {
  0% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.33% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.65%, 65.31% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.55% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  77.96%, 100% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; }
}
@keyframes la-section-line2 {
  0% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25.51% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.84%, 65.31% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.55% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  77.96%, 100% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; }
}
@keyframes la-section-line3 {
  0% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.69% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.02%, 65.31% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.55% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  77.96%, 100% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-section .la-section__sign, .la-section .la-section__fx-line1, .la-section .la-section__fx-line2, .la-section .la-section__fx-line3 { animation: none !important; } }
`

export function SectionIcon({ size = 24, animate, className, ...props }: SectionIconProps) {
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
      className={`la-section${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-section__sign">
        <path d="M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0" />
        <path d="M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0" />
      </g>
      <path className="la-section__fx-line1" pathLength={1} d="M15 7h7" />
      <path className="la-section__fx-line2" pathLength={1} d="M15 12h7" />
      <path className="la-section__fx-line3" pathLength={1} d="M15 17h4" />
    </svg>
  )
}

export default SectionIcon
