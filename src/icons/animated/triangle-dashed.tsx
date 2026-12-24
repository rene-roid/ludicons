import type { SVGProps } from 'react'

export interface TriangleDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Draft to final and back: the dashes run round the outline and stretch until they join into one whole triangle; it holds, and breaks up into dashes again, still running, that glide to a stop in place.
// One stand-in outline carries the same dashes; its gaps close and open. Its corners are short straight steps, because Chrome mismeasures
// small arcs under a dash and the dashes would land beside their places.
const css = `
.la-triangle-dashed .la-triangle-dashed__fx-line { opacity: 0; }
.la-triangle-dashed:hover .la-triangle-dashed__dashes, .la-triangle-dashed.la-on .la-triangle-dashed__dashes { animation: la-triangle-dashed-dashes 1s both; }
.la-triangle-dashed:hover .la-triangle-dashed__fx-line, .la-triangle-dashed.la-on .la-triangle-dashed__fx-line { animation: la-triangle-dashed-line 1s both; }
@keyframes la-triangle-dashed-dashes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 1; }
}
@keyframes la-triangle-dashed-line {
  0% { opacity: 1; stroke-dashoffset: 0; stroke-dasharray: 4.63 4.082 2 3.999 2 4.015 3.996 3.989 2 4 2 3.976 4.024 3.987 2 3.994 2 4.108; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { opacity: 1; stroke-dashoffset: -12; stroke-dasharray: 8.712 0 5.999 0 6.015 0 7.985 0 6 0 5.976 0 8.011 0 5.994 0 6.108 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dashoffset: 12; stroke-dasharray: 8.712 0 5.999 0 6.015 0 7.985 0 6 0 5.976 0 8.011 0 5.994 0 6.108 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dashoffset: 0; stroke-dasharray: 4.63 4.082 2 3.999 2 4.015 3.996 3.989 2 4 2 3.976 4.024 3.987 2 3.994 2 4.108; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; stroke-dashoffset: 0; stroke-dasharray: 4.63 4.082 2 3.999 2 4.015 3.996 3.989 2 4 2 3.976 4.024 3.987 2 3.994 2 4.108; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-dashed .la-triangle-dashed__dashes, .la-triangle-dashed .la-triangle-dashed__fx-line { animation: none !important; } }
`

export function TriangleDashedIcon({ size = 24, animate, className, ...props }: TriangleDashedIconProps) {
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
      className={`la-triangle-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-triangle-dashed__dashes">
        <path d="M10.17 4.193a2 2 0 0 1 3.666.013" />
        <path d="M14 21h2" />
        <path d="m15.874 7.743 1 1.732" />
        <path d="m18.849 12.952 1 1.732" />
        <path d="M21.824 18.18a2 2 0 0 1-1.835 2.824" />
        <path d="M4.024 21a2 2 0 0 1-1.839-2.839" />
        <path d="m5.136 12.952-1 1.732" />
        <path d="M8 21h2" />
        <path d="m8.102 7.743-1 1.732" />
      </g>
      <path className="la-triangle-dashed__fx-line" d="M10.17 4.193L10.436 3.753L10.805 3.396L11.253 3.144L11.750 3.015L12.264 3.017L12.760 3.150L13.207 3.404L13.573 3.764L13.836 4.206l2.038 3.537 1 1.732 1.975 3.477 1 1.732 1.975 3.496L21.961 18.602L22.001 19.044L21.943 19.484L21.789 19.901L21.547 20.273L21.229 20.583L20.851 20.815L20.430 20.958L19.989 21.004L16 21H4.024L3.579 20.955L3.156 20.813L2.774 20.580L2.454 20.268L2.211 19.893L2.057 19.473L2.001 19.030L2.044 18.585L2.185 18.161l1.951-3.477 1-1.732 1.966-3.477 1-1.732z" />
    </svg>
  )
}

export default TriangleDashedIcon
