import { type SVGProps, useId } from 'react'

export interface LandmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Floodlit: night comes down over the temple until it is one dark block; then the caretaker throws the switches and
// one after another the columns are lit from the floor up, white against the dark, until the whole front is shining;
// and day breaks from the ground up.
const css = `
.la-landmark .la-landmark__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-landmark:hover .la-landmark__fx-night, .la-landmark.la-on .la-landmark__fx-night { animation: la-landmark-night 1.3s both; }
.la-landmark:hover .la-landmark__beam-a, .la-landmark.la-on .la-landmark__beam-a { animation: la-landmark-beam-a 1.3s both; }
.la-landmark:hover .la-landmark__beam-b, .la-landmark.la-on .la-landmark__beam-b { animation: la-landmark-beam-b 1.3s both; }
.la-landmark:hover .la-landmark__beam-c, .la-landmark.la-on .la-landmark__beam-c { animation: la-landmark-beam-c 1.3s both; }
.la-landmark:hover .la-landmark__beam-d, .la-landmark.la-on .la-landmark__beam-d { animation: la-landmark-beam-d 1.3s both; }
@keyframes la-landmark-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  1.54% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  73.85% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.08%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-landmark-beam-a {
  0% { opacity: 0; stroke-dasharray: 1 20; animation-timing-function: steps(1, end); }
  25.38% { opacity: 1; stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  35.38%, 100% { opacity: 1; stroke-dasharray: 8 20; }
}
@keyframes la-landmark-beam-b {
  0% { opacity: 0; stroke-dasharray: 1 20; animation-timing-function: steps(1, end); }
  33.85% { opacity: 1; stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  43.85%, 100% { opacity: 1; stroke-dasharray: 8 20; }
}
@keyframes la-landmark-beam-c {
  0% { opacity: 0; stroke-dasharray: 1 20; animation-timing-function: steps(1, end); }
  42.31% { opacity: 1; stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  52.31%, 100% { opacity: 1; stroke-dasharray: 8 20; }
}
@keyframes la-landmark-beam-d {
  0% { opacity: 0; stroke-dasharray: 1 20; animation-timing-function: steps(1, end); }
  50.77% { opacity: 1; stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  60.77%, 100% { opacity: 1; stroke-dasharray: 8 20; }
}
@media (prefers-reduced-motion: reduce) { .la-landmark .la-landmark__fx-night, .la-landmark .la-landmark__beam-a, .la-landmark .la-landmark__beam-b, .la-landmark .la-landmark__beam-c, .la-landmark .la-landmark__beam-d { animation: none !important; } }
`

export function LandmarkIcon({ size = 24, animate, className, ...props }: LandmarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-landmark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-landmark-house-${uid}`}>
          <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949zM4 6h16v16H4z" />
        </clipPath>
        <mask id={`la-landmark-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g stroke="#000">
            <path className="la-landmark__beam-a" d="M6 18v-7" />
            <path className="la-landmark__beam-b" d="M10 18v-7" />
            <path className="la-landmark__beam-c" d="M14 18v-7" />
            <path className="la-landmark__beam-d" d="M18 18v-7" />
          </g>
        </mask>
        <mask id={`la-landmark-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g clipPath={`url(#la-landmark-house-${uid})`}>
            <path className="la-landmark__fx-night" fill="#000" stroke="none" d="M2 1h20v21H2z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-landmark-lit-${uid})`}>
        <g clipPath={`url(#la-landmark-house-${uid})`}>
          <path className="la-landmark__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g mask={`url(#la-landmark-dark-${uid})`}>
        <path d="M10 18v-7" />
        <path d="M14 18v-7" />
        <path d="M18 18v-7" />
        <path d="M6 18v-7" />
      </g>
      <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
      <path d="M3 22h18" />
    </svg>
  )
}

export default LandmarkIcon
