import { useId, type SVGProps } from 'react'

export interface GlobeClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Around the clock: the hands are wound back and race round, the long one twice for the short one's once, and the globe
// turns with them, its axis leaning over, until both glide to a stop together.
const css = `
.la-globe-clock .la-globe-clock__fx-globe, .la-globe-clock .la-globe-clock__fx-line, .la-globe-clock .la-globe-clock__fx-meridian-1, .la-globe-clock .la-globe-clock__fx-meridian-2, .la-globe-clock .la-globe-clock__fx-meridian-3 { opacity: 0; }
.la-globe-clock .la-globe-clock__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-clock:hover .la-globe-clock__art, .la-globe-clock.la-on .la-globe-clock__art { animation: la-globe-clock-art 1.15s steps(1, end) both; }
.la-globe-clock:hover .la-globe-clock__fx-globe, .la-globe-clock.la-on .la-globe-clock__fx-globe { animation: la-globe-clock-fx-globe 1.15s steps(1, end) both; }
.la-globe-clock:hover .la-globe-clock__fx-line, .la-globe-clock.la-on .la-globe-clock__fx-line { animation: la-globe-clock-fx-globe 1.15s steps(1, end) both; }
.la-globe-clock:hover .la-globe-clock__axis, .la-globe-clock.la-on .la-globe-clock__axis { animation: la-globe-clock-tilt 1.15s both; }
.la-globe-clock:hover .la-globe-clock__fx-meridian-1, .la-globe-clock.la-on .la-globe-clock__fx-meridian-1 { animation: la-globe-clock-meridian-1 1.15s linear both; }
.la-globe-clock:hover .la-globe-clock__fx-meridian-2, .la-globe-clock.la-on .la-globe-clock__fx-meridian-2 { animation: la-globe-clock-meridian-2 1.15s linear both; }
.la-globe-clock:hover .la-globe-clock__fx-meridian-3, .la-globe-clock.la-on .la-globe-clock__fx-meridian-3 { animation: la-globe-clock-meridian-3 1.15s linear both; }
.la-globe-clock:hover .la-globe-clock__hands, .la-globe-clock.la-on .la-globe-clock__hands { animation: la-globe-clock-hands 1.15s steps(1, end) both; }
.la-globe-clock .la-globe-clock__fx-long { transform-box: view-box; transform-origin: 17px 7.2px; }
.la-globe-clock .la-globe-clock__fx-long { opacity: 0; }
.la-globe-clock:hover .la-globe-clock__fx-long, .la-globe-clock.la-on .la-globe-clock__fx-long { animation: la-globe-clock-fx-long 1.15s both; }
.la-globe-clock .la-globe-clock__fx-short { transform-box: view-box; transform-origin: 17px 7.2px; }
.la-globe-clock .la-globe-clock__fx-short { opacity: 0; }
.la-globe-clock:hover .la-globe-clock__fx-short, .la-globe-clock.la-on .la-globe-clock__fx-short { animation: la-globe-clock-fx-short 1.15s both; }
@keyframes la-globe-clock-art {
  0% { opacity: 1; }
  2% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-globe-clock-fx-globe {
  0% { opacity: 0; }
  2% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-globe-clock-tilt {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 48% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-globe-clock-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  3.48% { opacity: 1; rx: 3.61px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  9.57% { opacity: 1; rx: 1.87px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  14.35% { opacity: 1; rx: 1.67px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  20.87% { opacity: 1; rx: 2.15px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  27.39% { opacity: 1; rx: 3.55px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  36.09% { opacity: 1; rx: 6.63px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  37.83% { opacity: 1; rx: 7.29px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  37.88% { opacity: 0; rx: 7.29px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  50.82% { opacity: 0; rx: 7.41px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 7.41px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  60.87% { opacity: 1; rx: 2.54px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  61.25% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  61.3% { opacity: 1; rx: 2.33px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 0.07px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.91% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.96% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  73.48% { opacity: 1; rx: 2.14px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  80.87% { opacity: 1; rx: 3.48px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  89.13% { opacity: 1; rx: 4px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
}
@keyframes la-globe-clock-meridian-2 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  3.48% { opacity: 1; rx: 4.39px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  9.57% { opacity: 1; rx: 5.93px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  16.09% { opacity: 1; rx: 6.06px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  23.04% { opacity: 1; rx: 5.39px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  29.13% { opacity: 1; rx: 3.92px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  33.04% { opacity: 1; rx: 2.44px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  33.43% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  33.48% { opacity: 1; rx: 2.24px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 0.06px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  38.21% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  38.26% { opacity: 1; rx: 0.19px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  49.13% { opacity: 1; rx: 6.44px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  50.87% { opacity: 1; rx: 7.25px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  50.92% { opacity: 0; rx: 7.25px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  66.47% { opacity: 0; rx: 7.38px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 7.38px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  76.52% { opacity: 1; rx: 5.13px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  84.78% { opacity: 1; rx: 4.16px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-clock-meridian-3 {
  37.78% { opacity: 0; rx: 7.37px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 7.37px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  43.04% { opacity: 1; rx: 4.95px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  46.96% { opacity: 1; rx: 2.62px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  47.34% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.32 0.68; stroke-dashoffset: -0.25; }
  47.39% { opacity: 1; rx: 2.35px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 0.11px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 0.16px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  57.83% { opacity: 1; rx: 3.96px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  63.48% { opacity: 1; rx: 6.36px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  66.96% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
  67.01% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.18 0.82; stroke-dashoffset: -0.07; }
}
@keyframes la-globe-clock-hands {
  0% { opacity: 1; }
  2% { opacity: 0; }
  90%, 100% { opacity: 1; }
}
@keyframes la-globe-clock-fx-long {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  12%, 14% { opacity: 1; transform: rotate(-50deg); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  90% { opacity: 1; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-globe-clock-fx-short {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  12%, 14% { opacity: 1; transform: rotate(-25deg); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  90% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) { .la-globe-clock .la-globe-clock__art, .la-globe-clock .la-globe-clock__fx-globe, .la-globe-clock .la-globe-clock__fx-line, .la-globe-clock .la-globe-clock__axis, .la-globe-clock .la-globe-clock__fx-meridian-1, .la-globe-clock .la-globe-clock__fx-meridian-2, .la-globe-clock .la-globe-clock__fx-meridian-3, .la-globe-clock .la-globe-clock__hands, .la-globe-clock .la-globe-clock__fx-long, .la-globe-clock .la-globe-clock__fx-short { animation: none !important; } }
`

