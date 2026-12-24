import { type SVGProps, useId } from 'react'

export interface UmbrellaOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of order: the slash is pulled out, the canopy heals and goes up dark and taut against the rain, which bounces off it; then
// the slash strikes right through it, the rain is cut off dead, and it is knocked back into its broken self.
const css = `
.la-umbrella-off .la-umbrella-off__fx-canopy, .la-umbrella-off .la-umbrella-off__fx-rain-a, .la-umbrella-off .la-umbrella-off__fx-rain-b, .la-umbrella-off .la-umbrella-off__fx-splash-1, .la-umbrella-off .la-umbrella-off__fx-splash-2, .la-umbrella-off .la-umbrella-off__fx-splash-3, .la-umbrella-off .la-umbrella-off__fx-splash-4 { opacity: 0; }
.la-umbrella-off:hover .la-umbrella-off__jolt, .la-umbrella-off.la-on .la-umbrella-off__jolt { animation: la-umbrella-off-jolt 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__slash, .la-umbrella-off.la-on .la-umbrella-off__slash { animation: la-umbrella-off-slash 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__cut, .la-umbrella-off.la-on .la-umbrella-off__cut { animation: la-umbrella-off-cut 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-canopy, .la-umbrella-off.la-on .la-umbrella-off__fx-canopy { animation: la-umbrella-off-canopy 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-rain-a, .la-umbrella-off.la-on .la-umbrella-off__fx-rain-a { animation: la-umbrella-off-rain-a 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-rain-b, .la-umbrella-off.la-on .la-umbrella-off__fx-rain-b { animation: la-umbrella-off-rain-b 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-splash-1, .la-umbrella-off.la-on .la-umbrella-off__fx-splash-1 { animation: la-umbrella-off-splash-1 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-splash-2, .la-umbrella-off.la-on .la-umbrella-off__fx-splash-2 { animation: la-umbrella-off-splash-2 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-splash-3, .la-umbrella-off.la-on .la-umbrella-off__fx-splash-3 { animation: la-umbrella-off-splash-3 1.15s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-splash-4, .la-umbrella-off.la-on .la-umbrella-off__fx-splash-4 { animation: la-umbrella-off-splash-4 1.15s both; }
@keyframes la-umbrella-off-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  64.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.4% { transform: translate(1.1px, 1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.1% { transform: none; }
  100% { transform: none; }
}
@keyframes la-umbrella-off-slash {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.2% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12.3% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62.6% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-umbrella-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.7% { opacity: 0; animation-timing-function: steps(1, end); }
  65.7% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-umbrella-off-canopy {
  0% { opacity: 0; fill-opacity: 0; animation-timing-function: steps(1, end); }
  8.7% { opacity: 1; fill-opacity: 0; animation-timing-function: steps(1, end); }
  16.5% { opacity: 1; fill-opacity: 1; animation-timing-function: steps(1, end); }
  65.7% { opacity: 0; fill-opacity: 0; }
  100% { opacity: 0; fill-opacity: 0; }
}
@keyframes la-umbrella-off-rain-a {
  0% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: 43.5; animation-timing-function: steps(1, end); }
  13.9% { opacity: 1; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: 43.5; animation-timing-function: linear; }
  65.6% { opacity: 1; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -5.5; animation-timing-function: steps(1, end); }
  65.7% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -5.5; }
  100% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -5.5; }
}
@keyframes la-umbrella-off-rain-b {
  0% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: 47.5; animation-timing-function: steps(1, end); }
  13.9% { opacity: 1; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: 47.5; animation-timing-function: linear; }
  65.6% { opacity: 1; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -1.5; animation-timing-function: steps(1, end); }
  65.7% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -1.5; }
  100% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -1.5; }
}
@keyframes la-umbrella-off-splash-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  37.4% { opacity: 1; transform: translate(-1.68px, -2.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.1% { opacity: 1; transform: translate(-2.4px, 0.4px); animation-timing-function: steps(1, end); }
  45.2% { opacity: 0; transform: translate(-2.4px, 0.4px); }
  100% { opacity: 0; transform: translate(-2.4px, 0.4px); }
}
@keyframes la-umbrella-off-splash-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  43.5% { opacity: 1; transform: translate(1.68px, -2.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.2% { opacity: 1; transform: translate(2.4px, 0.4px); animation-timing-function: steps(1, end); }
  51.3% { opacity: 0; transform: translate(2.4px, 0.4px); }
  100% { opacity: 0; transform: translate(2.4px, 0.4px); }
}
@keyframes la-umbrella-off-splash-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  41.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  50.4% { opacity: 1; transform: translate(-1.54px, -1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.2% { opacity: 1; transform: translate(-2.2px, 1.4px); animation-timing-function: steps(1, end); }
  58.3% { opacity: 0; transform: translate(-2.2px, 1.4px); }
  100% { opacity: 0; transform: translate(-2.2px, 1.4px); }
}
@keyframes la-umbrella-off-splash-4 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  46.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  54.8% { opacity: 1; transform: translate(1.54px, -1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.5% { opacity: 1; transform: translate(2.2px, 1.4px); animation-timing-function: steps(1, end); }
  62.6% { opacity: 0; transform: translate(2.2px, 1.4px); }
  100% { opacity: 0; transform: translate(2.2px, 1.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-umbrella-off .la-umbrella-off__jolt, .la-umbrella-off .la-umbrella-off__slash, .la-umbrella-off .la-umbrella-off__cut, .la-umbrella-off .la-umbrella-off__fx-canopy, .la-umbrella-off .la-umbrella-off__fx-rain-a, .la-umbrella-off .la-umbrella-off__fx-rain-b, .la-umbrella-off .la-umbrella-off__fx-splash-1, .la-umbrella-off .la-umbrella-off__fx-splash-2, .la-umbrella-off .la-umbrella-off__fx-splash-3, .la-umbrella-off .la-umbrella-off__fx-splash-4 { animation: none !important; } }
`

