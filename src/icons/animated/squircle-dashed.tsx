import type { SVGProps } from 'react'

export interface SquircleDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made real: like circle-dashed, each dash of the placeholder stretches forward round the shape until it meets the next
// and the outline closes into a solid squircle; it holds a beat, then the dashes shrink back to a placeholder.
// The joins are eight `__fx` pieces of the squircle's own curve; each starts hidden inside its dash's round cap.
const css = `
.la-squircle-dashed .la-squircle-dashed__fx-gap { opacity: 0; }
.la-squircle-dashed:hover .la-squircle-dashed__fx-gap, .la-squircle-dashed.la-on .la-squircle-dashed__fx-gap { animation: la-squircle-dashed-join 1.1s both; }
@keyframes la-squircle-dashed-join {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.55, 0, .35, 1); }
  30%, 62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-squircle-dashed .la-squircle-dashed__fx-gap { animation: none !important; } }
`

export function SquircleDashedIcon({ size = 24, animate, className, ...props }: SquircleDashedIconProps) {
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
      className={`la-squircle-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13.77 3.043a34 34 0 0 0-3.54 0" />
      <path d="M13.771 20.956a33 33 0 0 1-3.541.001" />
      <path d="M20.18 17.74c-.51 1.15-1.29 1.93-2.439 2.44" />
      <path d="M20.18 6.259c-.51-1.148-1.291-1.929-2.44-2.438" />
      <path d="M20.957 10.23a33 33 0 0 1 0 3.54" />
      <path d="M3.043 10.23a34 34 0 0 0 .001 3.541" />
      <path d="M6.26 20.179c-1.15-.508-1.93-1.29-2.44-2.438" />
      <path d="M6.26 3.82c-1.149.51-1.93 1.291-2.44 2.44" />
      <g>
        <path className="la-squircle-dashed__fx-gap" pathLength={1} d="M13.768 3.044C15.424 3.134 16.726 3.371 17.741 3.821" />
        <path className="la-squircle-dashed__fx-gap" pathLength={1} d="M20.179 6.259C20.629 7.274 20.866 8.576 20.956 10.232" />
        <path className="la-squircle-dashed__fx-gap" pathLength={1} d="M20.956 13.768C20.866 15.424 20.629 16.726 20.179 17.741" />
        <path className="la-squircle-dashed__fx-gap" pathLength={1} d="M17.741 20.179C16.726 20.629 15.424 20.866 13.768 20.956" />
        <path className="la-squircle-dashed__fx-gap" pathLength={1} d="M10.232 20.956C8.576 20.866 7.274 20.629 6.259 20.179" />
        <path className="la-squircle-dashed__fx-gap" pathLength={1} d="M3.821 17.741C3.371 16.726 3.134 15.424 3.044 13.768" />
        <path className="la-squircle-dashed__fx-gap" pathLength={1} d="M3.044 10.232C3.134 8.576 3.371 7.274 3.821 6.259" />
        <path className="la-squircle-dashed__fx-gap" pathLength={1} d="M6.259 3.821C7.274 3.371 8.576 3.134 10.232 3.044" />
      </g>
    </svg>
  )
}

export default SquircleDashedIcon
