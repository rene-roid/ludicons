import { type SVGProps, useId } from 'react'

export interface CloudHailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It hails: streaks and hailstones come down out of the cloud by turns, one after another in every column, picking up
// speed and easing off until each one is back in its place. A column is one dashed line whose dashes lie exactly on
// the drawn streak and stone at rest.
const css = `
.la-cloud-hail .la-cloud-hail__fx-col-l, .la-cloud-hail .la-cloud-hail__fx-col-m, .la-cloud-hail .la-cloud-hail__fx-col-r { opacity: 0; }
.la-cloud-hail:hover .la-cloud-hail__stones, .la-cloud-hail.la-on .la-cloud-hail__stones { animation: la-cloud-hail-stones 0.95s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-col-l, .la-cloud-hail.la-on .la-cloud-hail__fx-col-l { animation: la-cloud-hail-col-l 0.95s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-col-m, .la-cloud-hail.la-on .la-cloud-hail__fx-col-m { animation: la-cloud-hail-col-m 0.95s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-col-r, .la-cloud-hail.la-on .la-cloud-hail__fx-col-r { animation: la-cloud-hail-col-r 0.95s both; }
@keyframes la-cloud-hail-stones {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.11% { opacity: 0; animation-timing-function: steps(1, end); }
  94.95%, 100% { opacity: 1; }
}
@keyframes la-cloud-hail-col-l {
  0% { opacity: 0; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: 8.1; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: 8.1; animation-timing-function: cubic-bezier(.4, 0, .45, 1); }
  94.74% { opacity: 1; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: -1.9; animation-timing-function: steps(1, end); }
  94.95%, 100% { opacity: 0; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: -1.9; }
}
@keyframes la-cloud-hail-col-m {
  0% { opacity: 0; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: 6.1; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: 6.1; animation-timing-function: cubic-bezier(.4, 0, .45, 1); }
  94.74% { opacity: 1; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: -3.9; animation-timing-function: steps(1, end); }
  94.95%, 100% { opacity: 0; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: -3.9; }
}
@keyframes la-cloud-hail-col-r {
  0% { opacity: 0; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: 8.1; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: 8.1; animation-timing-function: cubic-bezier(.4, 0, .45, 1); }
  94.74% { opacity: 1; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: -1.9; animation-timing-function: steps(1, end); }
  94.95%, 100% { opacity: 0; stroke-dasharray: 2 4 .01 3.99; stroke-dashoffset: -1.9; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-hail .la-cloud-hail__stones, .la-cloud-hail .la-cloud-hail__fx-col-l, .la-cloud-hail .la-cloud-hail__fx-col-m, .la-cloud-hail .la-cloud-hail__fx-col-r { animation: none !important; } }
`

export function CloudHailIcon({ size = 24, animate, className, ...props }: CloudHailIconProps) {
  const id = `la-cloud-hail-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cloud-hail${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-air`}>
          <path d="M6.4 12.9h3.2V23.02h-3.2z" />
          <path d="M10.4 13.5h3.2V23.02h-3.2z" />
          <path d="M14.4 12.9h3.2V23.02h-3.2z" />
        </clipPath>
      </defs>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <g className="la-cloud-hail__stones">
        <path d="M16 14v2" />
        <path d="M8 14v2" />
        <path d="M16 20h.01" />
        <path d="M8 20h.01" />
        <path d="M12 16v2" />
        <path d="M12 22h.01" />
      </g>
      <g clipPath={`url(#${id}-air)`}>
        <path className="la-cloud-hail__fx-col-l" d="M8 2.1V28" />
        <path className="la-cloud-hail__fx-col-m" d="M12 2.1V28" />
        <path className="la-cloud-hail__fx-col-r" d="M16 2.1V28" />
      </g>
    </svg>
  )
}

export default CloudHailIcon