export function UmbrellaOffIcon({ size = 24, animate, className, ...props }: UmbrellaOffIconProps) {
  const id = `la-umbrella-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-umbrella-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-rain`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path d="M0 11.5h24V24H0z" fill="#000" />
          <path d="M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z" fill="#000" stroke="#000" strokeWidth={4.6} />
        </mask>
        <mask id={`${id}-ribs`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path d="M12 4C9.6 6.5 8.4 9.5 8.3 14M12 4C14.4 6.5 15.6 9.5 15.7 14" stroke="#000" strokeWidth={1.3} />
        </mask>
      </defs>
      <g className="la-umbrella-off__jolt">
        <g mask={`url(#${id}-rain)`}>
          <path className="la-umbrella-off__fx-rain-a" d="M3.2 1.8V22.2" />
          <path className="la-umbrella-off__fx-rain-b" d="M8 1.8V22.2" />
          <path className="la-umbrella-off__fx-rain-b" d="M16 1.8V22.2" />
          <path className="la-umbrella-off__fx-rain-a" d="M20.8 1.8V22.2" />
        </g>
        <path d="M12 13v7a2 2 0 0 0 4 0" />
        <path d="M12 2v2" />
        <g className="la-umbrella-off__cut">
          <path d="M18.656 13h2.336a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-12.07-7.51" />
          <path d="M5.961 5.957a10.28 10.28 0 0 0-3.922 5.769A1 1 0 0 0 3 13h10" />
        </g>
        <g mask={`url(#${id}-ribs)`}>
          <path className="la-umbrella-off__fx-canopy" fill="currentColor" fillOpacity={0} d="M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z" />
        </g>
        <circle className="la-umbrella-off__fx-splash-1" cx="4" cy="5.7" r="1.1" fill="currentColor" stroke="none" />
        <circle className="la-umbrella-off__fx-splash-2" cx="20" cy="5.7" r="1.1" fill="currentColor" stroke="none" />
        <circle className="la-umbrella-off__fx-splash-3" cx="8" cy="2.9" r="1.1" fill="currentColor" stroke="none" />
        <circle className="la-umbrella-off__fx-splash-4" cx="16" cy="2.9" r="1.1" fill="currentColor" stroke="none" />
        <path className="la-umbrella-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default UmbrellaOffIcon
