import type { SVGProps } from 'react'

export interface ThermometerSnowflakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cold snap: it thaws, the frost shrinking away while the mercury climbs to the top; then the ice shoots back out, and the
// thermometer shivers as the mercury falls, a third at a time, right down into the bulb.
const css = `
.la-thermometer-snowflake .la-thermometer-snowflake__fx-bulb, .la-thermometer-snowflake .la-thermometer-snowflake__fx-mercury { opacity: 0; }
.la-thermometer-snowflake:hover .la-thermometer-snowflake__barb, .la-thermometer-snowflake.la-on .la-thermometer-snowflake__barb { animation: la-thermometer-snowflake-barb 1.25s both; }
.la-thermometer-snowflake:hover .la-thermometer-snowflake__arm-e, .la-thermometer-snowflake.la-on .la-thermometer-snowflake__arm-e { animation: la-thermometer-snowflake-arm-e 1.25s both; }
.la-thermometer-snowflake:hover .la-thermometer-snowflake__tube, .la-thermometer-snowflake.la-on .la-thermometer-snowflake__tube { animation: la-thermometer-snowflake-tube 1.25s both; }
.la-thermometer-snowflake:hover .la-thermometer-snowflake__fx-bulb, .la-thermometer-snowflake.la-on .la-thermometer-snowflake__fx-bulb { animation: la-thermometer-snowflake-bulb 1.25s both; }
.la-thermometer-snowflake:hover .la-thermometer-snowflake__fx-mercury, .la-thermometer-snowflake.la-on .la-thermometer-snowflake__fx-mercury { animation: la-thermometer-snowflake-mercury 1.25s both; }
@keyframes la-thermometer-snowflake-barb {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.2% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  7.3% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  48.8% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.475; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-thermometer-snowflake-arm-e {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4% { opacity: 1;stroke-dasharray: 0.1 60; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  18.5% { opacity: 0;stroke-dasharray: 0.1 60; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  41.6% { opacity: 1;stroke-dasharray: 0.1 60; stroke-dashoffset: -0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.2% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-thermometer-snowflake-tube {
  0% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.2% { transform: translate(0.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.6% { transform: translate(-0.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: translate(0.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.4% { transform: translate(-0.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.8% { transform: translate(0.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  73.2% { transform: translate(-0.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  77.6% { transform: translate(0.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-thermometer-snowflake-bulb {
  0% { opacity: 0; r: .5px; animation-timing-function: steps(1, end); }
  2.4% { opacity: 1; r: .5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.6% { opacity: 1; r: 3.6px; animation-timing-function: steps(1, end); }
  78.4% { opacity: 1; r: 3.6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.5% { opacity: 1; r: .5px; animation-timing-function: steps(1, end); }
  85.6% { opacity: 0; r: .5px; }
  100% { opacity: 0; r: .5px; }
}
@keyframes la-thermometer-snowflake-mercury {
  0% { opacity: 0; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  7.2% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.4% { opacity: 1; stroke-dasharray: 100 300; animation-timing-function: steps(1, end); }
  51.2% { opacity: 1; stroke-dasharray: 100 300; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.6% { opacity: 1; stroke-dasharray: 62 300; animation-timing-function: steps(1, end); }
  60.8% { opacity: 1; stroke-dasharray: 62 300; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.2% { opacity: 1; stroke-dasharray: 28 300; animation-timing-function: steps(1, end); }
  70.4% { opacity: 1; stroke-dasharray: 28 300; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.1% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  79.2% { opacity: 0; stroke-dasharray: 1 300; }
  100% { opacity: 0; stroke-dasharray: 1 300; }
}
@media (prefers-reduced-motion: reduce) { .la-thermometer-snowflake .la-thermometer-snowflake__barb, .la-thermometer-snowflake .la-thermometer-snowflake__arm-e, .la-thermometer-snowflake .la-thermometer-snowflake__tube, .la-thermometer-snowflake .la-thermometer-snowflake__fx-bulb, .la-thermometer-snowflake .la-thermometer-snowflake__fx-mercury { animation: none !important; } }
`

export function ThermometerSnowflakeIcon({ size = 24, animate, className, ...props }: ThermometerSnowflakeIconProps) {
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
      className={`la-thermometer-snowflake${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-thermometer-snowflake__barb" pathLength={1} d="m10 20-1.25-2.5L6 18" />
      <path className="la-thermometer-snowflake__barb" pathLength={1} d="M10 4 8.75 6.5 6 6" />
      <path className="la-thermometer-snowflake__arm-e" pathLength={1} d="M10.585 15H10" />
      <path className="la-thermometer-snowflake__arm-e" pathLength={1} d="M2 12h6.5L10 9" />
      <path className="la-thermometer-snowflake__barb" pathLength={1} d="m4 10 1.5 2L4 14" />
      <path className="la-thermometer-snowflake__arm-e" pathLength={1} d="m7 21 3-6-1.5-3" />
      <path className="la-thermometer-snowflake__arm-e" pathLength={1} d="m7 3 3 6h2" />
      <g className="la-thermometer-snowflake__tube">
        <path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />
        <circle className="la-thermometer-snowflake__fx-bulb" cx="18" cy="18" r="3.6" fill="currentColor" stroke="none" />
        <path className="la-thermometer-snowflake__fx-mercury" pathLength={100} strokeLinecap="butt" strokeWidth={2.6} d="M18 16V3.6" />
      </g>
    </svg>
  )
}

export default ThermometerSnowflakeIcon
