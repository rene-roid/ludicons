import { type SVGProps, useId } from 'react'

export interface CapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody is under it: the cap is pushed up and a face pops out from below the peak, has a look at you, smiles and
// winks; then the cap is pulled back down over it.
const css = `
.la-cap .la-cap__fx-head, .la-cap .la-cap__fx-wink { opacity: 0; }
.la-cap .la-cap__cap { transform-box: view-box; transform-origin: 4px 17px; }
.la-cap:hover .la-cap__cap, .la-cap.la-on .la-cap__cap { animation: la-cap-cap 1.25s both; }
.la-cap:hover .la-cap__fx-head, .la-cap.la-on .la-cap__fx-head { animation: la-cap-head 1.25s both; }
.la-cap:hover .la-cap__eye, .la-cap.la-on .la-cap__eye { animation: la-cap-eye 1.25s both; }
.la-cap:hover .la-cap__fx-wink, .la-cap.la-on .la-cap__fx-wink { animation: la-cap-wink 1.25s both; }
.la-cap:hover .la-cap__look, .la-cap.la-on .la-cap__look { animation: la-cap-look 1.25s both; }
.la-cap:hover .la-cap__smile, .la-cap.la-on .la-cap__smile { animation: la-cap-smile 1.25s both; }
@keyframes la-cap-cap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  7.2% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2%, 76.8% { transform: translateY(-2px) rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.6% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-cap-head {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  6.4% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.8% { opacity: 1; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  85.12% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cap-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  65.6%, 100% { opacity: 1; }
}
@keyframes la-cap-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  65.6%, 100% { opacity: 0; }
}
@keyframes la-cap-look {
  0%, 27.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.4%, 38.4% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.6%, 100% { transform: none; }
}
@keyframes la-cap-smile {
  0%, 43.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.55; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.8%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cap .la-cap__cap, .la-cap .la-cap__fx-head, .la-cap .la-cap__eye, .la-cap .la-cap__fx-wink, .la-cap .la-cap__look, .la-cap .la-cap__smile { animation: none !important; } }
`

export function CapIcon({ size = 24, animate, className, ...props }: CapIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-cap-under-${uid}`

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
      className={`la-cap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={underId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-cap__cap" fill="#000" stroke="#000" d="M5 16c3.298 0 6-3 10-3a8 8 0 0 1 6.81 3.799 1.33 1.33 0 0 1 .19.701.5.5 0 0 1-.5.5c-.732.001-2.04-1.004-3.5-1-3.005.008-5.197 2.982-8 3-2.761 0-5-1.79-5-4-1.5 0-2.543-.664-2.713-1.3A8.5 8.5 0 1 1 19 12.5a8.6 8.6 0 0 1-.131 1.496" />
        </mask>
      </defs>
      <g mask={`url(#${underId})`}>
        <g className="la-cap__fx-head">
          <path className="la-cap__fx-head-in" d="M6.6 14.6v2.2c0 3.5 2.6 6 6 6s6-2.5 6-6v-3" />
          <g className="la-cap__look">
            <path className="la-cap__fx-head-in" strokeWidth="1.7" d="M10.4 16.9v.5" />
            <path className="la-cap__fx-head-in la-cap__eye" strokeWidth="1.7" d="M14.9 16.4v.5" />
          </g>
          <path className="la-cap__fx-wink" strokeWidth="1.4" d="M13.7 16.9q1.2-1.3 2.4-.1" />
          <path className="la-cap__fx-head-in la-cap__smile" pathLength={1} strokeWidth="1.4" d="M10.9 19.4q2 1.5 3.7-.4" />
        </g>
      </g>
      <g className="la-cap__cap">
        <path d="M11.04 4.017a12 12 0 0 0-2.631 11.101" />
        <path d="M5 16c3.298 0 6-3 10-3a8 8 0 0 1 6.81 3.799 1.33 1.33 0 0 1 .19.701.5.5 0 0 1-.5.5c-.732.001-2.04-1.004-3.5-1-3.005.008-5.197 2.982-8 3-2.761 0-5-1.79-5-4-1.5 0-2.543-.664-2.713-1.3A8.5 8.5 0 1 1 19 12.5a8.6 8.6 0 0 1-.131 1.496" />
      </g>
    </svg>
  )
}

export default CapIcon
