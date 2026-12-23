import { useId, type SVGProps } from 'react'

export interface GlobePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Screwed on: the plus is wound back and turned half round like a screw, and the turn drives the globe, which spins with
// its axis leaning over until it glides upright to a stop.
const css = `
.la-globe-plus .la-globe-plus__fx-globe, .la-globe-plus .la-globe-plus__fx-line, .la-globe-plus .la-globe-plus__fx-meridian-1, .la-globe-plus .la-globe-plus__fx-meridian-2, .la-globe-plus .la-globe-plus__fx-meridian-3 { opacity: 0; }
.la-globe-plus .la-globe-plus__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-plus:hover .la-globe-plus__art, .la-globe-plus.la-on .la-globe-plus__art { animation: la-globe-plus-art 1.15s steps(1, end) both; }
.la-globe-plus:hover .la-globe-plus__fx-globe, .la-globe-plus.la-on .la-globe-plus__fx-globe { animation: la-globe-plus-fx-globe 1.15s steps(1, end) both; }
.la-globe-plus:hover .la-globe-plus__fx-line, .la-globe-plus.la-on .la-globe-plus__fx-line { animation: la-globe-plus-fx-globe 1.15s steps(1, end) both; }
.la-globe-plus:hover .la-globe-plus__axis, .la-globe-plus.la-on .la-globe-plus__axis { animation: la-globe-plus-tilt 1.15s both; }
.la-globe-plus:hover .la-globe-plus__fx-meridian-1, .la-globe-plus.la-on .la-globe-plus__fx-meridian-1 { animation: la-globe-plus-meridian-1 1.15s linear both; }
.la-globe-plus:hover .la-globe-plus__fx-meridian-2, .la-globe-plus.la-on .la-globe-plus__fx-meridian-2 { animation: la-globe-plus-meridian-2 1.15s linear both; }
.la-globe-plus:hover .la-globe-plus__fx-meridian-3, .la-globe-plus.la-on .la-globe-plus__fx-meridian-3 { animation: la-globe-plus-meridian-3 1.15s linear both; }
.la-globe-plus .la-globe-plus__plus { transform-box: view-box; transform-origin: 19px 5px; }
.la-globe-plus:hover .la-globe-plus__plus, .la-globe-plus.la-on .la-globe-plus__plus { animation: la-globe-plus-plus 1.15s both; }
@keyframes la-globe-plus-art {
  0% { opacity: 1; }
  2% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-globe-plus-fx-globe {
  0% { opacity: 0; }
  2% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-globe-plus-tilt {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 48% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-globe-plus-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  3.48% { opacity: 1; rx: 3.61px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  9.57% { opacity: 1; rx: 1.87px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  14.35% { opacity: 1; rx: 1.67px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  20.87% { opacity: 1; rx: 2.15px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  27.39% { opacity: 1; rx: 3.55px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  36.09% { opacity: 1; rx: 6.63px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  37.83% { opacity: 1; rx: 7.29px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  37.88% { opacity: 0; rx: 7.29px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  50.82% { opacity: 0; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  60.87% { opacity: 1; rx: 2.54px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  61.25% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  61.3% { opacity: 1; rx: 2.33px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 0.07px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.91% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.96% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  73.48% { opacity: 1; rx: 2.14px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  80.87% { opacity: 1; rx: 3.48px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  89.13% { opacity: 1; rx: 4px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
}
@keyframes la-globe-plus-meridian-2 {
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
  38.26% { opacity: 1; rx: 0.19px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  49.13% { opacity: 1; rx: 6.44px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  50.87% { opacity: 1; rx: 7.25px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  50.92% { opacity: 0; rx: 7.25px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  66.47% { opacity: 0; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  76.52% { opacity: 1; rx: 5.13px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  84.78% { opacity: 1; rx: 4.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-plus-meridian-3 {
  37.78% { opacity: 0; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  43.04% { opacity: 1; rx: 4.95px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  46.96% { opacity: 1; rx: 2.62px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  47.34% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  47.39% { opacity: 1; rx: 2.35px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 0.11px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 0.16px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  57.83% { opacity: 1; rx: 3.96px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  63.48% { opacity: 1; rx: 6.36px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  66.96% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
  67.01% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.27 0.73; stroke-dashoffset: -0.98; }
}
@keyframes la-globe-plus-plus {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 14% { transform: rotate(-40deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  72% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  72.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-plus .la-globe-plus__art, .la-globe-plus .la-globe-plus__fx-globe, .la-globe-plus .la-globe-plus__fx-line, .la-globe-plus .la-globe-plus__axis, .la-globe-plus .la-globe-plus__fx-meridian-1, .la-globe-plus .la-globe-plus__fx-meridian-2, .la-globe-plus .la-globe-plus__fx-meridian-3, .la-globe-plus .la-globe-plus__plus { animation: none !important; } }
`

export function GlobePlusIcon({ size = 24, animate, className, ...props }: GlobePlusIconProps) {
  const id = `la-globe-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-globe-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="19" cy="5" r="5.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-globe-plus__art">
        <path d="M15.929 10.563A14.5 14.5 0 0 1 12 22a1 1 0 0 1 0-20 15 15 0 0 1 .68.768" />
        <path d="M21.92 10.734A10 10 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 0 1 1.266.08" />
      </g>
      <path className="la-globe-plus__axis" d="M22 12H2" />
      <g className="la-globe-plus__fx-globe">
        <path className="la-globe-plus__fx-line" d="M13.266 2.08A10 10 0 1 0 21.92 10.734" />
        <g mask={`url(#${id})`}>
          <g className="la-globe-plus__axis">
            <ellipse className="la-globe-plus__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-plus__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-plus__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
          </g>
        </g>
      </g>
      <g className="la-globe-plus__plus">
        <path d="M19 2v6" />
        <path d="M22 5h-6" />
      </g>
    </svg>
  )
}

export default GlobePlusIcon
