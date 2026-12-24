import { type SVGProps, useId } from 'react'

export interface TrafficConeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Football training: the cone turns bright and solid with white bands and a ball rolls in, is dribbled all the way
// round the cone, in front, round behind it and in front again, and is played on.
const css = `
.la-traffic-cone { overflow: visible; }
.la-traffic-cone .la-traffic-cone__fx-ball { opacity: 0; }
.la-traffic-cone .la-traffic-cone__fx-behind { opacity: 0; }
.la-traffic-cone .la-traffic-cone__fx-ball-pos, .la-traffic-cone .la-traffic-cone__fx-ball-roll { transform-origin: 0 0; }
.la-traffic-cone .la-traffic-cone__fx-ink { opacity: 0; }
.la-traffic-cone:hover .la-traffic-cone__fx-ball-pos, .la-traffic-cone.la-on .la-traffic-cone__fx-ball-pos { animation: la-traffic-cone-dribble 1.15s both; }
.la-traffic-cone:hover .la-traffic-cone__fx-ball, .la-traffic-cone.la-on .la-traffic-cone__fx-ball { animation: la-traffic-cone-ball-show 1.15s both; }
.la-traffic-cone:hover .la-traffic-cone__fx-behind, .la-traffic-cone.la-on .la-traffic-cone__fx-behind { animation: la-traffic-cone-behind-show 1.15s both; }
.la-traffic-cone:hover .la-traffic-cone__near, .la-traffic-cone.la-on .la-traffic-cone__near { animation: la-traffic-cone-near-hide 1.15s both; }
.la-traffic-cone:hover .la-traffic-cone__paint, .la-traffic-cone.la-on .la-traffic-cone__paint { animation: la-traffic-cone-paint 1.15s both; }
.la-traffic-cone:hover .la-traffic-cone__fx-ink, .la-traffic-cone.la-on .la-traffic-cone__fx-ink { animation: la-traffic-cone-ink-show 1.15s both; }
.la-traffic-cone:hover .la-traffic-cone__fx-ball-roll, .la-traffic-cone.la-on .la-traffic-cone__fx-ball-roll { animation: la-traffic-cone-roll 1.15s both; }
@keyframes la-traffic-cone-dribble {
  0% { transform: translate(-6px, 19.8px) scale(1.05); animation-timing-function: linear; }
  2.61% { transform: translate(-6px, 19.8px) scale(1.05); animation-timing-function: linear; }
  23.21% { transform: translate(12px, 19.8px) scale(1.05); animation-timing-function: linear; }
  25.76% { transform: translate(14.22px, 19.68px) scale(1.05); animation-timing-function: linear; }
  28.3% { transform: translate(16.42px, 19.3px) scale(1.03); animation-timing-function: linear; }
  30.85% { transform: translate(18.53px, 18.59px) scale(1.01); animation-timing-function: linear; }
  33.4% { transform: translate(20.41px, 17.42px) scale(0.98); animation-timing-function: linear; }
  35.95% { transform: translate(21.4px, 15.5px) scale(0.92); animation-timing-function: linear; }
  38.5% { transform: translate(20.41px, 13.58px) scale(0.85); animation-timing-function: linear; }
  41.05% { transform: translate(18.53px, 12.41px) scale(0.82); animation-timing-function: linear; }
  43.6% { transform: translate(16.42px, 11.7px) scale(0.8); animation-timing-function: linear; }
  46.15% { transform: translate(14.22px, 11.32px) scale(0.78); animation-timing-function: linear; }
  48.7% { transform: translate(12px, 11.2px) scale(0.78); animation-timing-function: linear; }
  51.24% { transform: translate(9.78px, 11.32px) scale(0.78); animation-timing-function: linear; }
  53.79% { transform: translate(7.58px, 11.7px) scale(0.8); animation-timing-function: linear; }
  56.34% { transform: translate(5.47px, 12.41px) scale(0.82); animation-timing-function: linear; }
  58.89% { transform: translate(3.59px, 13.58px) scale(0.85); animation-timing-function: linear; }
  61.44% { transform: translate(2.6px, 15.5px) scale(0.92); animation-timing-function: linear; }
  63.99% { transform: translate(3.59px, 17.42px) scale(0.98); animation-timing-function: linear; }
  66.54% { transform: translate(5.47px, 18.59px) scale(1.01); animation-timing-function: linear; }
  69.09% { transform: translate(7.58px, 19.3px) scale(1.03); animation-timing-function: linear; }
  71.64% { transform: translate(9.78px, 19.68px) scale(1.05); animation-timing-function: linear; }
  74.19% { transform: translate(12px, 19.8px) scale(1.05); animation-timing-function: linear; }
  94.78%, 100% { transform: translate(30px, 19.8px) scale(1.05); }
}
@keyframes la-traffic-cone-ball-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; animation-timing-function: steps(1, end); }
  94.78%, 100% { opacity: 0; }
}
@keyframes la-traffic-cone-behind-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  37.8% { opacity: 1; animation-timing-function: steps(1, end); }
  59.59%, 100% { opacity: 0; }
}
@keyframes la-traffic-cone-near-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  37.8% { opacity: 0; animation-timing-function: steps(1, end); }
  59.59%, 100% { opacity: 1; }
}
@keyframes la-traffic-cone-paint {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translate(0px, -19px); animation-timing-function: linear; }
  78.26% { transform: translate(0px, -19px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-traffic-cone-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  96.35%, 100% { opacity: 0; }
}
@keyframes la-traffic-cone-roll {
  0% { transform: none; animation-timing-function: linear; }
  2.61% { transform: none; animation-timing-function: linear; }
  94.78%, 100% { transform: rotate(1080deg); }
}
@media (prefers-reduced-motion: reduce) { .la-traffic-cone .la-traffic-cone__fx-ball-pos, .la-traffic-cone .la-traffic-cone__fx-ball, .la-traffic-cone .la-traffic-cone__fx-behind, .la-traffic-cone .la-traffic-cone__near, .la-traffic-cone .la-traffic-cone__paint, .la-traffic-cone .la-traffic-cone__fx-ink, .la-traffic-cone .la-traffic-cone__fx-ball-roll { animation: none !important; } }
`

