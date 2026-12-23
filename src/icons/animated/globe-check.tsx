import { useId, type SVGProps } from 'react'

export interface GlobeCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All clear: the check's long stroke draws back while the globe is wound up, then flicks out and sends the globe spinning,
// its axis leaning over, until it glides upright to a stop.
const css = `
.la-globe-check .la-globe-check__fx-globe, .la-globe-check .la-globe-check__fx-line, .la-globe-check .la-globe-check__fx-meridian-1, .la-globe-check .la-globe-check__fx-meridian-2, .la-globe-check .la-globe-check__fx-meridian-3 { opacity: 0; }
.la-globe-check .la-globe-check__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-check:hover .la-globe-check__art, .la-globe-check.la-on .la-globe-check__art { animation: la-globe-check-art 1.15s steps(1, end) both; }
.la-globe-check:hover .la-globe-check__fx-globe, .la-globe-check.la-on .la-globe-check__fx-globe { animation: la-globe-check-fx-globe 1.15s steps(1, end) both; }
.la-globe-check:hover .la-globe-check__fx-line, .la-globe-check.la-on .la-globe-check__fx-line { animation: la-globe-check-fx-globe 1.15s steps(1, end) both; }
.la-globe-check:hover .la-globe-check__axis, .la-globe-check.la-on .la-globe-check__axis { animation: la-globe-check-tilt 1.15s both; }
.la-globe-check:hover .la-globe-check__fx-meridian-1, .la-globe-check.la-on .la-globe-check__fx-meridian-1 { animation: la-globe-check-meridian-1 1.15s linear both; }
.la-globe-check:hover .la-globe-check__fx-meridian-2, .la-globe-check.la-on .la-globe-check__fx-meridian-2 { animation: la-globe-check-meridian-2 1.15s linear both; }
.la-globe-check:hover .la-globe-check__fx-meridian-3, .la-globe-check.la-on .la-globe-check__fx-meridian-3 { animation: la-globe-check-meridian-3 1.15s linear both; }
.la-globe-check:hover .la-globe-check__check, .la-globe-check.la-on .la-globe-check__check { animation: la-globe-check-check 1.15s both; }
@keyframes la-globe-check-art {
  0% { opacity: 1; }
  2% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-globe-check-fx-globe {
  0% { opacity: 0; }
  2% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-globe-check-tilt {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 48% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-globe-check-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  3.48% { opacity: 1; rx: 3.61px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  9.57% { opacity: 1; rx: 1.87px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  14.35% { opacity: 1; rx: 1.67px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  20.87% { opacity: 1; rx: 2.15px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  27.39% { opacity: 1; rx: 3.55px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  36.09% { opacity: 1; rx: 6.63px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  37.83% { opacity: 1; rx: 7.29px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  37.88% { opacity: 0; rx: 7.29px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  50.82% { opacity: 0; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  60.87% { opacity: 1; rx: 2.54px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  61.25% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  61.3% { opacity: 1; rx: 2.33px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 0.07px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.91% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.96% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  73.48% { opacity: 1; rx: 2.14px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  80.87% { opacity: 1; rx: 3.48px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  89.13% { opacity: 1; rx: 4px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
}
@keyframes la-globe-check-meridian-2 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  3.48% { opacity: 1; rx: 4.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  9.57% { opacity: 1; rx: 5.93px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  16.09% { opacity: 1; rx: 6.06px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  23.04% { opacity: 1; rx: 5.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  29.13% { opacity: 1; rx: 3.92px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  33.04% { opacity: 1; rx: 2.44px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  33.43% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  33.48% { opacity: 1; rx: 2.24px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 0.06px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  38.21% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  38.26% { opacity: 1; rx: 0.19px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  49.13% { opacity: 1; rx: 6.44px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  50.87% { opacity: 1; rx: 7.25px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  50.92% { opacity: 0; rx: 7.25px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  66.47% { opacity: 0; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  76.52% { opacity: 1; rx: 5.13px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  84.78% { opacity: 1; rx: 4.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-check-meridian-3 {
  37.78% { opacity: 0; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  43.04% { opacity: 1; rx: 4.95px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  46.96% { opacity: 1; rx: 2.62px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  47.34% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  47.39% { opacity: 1; rx: 2.35px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 0.11px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 0.16px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  57.83% { opacity: 1; rx: 3.96px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  63.48% { opacity: 1; rx: 6.36px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  66.96% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  67.01% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
}
@keyframes la-globe-check-check {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  14%, 18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  30%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-check .la-globe-check__art, .la-globe-check .la-globe-check__fx-globe, .la-globe-check .la-globe-check__fx-line, .la-globe-check .la-globe-check__axis, .la-globe-check .la-globe-check__fx-meridian-1, .la-globe-check .la-globe-check__fx-meridian-2, .la-globe-check .la-globe-check__fx-meridian-3, .la-globe-check .la-globe-check__check { animation: none !important; } }
`

export function GlobeCheckIcon({ size = 24, animate, className, ...props }: GlobeCheckIconProps) {
  const id = `la-globe-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-globe-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect x="13" y="-1" width="12" height="9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-globe-check__art">
        <path d="M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10" />
      </g>
      <g className="la-globe-check__fx-globe">
        <path className="la-globe-check__fx-line" d="M22 12A10 10 0 1 1 12 2" />
        <g mask={`url(#${id})`}>
          <g className="la-globe-check__axis">
            <ellipse className="la-globe-check__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-check__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-check__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <path className="la-globe-check__fx-line" d="M2 12h20" />
          </g>
        </g>
      </g>
      <path className="la-globe-check__check" pathLength={1} d="m15 6 2 2 4-4" />
    </svg>
  )
}

export default GlobeCheckIcon
