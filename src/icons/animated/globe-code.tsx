import { useId, type SVGProps } from 'react'

export interface GlobeCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Run: the two brackets click shut into a diamond while the globe is wound up, then spring apart and send the globe
// spinning, its axis leaning over, until it glides upright to a stop.
const css = `
.la-globe-code .la-globe-code__fx-globe, .la-globe-code .la-globe-code__fx-line, .la-globe-code .la-globe-code__fx-meridian-1, .la-globe-code .la-globe-code__fx-meridian-2, .la-globe-code .la-globe-code__fx-meridian-3 { opacity: 0; }
.la-globe-code .la-globe-code__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-code:hover .la-globe-code__art, .la-globe-code.la-on .la-globe-code__art { animation: la-globe-code-art 1.15s steps(1, end) both; }
.la-globe-code:hover .la-globe-code__fx-globe, .la-globe-code.la-on .la-globe-code__fx-globe { animation: la-globe-code-fx-globe 1.15s steps(1, end) both; }
.la-globe-code:hover .la-globe-code__fx-line, .la-globe-code.la-on .la-globe-code__fx-line { animation: la-globe-code-fx-globe 1.15s steps(1, end) both; }
.la-globe-code:hover .la-globe-code__axis, .la-globe-code.la-on .la-globe-code__axis { animation: la-globe-code-tilt 1.15s both; }
.la-globe-code:hover .la-globe-code__fx-meridian-1, .la-globe-code.la-on .la-globe-code__fx-meridian-1 { animation: la-globe-code-meridian-1 1.15s linear both; }
.la-globe-code:hover .la-globe-code__fx-meridian-2, .la-globe-code.la-on .la-globe-code__fx-meridian-2 { animation: la-globe-code-meridian-2 1.15s linear both; }
.la-globe-code:hover .la-globe-code__fx-meridian-3, .la-globe-code.la-on .la-globe-code__fx-meridian-3 { animation: la-globe-code-meridian-3 1.15s linear both; }
.la-globe-code:hover .la-globe-code__left, .la-globe-code.la-on .la-globe-code__left { animation: la-globe-code-left 1.15s both; }
.la-globe-code:hover .la-globe-code__right, .la-globe-code.la-on .la-globe-code__right { animation: la-globe-code-right 1.15s both; }
@keyframes la-globe-code-art {
  0% { opacity: 1; }
  2% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-globe-code-fx-globe {
  0% { opacity: 0; }
  2% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-globe-code-tilt {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 48% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-globe-code-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  3.48% { opacity: 1; rx: 3.61px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  9.57% { opacity: 1; rx: 1.87px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  14.35% { opacity: 1; rx: 1.67px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  20.87% { opacity: 1; rx: 2.15px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  27.39% { opacity: 1; rx: 3.55px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  36.09% { opacity: 1; rx: 6.63px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  37.83% { opacity: 1; rx: 7.29px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  37.88% { opacity: 0; rx: 7.29px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  50.82% { opacity: 0; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  59.13% { opacity: 1; rx: 3.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  59.52% { opacity: 1; rx: 3.26px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  59.57% { opacity: 1; rx: 3.17px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 0.07px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.91% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  66.96% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  73.48% { opacity: 1; rx: 2.14px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  80.87% { opacity: 1; rx: 3.48px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  89.13% { opacity: 1; rx: 4px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
}
@keyframes la-globe-code-meridian-2 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  3.48% { opacity: 1; rx: 4.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  9.57% { opacity: 1; rx: 5.93px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  16.09% { opacity: 1; rx: 6.06px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  23.04% { opacity: 1; rx: 5.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  29.13% { opacity: 1; rx: 3.92px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  30.87% { opacity: 1; rx: 3.31px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  31.25% { opacity: 1; rx: 3.26px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  31.3% { opacity: 1; rx: 3.15px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  36.96% { opacity: 1; rx: 0.53px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 0.06px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  38.21% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  38.26% { opacity: 1; rx: 0.19px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  49.13% { opacity: 1; rx: 6.44px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  50.87% { opacity: 1; rx: 7.25px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  50.92% { opacity: 0; rx: 7.25px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  66.47% { opacity: 0; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  76.52% { opacity: 1; rx: 5.13px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  84.78% { opacity: 1; rx: 4.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-code-meridian-3 {
  37.78% { opacity: 0; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  43.04% { opacity: 1; rx: 4.95px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  45.65% { opacity: 1; rx: 3.43px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  46.04% { opacity: 1; rx: 3.26px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  46.09% { opacity: 1; rx: 3.16px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 0.11px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 0.16px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  57.83% { opacity: 1; rx: 3.96px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  63.48% { opacity: 1; rx: 6.36px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  66.96% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  67.01% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
}
@keyframes la-globe-code-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 20% { transform: translateX(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 100% { transform: none; }
}
@keyframes la-globe-code-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 20% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-code .la-globe-code__art, .la-globe-code .la-globe-code__fx-globe, .la-globe-code .la-globe-code__fx-line, .la-globe-code .la-globe-code__axis, .la-globe-code .la-globe-code__fx-meridian-1, .la-globe-code .la-globe-code__fx-meridian-2, .la-globe-code .la-globe-code__fx-meridian-3, .la-globe-code .la-globe-code__left, .la-globe-code .la-globe-code__right { animation: none !important; } }
`

export function GlobeCodeIcon({ size = 24, animate, className, ...props }: GlobeCodeIconProps) {
  const id = `la-globe-code-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-globe-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect x="12.4" y="-1" width="13" height="13.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-globe-code__art">
        <path d="M15.861 14A14.5 14.5 0 0 1 12 22a14.48 14.48 0 0 1 0-20 10 10 0 1 0 9.888 11.5" />
      </g>
      <path className="la-globe-code__axis" d="M2 12h8.5" />
      <g className="la-globe-code__fx-globe">
        <path className="la-globe-code__fx-line" d="M12 2a10 10 0 1 0 9.888 11.5" />
        <g mask={`url(#${id})`}>
          <g className="la-globe-code__axis">
            <ellipse className="la-globe-code__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-code__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-code__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
          </g>
        </g>
      </g>
      <path className="la-globe-code__left" d="M15.5 10 13 7.5 15.5 5" />
      <path className="la-globe-code__right" d="M19.5 5 22 7.5 19.5 10" />
    </svg>
  )
}

export default GlobeCodeIcon
