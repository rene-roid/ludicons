import { type SVGProps } from 'react'

export interface SnowflakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crystallising: the small branches fold into the arms and the arms draw in to the hexagon in the middle; then the
// flake freezes again from the centre, the arms shooting out and the branches opening on them.
const css = `
.la-snowflake:hover .la-snowflake__arm, .la-snowflake.la-on .la-snowflake__arm { animation: la-snowflake-arm 1.05s both; }
.la-snowflake:hover .la-snowflake__twig, .la-snowflake.la-on .la-snowflake__twig { animation: la-snowflake-twig 1.05s both; }
.la-snowflake:hover .la-snowflake__buds, .la-snowflake.la-on .la-snowflake__buds { animation: la-snowflake-buds 1.05s both; }
@keyframes la-snowflake-arm {
  0%, 8.57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.24%, 42.86% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.52; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  74.29%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-snowflake-twig {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 60.95% { stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  94.29%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-snowflake-buds {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  19.52% { opacity: 0; animation-timing-function: steps(1, end); }
  61.9%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-snowflake .la-snowflake__arm, .la-snowflake .la-snowflake__twig, .la-snowflake .la-snowflake__buds { animation: none !important; } }
`

export function SnowflakeIcon({ size = 24, animate, className, ...props }: SnowflakeIconProps) {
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
      className={`la-snowflake${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-snowflake__arm" pathLength={1} d="m17 21-3-6h-4" />
      <path className="la-snowflake__arm" pathLength={1} d="m17 3-3 6 1.5 3" />
      <path className="la-snowflake__arm" pathLength={1} d="M2 12h6.5L10 9" />
      <path className="la-snowflake__arm" pathLength={1} d="M22 12h-6.5L14 15" />
      <path className="la-snowflake__arm" pathLength={1} d="m7 21 3-6-1.5-3" />
      <path className="la-snowflake__arm" pathLength={1} d="m7 3 3 6h4" />
      <g className="la-snowflake__buds">
        <path className="la-snowflake__twig" pathLength={1} d="m10 20-1.25-2.5L6 18" />
        <path className="la-snowflake__twig" pathLength={1} d="M10 4 8.75 6.5 6 6" />
        <path className="la-snowflake__twig" pathLength={1} d="m14 20 1.25-2.5L18 18" />
        <path className="la-snowflake__twig" pathLength={1} d="m14 4 1.25 2.5L18 6" />
        <path className="la-snowflake__twig" pathLength={1} d="m20 10-1.5 2 1.5 2" />
        <path className="la-snowflake__twig" pathLength={1} d="m4 10 1.5 2L4 14" />
      </g>
    </svg>
  )
}

export default SnowflakeIcon
