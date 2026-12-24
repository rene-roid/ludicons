import type { SVGProps } from 'react'

export interface SunSnowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Summer and winter take turns: the frost melts back and the sun closes up into a whole one, rays all round; then the cold
// bites, the sun goes in and ice shoots out into a whole snowflake; and they settle for half each.
const css = `
.la-sun-snow .la-sun-snow__fx-arc, .la-sun-snow .la-sun-snow__fx-ray, .la-sun-snow .la-sun-snow__fx-arm-m, .la-sun-snow .la-sun-snow__fx-arm-e, .la-sun-snow .la-sun-snow__fx-barb { opacity: 0; }
.la-sun-snow:hover .la-sun-snow__sun, .la-sun-snow.la-on .la-sun-snow__sun { animation: la-sun-snow-sun 1.2s both; }
.la-sun-snow:hover .la-sun-snow__arc, .la-sun-snow.la-on .la-sun-snow__arc { animation: la-sun-snow-arc 1.2s both; }
.la-sun-snow:hover .la-sun-snow__ray-s, .la-sun-snow.la-on .la-sun-snow__ray-s { animation: la-sun-snow-ray-s 1.2s both; }
.la-sun-snow:hover .la-sun-snow__ray-e, .la-sun-snow.la-on .la-sun-snow__ray-e { animation: la-sun-snow-ray-e 1.2s both; }
.la-sun-snow:hover .la-sun-snow__fx-arc, .la-sun-snow.la-on .la-sun-snow__fx-arc { animation: la-sun-snow-fx-arc 1.2s both; }
.la-sun-snow:hover .la-sun-snow__fx-ray, .la-sun-snow.la-on .la-sun-snow__fx-ray { animation: la-sun-snow-ray 1.2s both; }
.la-sun-snow:hover .la-sun-snow__barb, .la-sun-snow.la-on .la-sun-snow__barb { animation: la-sun-snow-barb 1.2s both; }
.la-sun-snow:hover .la-sun-snow__arm-m, .la-sun-snow.la-on .la-sun-snow__arm-m { animation: la-sun-snow-arm-m 1.2s both; }
.la-sun-snow:hover .la-sun-snow__arm-e, .la-sun-snow.la-on .la-sun-snow__arm-e { animation: la-sun-snow-arm-e 1.2s both; }
.la-sun-snow:hover .la-sun-snow__fx-arm-m, .la-sun-snow.la-on .la-sun-snow__fx-arm-m { animation: la-sun-snow-fx-arm-m 1.2s both; }
.la-sun-snow:hover .la-sun-snow__fx-arm-e, .la-sun-snow.la-on .la-sun-snow__fx-arm-e { animation: la-sun-snow-fx-arm-e 1.2s both; }
.la-sun-snow:hover .la-sun-snow__fx-barb, .la-sun-snow.la-on .la-sun-snow__fx-barb { animation: la-sun-snow-fx-barb 1.2s both; }
@keyframes la-sun-snow-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20.8% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  44.2% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  71.7% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sun-snow-arc {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.3% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: steps(1, end); }
  77.5% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-snow-ray-s {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.3% { opacity: 0;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  79.2% { opacity: 1;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-snow-ray-e {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.3% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  79.2% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-snow-fx-arc {
  0% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: steps(1, end); }
  6.7% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.3% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; }
  100% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; }
}
@keyframes la-sun-snow-ray {
  0% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.3% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: 0; }
  100% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-snow-barb {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.4% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: steps(1, end); }
  45.8% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-snow-arm-m {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.8% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-snow-arm-e {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.8% { opacity: 0;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-sun-snow-fx-arm-m {
  0% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  70.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.4% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: steps(1, end); }
  77.5% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; }
  100% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; }
}
@keyframes la-sun-snow-fx-arm-e {
  0% { opacity: 0;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  70.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.4% { opacity: 1;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  77.5% { opacity: 0;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; }
  100% { opacity: 0;stroke-dasharray: 0.11 60; stroke-dashoffset: -0.94; }
}
@keyframes la-sun-snow-fx-barb {
  0% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: steps(1, end); }
  45.8% { opacity: 1;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.3% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; }
  100% { opacity: 0;stroke-dasharray: 0.06 60; stroke-dashoffset: -0.47; }
}
@media (prefers-reduced-motion: reduce) { .la-sun-snow .la-sun-snow__sun, .la-sun-snow .la-sun-snow__arc, .la-sun-snow .la-sun-snow__ray-s, .la-sun-snow .la-sun-snow__ray-e, .la-sun-snow .la-sun-snow__fx-arc, .la-sun-snow .la-sun-snow__fx-ray, .la-sun-snow .la-sun-snow__barb, .la-sun-snow .la-sun-snow__arm-m, .la-sun-snow .la-sun-snow__arm-e, .la-sun-snow .la-sun-snow__fx-arm-m, .la-sun-snow .la-sun-snow__fx-arm-e, .la-sun-snow .la-sun-snow__fx-barb { animation: none !important; } }
`

export function SunSnowIcon({ size = 24, animate, className, ...props }: SunSnowIconProps) {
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
      className={`la-sun-snow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sun-snow__sun">
        <path className="la-sun-snow__ray-e" pathLength={1} d="M10 21v-1" />
        <path className="la-sun-snow__ray-s" pathLength={1} d="M10 4V3" />
        <path className="la-sun-snow__arc" pathLength={1} d="M10 9a3 3 0 0 0 0 6" />
        <path className="la-sun-snow__ray-e" pathLength={1} d="M2 12h1" />
        <path className="la-sun-snow__ray-e" pathLength={1} d="m3.64 18.36.7-.7" />
        <path className="la-sun-snow__ray-s" pathLength={1} d="m4.34 6.34-.7-.7" />
        <path className="la-sun-snow__fx-arc" pathLength={1} d="M10 9a3 3 0 0 1 0 6" />
        <path className="la-sun-snow__fx-ray" pathLength={1} d="m15.66 6.34.7-.7" />
        <path className="la-sun-snow__fx-ray" pathLength={1} d="M18 12h1" />
        <path className="la-sun-snow__fx-ray" pathLength={1} d="m15.66 17.66.7.7" />
      </g>
      <path className="la-sun-snow__barb" pathLength={1} d="m14 20 1.25-2.5L18 18" />
      <path className="la-sun-snow__barb" pathLength={1} d="m14 4 1.25 2.5L18 6" />
      <path className="la-sun-snow__arm-m" pathLength={1} d="m17 21-3-6 1.5-3H22" />
      <path className="la-sun-snow__arm-e" pathLength={1} d="m17 3-3 6 1.5 3" />
      <path className="la-sun-snow__barb" pathLength={1} d="m20 10-1.5 2 1.5 2" />
      <path className="la-sun-snow__fx-arm-m" pathLength={1} d="M2 12h6.5L10 15h4" />
      <path className="la-sun-snow__fx-arm-e" pathLength={1} d="m7 21 3-6" />
      <path className="la-sun-snow__fx-arm-m" pathLength={1} d="m7 3 3 6h4" />
      <path className="la-sun-snow__fx-arm-e" pathLength={1} d="M10 9l-1.5 3" />
      <path className="la-sun-snow__fx-barb" pathLength={1} d="m10 20-1.25-2.5L6 18" />
      <path className="la-sun-snow__fx-barb" pathLength={1} d="M10 4 8.75 6.5 6 6" />
      <path className="la-sun-snow__fx-barb" pathLength={1} d="m4 10 1.5 2L4 14" />
    </svg>
  )
}

export default SunSnowIcon
