import { type SVGProps, useId } from 'react'

export interface CloudSnowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It snows: the flakes come down out of the cloud slowly, drifting a little one way and the other as they fall, and
// settle where they started. A column is one dotted line whose dots lie exactly on the drawn flakes at rest.
const css = `
.la-cloud-snow .la-cloud-snow__fx-col-l, .la-cloud-snow .la-cloud-snow__fx-col-m, .la-cloud-snow .la-cloud-snow__fx-col-r { opacity: 0; }
.la-cloud-snow:hover .la-cloud-snow__flakes, .la-cloud-snow.la-on .la-cloud-snow__flakes { animation: la-cloud-snow-flakes 1.1s both; }
.la-cloud-snow:hover .la-cloud-snow__fx-col-l, .la-cloud-snow.la-on .la-cloud-snow__fx-col-l { animation: la-cloud-snow-col-l 1.1s both; }
.la-cloud-snow:hover .la-cloud-snow__fx-col-m, .la-cloud-snow.la-on .la-cloud-snow__fx-col-m { animation: la-cloud-snow-col-m 1.1s both; }
.la-cloud-snow:hover .la-cloud-snow__fx-col-r, .la-cloud-snow.la-on .la-cloud-snow__fx-col-r { animation: la-cloud-snow-col-r 1.1s both; }
.la-cloud-snow:hover .la-cloud-snow__drift, .la-cloud-snow.la-on .la-cloud-snow__drift { animation: la-cloud-snow-drift 1.1s both; }
@keyframes la-cloud-snow-flakes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  95.64%, 100% { opacity: 1; }
}
@keyframes la-cloud-snow-col-l {
  0% { opacity: 0; stroke-dasharray: .01 3.99; stroke-dashoffset: 3.1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: 3.1; animation-timing-function: cubic-bezier(.35, 0, .4, 1); }
  95.45% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: -4.9; animation-timing-function: steps(1, end); }
  95.64%, 100% { opacity: 0; stroke-dasharray: .01 3.99; stroke-dashoffset: -4.9; }
}
@keyframes la-cloud-snow-col-m {
  0% { opacity: 0; stroke-dasharray: .01 3.99; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.35, 0, .4, 1); }
  95.45% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: -6.9; animation-timing-function: steps(1, end); }
  95.64%, 100% { opacity: 0; stroke-dasharray: .01 3.99; stroke-dashoffset: -6.9; }
}
@keyframes la-cloud-snow-col-r {
  0% { opacity: 0; stroke-dasharray: .01 3.99; stroke-dashoffset: 3.1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: 3.1; animation-timing-function: cubic-bezier(.35, 0, .4, 1); }
  95.45% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: -4.9; animation-timing-function: steps(1, end); }
  95.64%, 100% { opacity: 0; stroke-dasharray: .01 3.99; stroke-dashoffset: -4.9; }
}
@keyframes la-cloud-snow-drift {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23.64% { transform: translateX(-1.1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50.91% { transform: translateX(1.1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  76.36% { transform: translateX(-.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.45%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-snow .la-cloud-snow__flakes, .la-cloud-snow .la-cloud-snow__fx-col-l, .la-cloud-snow .la-cloud-snow__fx-col-m, .la-cloud-snow .la-cloud-snow__fx-col-r, .la-cloud-snow .la-cloud-snow__drift { animation: none !important; } }
`

export function CloudSnowIcon({ size = 24, animate, className, ...props }: CloudSnowIconProps) {
  const id = `la-cloud-snow-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cloud-snow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-air`}>
          <path d="M6 13.98h4V22.02h-4z" />
          <path d="M10 14.5h4V22.02h-4z" />
          <path d="M14 13.98h4V22.02h-4z" />
        </clipPath>
      </defs>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <g className="la-cloud-snow__flakes">
        <path d="M8 15h.01" />
        <path d="M8 19h.01" />
        <path d="M12 17h.01" />
        <path d="M12 21h.01" />
        <path d="M16 15h.01" />
        <path d="M16 19h.01" />
      </g>
      <g clipPath={`url(#${id}-air)`}>
        <g className="la-cloud-snow__drift">
          <path className="la-cloud-snow__fx-col-l" d="M8 2.1V28" />
          <path className="la-cloud-snow__fx-col-m" d="M12 2.1V28" />
          <path className="la-cloud-snow__fx-col-r" d="M16 2.1V28" />
        </g>
      </g>
    </svg>
  )
}

export default CloudSnowIcon