export function GlobeClockIcon({ size = 24, animate, className, ...props }: GlobeClockIconProps) {
  const id = `la-globe-clock-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-globe-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="17" cy="7" r="7.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-globe-clock__art">
        <path d="M15.5 15.758A14.5 14.5 0 0 1 12.001 22 10 10 0 0 1 9.5 2.316" />
        <path d="M21.678 14.5a10 10 0 0 1-9.677 7.5 14.48 14.48 0 0 1-4.009-10 16 16 0 0 1 .307-3" />
      </g>
      <path className="la-globe-clock__axis" d="M2 12h7.5" />
      <g className="la-globe-clock__fx-globe">
        <path className="la-globe-clock__fx-line" d="M9.5 2.316A10 10 0 0 0 12 22a10 10 0 0 0 9.678-7.5" />
        <g mask={`url(#${id})`}>
          <g className="la-globe-clock__axis">
            <ellipse className="la-globe-clock__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-clock__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-clock__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
          </g>
        </g>
      </g>
      <path className="la-globe-clock__hands" d="M17 5.5v1.7l1 .625" />
      <path className="la-globe-clock__fx-long" d="M17 5v2.2" />
      <path className="la-globe-clock__fx-short" d="M17 7.2l1 .625" />
      <circle cx="17" cy="7" r="5" />
    </svg>
  )
}

export default GlobeClockIcon
