import { useId, type SVGProps } from 'react'

export interface RadarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Contact: the arm sweeps right round and lights up the dark scope behind it, and there is a plane on it, flying up the screen,
// with an echo blinking on the other side; the arm sweeps round once more and wipes the scope clean.
const css = `
.la-radar .la-radar__arm { transform-box: view-box; transform-origin: 12px 12px; }
.la-radar .la-radar__fx-scope, .la-radar .la-radar__fx-scan { opacity: 0; }
.la-radar:hover .la-radar__arm, .la-radar.la-on .la-radar__arm { animation: la-radar-sweep 1.2s both; }
.la-radar:hover .la-radar__fx-scan, .la-radar.la-on .la-radar__fx-scan { animation: la-radar-scope 1.2s steps(1, end) both, la-radar-scan 1.2s both; }
.la-radar:hover .la-radar__fx-scope, .la-radar.la-on .la-radar__fx-scope { animation: la-radar-scope 1.2s steps(1, end) both; }
.la-radar:hover .la-radar__plane, .la-radar.la-on .la-radar__plane { animation: la-radar-plane 1.2s both; }
.la-radar:hover .la-radar__rings, .la-radar.la-on .la-radar__rings { animation: la-radar-rings 1.2s steps(1, end) both; }
.la-radar:hover .la-radar__echo, .la-radar.la-on .la-radar__echo { animation: la-radar-echo 1.2s steps(1, end) both; }
@keyframes la-radar-sweep {
  0%, 2.5% { transform: none; animation-timing-function: cubic-bezier(.45, .1, .55, .9); }
  41.67%, 65.83% { transform: rotate(360deg); animation-timing-function: cubic-bezier(.45, .1, .55, .9); }
  98.33% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  98.42%, 100% { transform: none; }
}
@keyframes la-radar-scan {
  0%, 2.5% { stroke-dasharray: 0 720; stroke-dashoffset: 60; animation-timing-function: linear; }
  8.1% { stroke-dasharray: 0.0 720; stroke-dashoffset: -20; animation-timing-function: linear; }
  13.69% { stroke-dasharray: 27.6 720; stroke-dashoffset: -20; animation-timing-function: linear; }
  19.29% { stroke-dasharray: 98.5 720; stroke-dashoffset: -20; animation-timing-function: linear; }
  24.88% { stroke-dasharray: 181.5 720; stroke-dashoffset: -20; animation-timing-function: linear; }
  30.48% { stroke-dasharray: 252.4 720; stroke-dashoffset: -20; animation-timing-function: linear; }
  36.07% { stroke-dasharray: 298.2 720; stroke-dashoffset: -20; animation-timing-function: linear; }
  41.67%, 65.83% { stroke-dasharray: 320.0 720; stroke-dashoffset: -20; animation-timing-function: linear; }
  70.48% { stroke-dasharray: 298.2 720; stroke-dashoffset: -41.8; animation-timing-function: linear; }
  75.12% { stroke-dasharray: 252.4 720; stroke-dashoffset: -87.6; animation-timing-function: linear; }
  79.76% { stroke-dasharray: 181.5 720; stroke-dashoffset: -158.5; animation-timing-function: linear; }
  84.4% { stroke-dasharray: 98.5 720; stroke-dashoffset: -241.5; animation-timing-function: linear; }
  89.05% { stroke-dasharray: 27.6 720; stroke-dashoffset: -312.4; animation-timing-function: linear; }
  93.69% { stroke-dasharray: 0.0 720; stroke-dashoffset: -340.0; animation-timing-function: linear; }
  98.33%, 100% { stroke-dasharray: 0.0 720; stroke-dashoffset: -340.0; animation-timing-function: linear; }
}
@keyframes la-radar-scope {
  0% { opacity: 0; }
  5.83% { opacity: 1; }
  98.33%, 100% { opacity: 0; }
}
@keyframes la-radar-plane {
  0%, 16.67% { transform: translateY(2.5px); animation-timing-function: linear; }
  91.67% { transform: translateY(-2.500px); animation-timing-function: steps(1, end); }
  99.17%, 100% { transform: none; }
}
@keyframes la-radar-rings {
  0% { opacity: 1; }
  39.17% { opacity: 0; }
  69.17%, 100% { opacity: 1; }
}
@keyframes la-radar-echo {
  0% { opacity: 1; }
  39.17% { opacity: 0; }
  47.5% { opacity: 1; }
  55.83% { opacity: 0; }
  64.17% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-radar .la-radar__arm, .la-radar .la-radar__fx-scan, .la-radar .la-radar__fx-scope, .la-radar .la-radar__plane, .la-radar .la-radar__rings, .la-radar .la-radar__echo { animation: none !important; } }
`

export function RadarIcon({ size = 24, animate, className, ...props }: RadarIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const litId = `la-radar-lit-${uid}`
  const darkId = `la-radar-dark-${uid}`
  const contactsId = `la-radar-contacts-${uid}`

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
      className={`la-radar${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={litId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-radar__fx-scan" pathLength={360} cx="12" cy="12" r="6" transform="rotate(-45 12 12)" stroke="black" strokeWidth={12} strokeLinecap="butt" />
        </mask>
        <mask id={darkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-radar__fx-scan" pathLength={360} cx="12" cy="12" r="6" transform="rotate(-45 12 12)" stroke="white" strokeWidth={12} strokeLinecap="butt" />
        </mask>
        <mask id={contactsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="11" fill="white" stroke="none" />
          <circle cx="12" cy="12" r="1" fill="black" stroke="none" />
          <path className="la-radar__plane" fill="black" stroke="black" strokeWidth={.5} d="M6.3 10.5q.6-1.2 1.2 0v2.3l2.7 1.9v1.3l-2.7-.8v1.9l1.1.9v.9l-1.7-.4-1.7.4v-.9l1.1-.9v-1.9l-2.7.8v-1.3l2.7-1.9z" />
          <circle className="la-radar__echo" cx="16.7" cy="15.7" r="1.7" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-radar__rings" mask={`url(#${litId})`}>
        <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" />
        <path d="M4 6h.01" />
        <path d="M2.29 9.62a10 10 0 1 0 19.02-1.27" />
        <path d="M16.24 7.76a6 6 0 1 0-8.01 8.91" />
        <path d="M12 18h.01" />
        <path d="M17.99 11.66a6 6 0 0 1-2.22 5.01" />
      </g>
      <g mask={`url(#${darkId})`}>
        <g mask={`url(#${contactsId})`}>
          <circle className="la-radar__fx-scope" cx="12" cy="12" r="11" fill="currentColor" stroke="none" />
        </g>
      </g>
      <circle cx="12" cy="12" r="2" />
      <path className="la-radar__arm" d="m13.41 10.59 5.66-5.66" />
    </svg>
  )
}

export default RadarIcon