export function TrafficConeIcon({ size = 24, animate, className, ...props }: TrafficConeIconProps) {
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
      className={`la-traffic-cone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-traffic-cone-paint-${uid}`}>
          <path className="la-traffic-cone__paint" d="M4 19.5h16v19H4z" />
        </clipPath>
        <clipPath id={`la-traffic-cone-bare-${uid}`}>
          <path className="la-traffic-cone__paint" d="M4 .5h16v19H4z" />
        </clipPath>
        <mask id={`la-traffic-cone-bands-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1.8} strokeLinecap="butt" d="M17 10.2a5 2.5 0 0 1-10 0M8 5.6a5 2.5 0 0 0 8 0" />
        </mask>
        <mask id={`la-traffic-cone-base-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-traffic-cone__fx-ball">
            <circle className="la-traffic-cone__fx-ball-pos" fill="#000" stroke="none" r="4.4" />
          </g>
        </mask>
        <mask id={`la-traffic-cone-cone-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-traffic-cone__fx-ball">
            <g className="la-traffic-cone__near">
              <circle className="la-traffic-cone__fx-ball-pos" fill="#000" stroke="none" r="4.4" />
            </g>
          </g>
        </mask>
        <mask id={`la-traffic-cone-hid-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-traffic-cone__fx-behind" fill="#000" stroke="#000" strokeWidth={4.6} d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z" />
        </mask>
        <mask id={`la-traffic-cone-spot-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path fill="#000" stroke="none" d="M-1.6-.9-.2-2 1.2-.9.7.8h-1.8z" />
        </mask>
      </defs>
      <path mask={`url(#la-traffic-cone-base-${uid})`} d="m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04" />
      <g mask={`url(#la-traffic-cone-cone-${uid})`}>
        <path d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z" />
        <g clipPath={`url(#la-traffic-cone-bare-${uid})`}>
          <path d="M16.05 10.966a5 2.5 0 0 1-8.1 0" />
          <path d="M9.194 6.57a5 2.5 0 0 0 5.61 0" />
        </g>
        <g clipPath={`url(#la-traffic-cone-paint-${uid})`}>
          <path className="la-traffic-cone__fx-ink" mask={`url(#la-traffic-cone-bands-${uid})`} fill="currentColor" stroke="none" d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z" />
        </g>
      </g>
      <g className="la-traffic-cone__fx-ball" mask={`url(#la-traffic-cone-hid-${uid})`}>
        <g className="la-traffic-cone__fx-ball-pos">
          <g className="la-traffic-cone__fx-ball-roll">
            <circle className="la-traffic-cone__fx-ball-skin" mask={`url(#la-traffic-cone-spot-${uid})`} fill="currentColor" stroke="none" r="3.1" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TrafficConeIcon
