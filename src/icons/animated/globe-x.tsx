import { useId, type SVGProps } from 'react'

export interface GlobeXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Refused: one stroke of the X is drawn back up into its corner and the globe leans over and spins; the stroke strikes down
// across again, crossing it out, and the globe is stopped dead, back upright, with a clunk.
const css = `
.la-globe-x .la-globe-x__fx-globe, .la-globe-x .la-globe-x__fx-line, .la-globe-x .la-globe-x__fx-meridian-1, .la-globe-x .la-globe-x__fx-meridian-2, .la-globe-x .la-globe-x__fx-meridian-3 { opacity: 0; }
.la-globe-x .la-globe-x__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-x:hover .la-globe-x__art, .la-globe-x.la-on .la-globe-x__art { animation: la-globe-x-art 1.15s steps(1, end) both; }
.la-globe-x:hover .la-globe-x__fx-globe, .la-globe-x.la-on .la-globe-x__fx-globe { animation: la-globe-x-fx-globe 1.15s steps(1, end) both; }
.la-globe-x:hover .la-globe-x__fx-line, .la-globe-x.la-on .la-globe-x__fx-line { animation: la-globe-x-fx-globe 1.15s steps(1, end) both; }
.la-globe-x:hover .la-globe-x__axis, .la-globe-x.la-on .la-globe-x__axis { animation: la-globe-x-tilt 1.15s both; }
.la-globe-x:hover .la-globe-x__fx-meridian-1, .la-globe-x.la-on .la-globe-x__fx-meridian-1 { animation: la-globe-x-meridian-1 1.15s linear both; }
.la-globe-x:hover .la-globe-x__fx-meridian-2, .la-globe-x.la-on .la-globe-x__fx-meridian-2 { animation: la-globe-x-meridian-2 1.15s linear both; }
.la-globe-x:hover .la-globe-x__fx-meridian-3, .la-globe-x.la-on .la-globe-x__fx-meridian-3 { animation: la-globe-x-meridian-3 1.15s linear both; }
.la-globe-x:hover .la-globe-x__body, .la-globe-x.la-on .la-globe-x__body { animation: la-globe-x-jolt 1.15s both; }
.la-globe-x:hover .la-globe-x__cross, .la-globe-x.la-on .la-globe-x__cross { animation: la-globe-x-cross 1.15s both; }
.la-globe-x:hover .la-globe-x__x, .la-globe-x.la-on .la-globe-x__x { animation: la-globe-x-x 1.15s both; }
@keyframes la-globe-x-art {
  0% { opacity: 1; }
  6% { opacity: 0; }
  73%, 100% { opacity: 1; }
}
@keyframes la-globe-x-fx-globe {
  0% { opacity: 0; }
  6% { opacity: 1; }
  73%, 100% { opacity: 0; }
}
@keyframes la-globe-x-tilt {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 70% { transform: rotate(13deg); animation-timing-function: linear; }
  73%, 100% { transform: none; }
}
@keyframes la-globe-x-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  7.39% { opacity: 1; rx: 3.85px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  12.17% { opacity: 1; rx: 2.64px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  16.09% { opacity: 1; rx: 1.77px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  21.3% { opacity: 1; rx: 1.79px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  27.83% { opacity: 1; rx: 2.76px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  34.78% { opacity: 1; rx: 4.75px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  41.74% { opacity: 1; rx: 7.32px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  41.79% { opacity: 0; rx: 7.32px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  54.3% { opacity: 0; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  54.35% { opacity: 1; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  59.13% { opacity: 1; rx: 4.46px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  61.74% { opacity: 1; rx: 2.61px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  62.12% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  62.17% { opacity: 1; rx: 2.3px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.6% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.65% { opacity: 1; rx: 0.21px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  70.43% { opacity: 1; rx: 3.22px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  72.17% { opacity: 1; rx: 4px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
}
@keyframes la-globe-x-meridian-2 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  7.39% { opacity: 1; rx: 4.15px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  15.65% { opacity: 1; rx: 5.97px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  21.3% { opacity: 1; rx: 6px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  27.83% { opacity: 1; rx: 5.17px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  33.91% { opacity: 1; rx: 3.53px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  36.52% { opacity: 1; rx: 2.53px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  36.91% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  36.96% { opacity: 1; rx: 2.35px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  41.74% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  42.12% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  42.17% { opacity: 1; rx: 0.22px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  54.35% { opacity: 1; rx: 7.33px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  54.4% { opacity: 0; rx: 7.33px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  65.17% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  72.17% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-x-meridian-3 {
  41.69% { opacity: 0; rx: 7.34px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  41.74% { opacity: 1; rx: 7.34px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  46.52% { opacity: 1; rx: 5.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 2.48px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 2.19px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  53.91% { opacity: 1; rx: 0.32px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  54.3% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  54.35% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  61.74% { opacity: 1; rx: 5.3px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  65.22% { opacity: 1; rx: 7.27px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
  65.27% { opacity: 0; rx: 7.27px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: 0; }
}
@keyframes la-globe-x-jolt {
  0%, 71% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: translate(-1px, 1px); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@keyframes la-globe-x-cross {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  16%, 62% { transform: translate(.8px, -.8px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: .62; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-globe-x-x {
  0%, 71% { transform: none; animation-timing-function: steps(1, end); }
  72%, 80% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-x .la-globe-x__art, .la-globe-x .la-globe-x__fx-globe, .la-globe-x .la-globe-x__fx-line, .la-globe-x .la-globe-x__axis, .la-globe-x .la-globe-x__fx-meridian-1, .la-globe-x .la-globe-x__fx-meridian-2, .la-globe-x .la-globe-x__fx-meridian-3, .la-globe-x .la-globe-x__body, .la-globe-x .la-globe-x__cross, .la-globe-x .la-globe-x__x { animation: none !important; } }
`

export function GlobeXIcon({ size = 24, animate, className, ...props }: GlobeXIconProps) {
  const id = `la-globe-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-globe-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect x="13" y="-1" width="12" height="11" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-globe-x__body">
        <g className="la-globe-x__art">
          <path d="M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10" />
        </g>
        <g className="la-globe-x__fx-globe">
          <path className="la-globe-x__fx-line" d="M22 12A10 10 0 1 1 12 2" />
          <g mask={`url(#${id})`}>
            <g className="la-globe-x__axis">
              <ellipse className="la-globe-x__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
              <ellipse className="la-globe-x__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
              <ellipse className="la-globe-x__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
              <path className="la-globe-x__fx-line" d="M2 12h20" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-globe-x__x">
        <path d="m16 3 5 5" />
        <path className="la-globe-x__cross" pathLength={1} d="m21 3-5 5" />
      </g>
    </svg>
  )
}

export default GlobeXIcon
