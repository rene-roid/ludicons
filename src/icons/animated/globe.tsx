import type { SVGProps } from 'react'

export interface GlobeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun by hand: the globe is wound back a little, then whirls round, its meridians sweeping across the front from
// left to right while the axis leans over, and it glides upright to a stop.
// The meridians are true projections: ellipses whose half width is the sine of their longitude, half drawn with a dash.
const css = `
.la-globe .la-globe__fx-globe, .la-globe .la-globe__fx-meridian-1, .la-globe .la-globe__fx-meridian-2, .la-globe .la-globe__fx-meridian-3 { opacity: 0; }
.la-globe .la-globe__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe:hover .la-globe__art, .la-globe.la-on .la-globe__art { animation: la-globe-art 1.15s steps(1, end) both; }
.la-globe:hover .la-globe__fx-globe, .la-globe.la-on .la-globe__fx-globe { animation: la-globe-fx-globe 1.15s steps(1, end) both; }
.la-globe:hover .la-globe__axis, .la-globe.la-on .la-globe__axis { animation: la-globe-tilt 1.15s both; }
.la-globe:hover .la-globe__fx-meridian-1, .la-globe.la-on .la-globe__fx-meridian-1 { animation: la-globe-meridian-1 1.15s linear both; }
.la-globe:hover .la-globe__fx-meridian-2, .la-globe.la-on .la-globe__fx-meridian-2 { animation: la-globe-meridian-2 1.15s linear both; }
.la-globe:hover .la-globe__fx-meridian-3, .la-globe.la-on .la-globe__fx-meridian-3 { animation: la-globe-meridian-3 1.15s linear both; }
@keyframes la-globe-art {
  0% { opacity: 1; }
  2% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-globe-fx-globe {
  0% { opacity: 0; }
  2% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-globe-tilt {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 48% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-globe-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  3.48% { opacity: 1; rx: 3.61px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  9.57% { opacity: 1; rx: 1.87px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  14.35% { opacity: 1; rx: 1.67px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  20.87% { opacity: 1; rx: 2.15px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  27.39% { opacity: 1; rx: 3.55px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  36.09% { opacity: 1; rx: 6.63px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  37.83% { opacity: 1; rx: 7.29px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  37.88% { opacity: 0; rx: 7.29px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  50.82% { opacity: 0; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 0.59px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 0.07px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.91% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.96% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  73.48% { opacity: 1; rx: 2.14px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  80.87% { opacity: 1; rx: 3.48px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  89.13% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
}
@keyframes la-globe-meridian-2 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  3.48% { opacity: 1; rx: 4.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  9.57% { opacity: 1; rx: 5.93px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  16.09% { opacity: 1; rx: 6.06px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  23.04% { opacity: 1; rx: 5.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  29.13% { opacity: 1; rx: 3.92px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  34.78% { opacity: 1; rx: 1.64px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 0.06px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  38.21% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  38.26% { opacity: 1; rx: 0.19px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  49.13% { opacity: 1; rx: 6.44px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  50.87% { opacity: 1; rx: 7.25px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  50.92% { opacity: 0; rx: 7.25px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  66.47% { opacity: 0; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  76.52% { opacity: 1; rx: 5.13px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  84.78% { opacity: 1; rx: 4.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-meridian-3 {
  37.78% { opacity: 0; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  43.04% { opacity: 1; rx: 4.95px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 0.11px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 0.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  57.83% { opacity: 1; rx: 3.96px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  63.48% { opacity: 1; rx: 6.36px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  66.96% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  67.01% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
}
@media (prefers-reduced-motion: reduce) { .la-globe .la-globe__art, .la-globe .la-globe__fx-globe, .la-globe .la-globe__axis, .la-globe .la-globe__fx-meridian-1, .la-globe .la-globe__fx-meridian-2, .la-globe .la-globe__fx-meridian-3 { animation: none !important; } }
`

export function GlobeIcon({ size = 24, animate, className, ...props }: GlobeIconProps) {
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
      className={`la-globe${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-globe__art">
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      </g>
      <circle cx="12" cy="12" r="10" />
      <path className="la-globe__axis" d="M2 12h20" />
      <g className="la-globe__fx-globe">
        <g className="la-globe__axis">
          <ellipse className="la-globe__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
          <ellipse className="la-globe__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
          <ellipse className="la-globe__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
        </g>
      </g>
    </svg>
  )
}

export default GlobeIcon
