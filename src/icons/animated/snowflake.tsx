import type { SVGProps } from 'react'

export interface SnowflakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It melts and freezes again: the branches shrink back, the flake runs together into one fat drop of water that swells and hangs
// there; then it freezes in a flash, the arms shooting out and the branches crackling open on them.
const css = `
.la-snowflake .la-snowflake__fx-drop { opacity: 0; }
.la-snowflake .la-snowflake__fx-drop { transform-box: view-box; transform-origin: 12px 12px; }
.la-snowflake:hover .la-snowflake__barb, .la-snowflake.la-on .la-snowflake__barb { animation: la-snowflake-barb 1.08s both; }
.la-snowflake:hover .la-snowflake__arm-l, .la-snowflake.la-on .la-snowflake__arm-l { animation: la-snowflake-arm-l 1.08s both; }
.la-snowflake:hover .la-snowflake__arm-s, .la-snowflake.la-on .la-snowflake__arm-s { animation: la-snowflake-arm-s 1.08s both; }
.la-snowflake:hover .la-snowflake__fx-drop, .la-snowflake.la-on .la-snowflake__fx-drop { animation: la-snowflake-drop 1.08s both; }
@keyframes la-snowflake-barb {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.2% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  10.3% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  67.6% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.475; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-snowflake-arm-l {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  6.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.1% { opacity: 1;stroke-dasharray: 0.42 60; stroke-dashoffset: -0.63; animation-timing-function: steps(1, end); }
  26.9% { opacity: 0;stroke-dasharray: 0.42 60; stroke-dashoffset: -0.63; animation-timing-function: steps(1, end); }
  54.6% { opacity: 1;stroke-dasharray: 0.42 60; stroke-dashoffset: -0.63; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.1% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-snowflake-arm-s {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  6.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.1% { opacity: 1;stroke-dasharray: 0.385 60; stroke-dashoffset: -0.665; animation-timing-function: steps(1, end); }
  26.9% { opacity: 0;stroke-dasharray: 0.385 60; stroke-dashoffset: -0.665; animation-timing-function: steps(1, end); }
  54.6% { opacity: 1;stroke-dasharray: 0.385 60; stroke-dashoffset: -0.665; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.1% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-snowflake-drop {
  0% { opacity: 0; transform: translate(0px, 0px) scale(.5, .5); animation-timing-function: steps(1, end); }
  18.5% { opacity: 1; transform: translate(0px, 0px) scale(.5, .5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6% { opacity: 1; transform: translate(0px, 0px) scale(1.06, .94); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.7% { opacity: 1; transform: translate(0px, 1px) scale(.94, 1.08); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.1% { opacity: 1; transform: translate(0px, 0px) scale(1, 1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.2% { opacity: 1; transform: translate(0px, 0px) scale(.45, .45); animation-timing-function: steps(1, end); }
  59.3% { opacity: 0; transform: translate(0px, 0px) scale(.45, .45); }
  100% { opacity: 0; transform: translate(0px, 0px) scale(.45, .45); }
}
@media (prefers-reduced-motion: reduce) { .la-snowflake .la-snowflake__barb, .la-snowflake .la-snowflake__arm-l, .la-snowflake .la-snowflake__arm-s, .la-snowflake .la-snowflake__fx-drop { animation: none !important; } }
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
      <path className="la-snowflake__barb" pathLength={1} d="m10 20-1.25-2.5L6 18" />
      <path className="la-snowflake__barb" pathLength={1} d="M10 4 8.75 6.5 6 6" />
      <path className="la-snowflake__barb" pathLength={1} d="m14 20 1.25-2.5L18 18" />
      <path className="la-snowflake__barb" pathLength={1} d="m14 4 1.25 2.5L18 6" />
      <path className="la-snowflake__arm-l" pathLength={1} d="m17 21-3-6h-4" />
      <path className="la-snowflake__arm-s" pathLength={1} d="m17 3-3 6 1.5 3" />
      <path className="la-snowflake__arm-s" pathLength={1} d="M2 12h6.5L10 9" />
      <path className="la-snowflake__barb" pathLength={1} d="m20 10-1.5 2 1.5 2" />
      <path className="la-snowflake__arm-s" pathLength={1} d="M22 12h-6.5L14 15" />
      <path className="la-snowflake__barb" pathLength={1} d="m4 10 1.5 2L4 14" />
      <path className="la-snowflake__arm-s" pathLength={1} d="m7 21 3-6-1.5-3" />
      <path className="la-snowflake__arm-l" pathLength={1} d="m7 3 3 6h4" />
      <path className="la-snowflake__fx-drop" fill="currentColor" fillRule="evenodd" stroke="none" d="M12 3.6C14.8 7 18.2 10 18.2 14A6.2 6.2 0 0 1 5.8 14C5.8 10 9.2 7 12 3.6ZM8.3 13.8a.8.8 0 0 0-1.6 0 5.3 5.3 0 0 0 4.5 5.2.8.8 0 0 0 .2-1.6 3.7 3.7 0 0 1-3.1-3.6z" />
    </svg>
  )
}

export default SnowflakeIcon
