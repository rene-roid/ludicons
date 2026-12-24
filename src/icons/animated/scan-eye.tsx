import { type SVGProps, useId } from 'react'

export interface ScanEyeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Access granted: the brackets spread, the eye looks left and looks right, then holds still while the laser runs
// down it and leaves it solid black; the brackets snap in and a white tick is flicked across it: it really is you.
// One blink, and it is an eye again.
const css = `
.la-scan-eye .la-scan-eye__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-eye .la-scan-eye__fx-cut, .la-scan-eye .la-scan-eye__fx-ink, .la-scan-eye .la-scan-eye__fx-half, .la-scan-eye .la-scan-eye__fx-shut, .la-scan-eye .la-scan-eye__fx-laser { opacity: 0; }
.la-scan-eye:hover .la-scan-eye__frame, .la-scan-eye.la-on .la-scan-eye__frame { animation: la-scan-eye-frame 1.42s both; }
.la-scan-eye:hover .la-scan-eye__pupil, .la-scan-eye.la-on .la-scan-eye__pupil { animation: la-scan-eye-pupil 1.42s both; }
.la-scan-eye:hover .la-scan-eye__fx-laser, .la-scan-eye.la-on .la-scan-eye__fx-laser { animation: la-scan-eye-show-laser 1.42s both; }
.la-scan-eye:hover .la-scan-eye__done, .la-scan-eye.la-on .la-scan-eye__done { animation: la-scan-eye-done 1.42s both; }
.la-scan-eye:hover .la-scan-eye__fx-ink, .la-scan-eye.la-on .la-scan-eye__fx-ink { animation: la-scan-eye-show-ink 1.42s both; }
.la-scan-eye:hover .la-scan-eye__tick, .la-scan-eye.la-on .la-scan-eye__tick { animation: la-scan-eye-tick 1.42s both; }
.la-scan-eye:hover .la-scan-eye__fx-cut, .la-scan-eye.la-on .la-scan-eye__fx-cut { animation: la-scan-eye-show-cut 1.42s both; }
.la-scan-eye:hover .la-scan-eye__eye, .la-scan-eye.la-on .la-scan-eye__eye { animation: la-scan-eye-eye 1.42s both; }
.la-scan-eye:hover .la-scan-eye__iris, .la-scan-eye.la-on .la-scan-eye__iris { animation: la-scan-eye-iris 1.42s both; }
.la-scan-eye:hover .la-scan-eye__fx-shut, .la-scan-eye.la-on .la-scan-eye__fx-shut { animation: la-scan-eye-show-shut 1.42s both; }
.la-scan-eye:hover .la-scan-eye__fx-half, .la-scan-eye.la-on .la-scan-eye__fx-half { animation: la-scan-eye-show-half 1.42s both; }
@keyframes la-scan-eye-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.563% { transform: scale(1.1); animation-timing-function: linear; }
  52.113% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.338% { transform: scale(0.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.31%, 100% { transform: none; }
}
@keyframes la-scan-eye-pupil {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.155% { transform: translateX(-3.2px); animation-timing-function: linear; }
  16.197% { transform: translateX(-3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.239% { transform: translateX(3.2px); animation-timing-function: linear; }
  29.577% { transform: translateX(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.507%, 100% { transform: none; }
}
@keyframes la-scan-eye-show-laser {
  0% { opacity: 0; transform: translateY(-6.4px); animation-timing-function: steps(1, end); }
  33.803% { opacity: 1; transform: translateY(-6.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.521% { opacity: 1; transform: translateY(6.4px); animation-timing-function: steps(1, end); }
  53.592%, 100% { opacity: 0; transform: translateY(6.4px); }
}
@keyframes la-scan-eye-done {
  0% { transform: translateY(-6.4px); animation-timing-function: linear; }
  33.803% { transform: translateY(-6.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.521% { transform: translateY(6.4px); animation-timing-function: linear; }
  80.986% { transform: translateY(6.4px); animation-timing-function: steps(1, end); }
  83.803%, 100% { transform: none; }
}
@keyframes la-scan-eye-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.803% { opacity: 1; animation-timing-function: steps(1, end); }
  79.577%, 100% { opacity: 0; }
}
@keyframes la-scan-eye-tick {
  0% { stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  58.451% { stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  65.493%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-scan-eye-show-cut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58.451% { opacity: 1; animation-timing-function: steps(1, end); }
  79.577%, 100% { opacity: 0; }
}
@keyframes la-scan-eye-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  79.577% { opacity: 0; animation-timing-function: steps(1, end); }
  88.732%, 100% { opacity: 1; }
}
@keyframes la-scan-eye-iris {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  45.775% { opacity: 0; animation-timing-function: steps(1, end); }
  79.577%, 100% { opacity: 1; }
}
@keyframes la-scan-eye-show-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  79.577% { opacity: 1; animation-timing-function: steps(1, end); }
  85.211%, 100% { opacity: 0; }
}
@keyframes la-scan-eye-show-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  85.211% { opacity: 1; animation-timing-function: steps(1, end); }
  88.732%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-eye .la-scan-eye__frame, .la-scan-eye .la-scan-eye__pupil, .la-scan-eye .la-scan-eye__fx-laser, .la-scan-eye .la-scan-eye__done, .la-scan-eye .la-scan-eye__fx-ink, .la-scan-eye .la-scan-eye__tick, .la-scan-eye .la-scan-eye__fx-cut, .la-scan-eye .la-scan-eye__eye, .la-scan-eye .la-scan-eye__iris, .la-scan-eye .la-scan-eye__fx-shut, .la-scan-eye .la-scan-eye__fx-half { animation: none !important; } }
`

export function ScanEyeIcon({ size = 24, animate, className, ...props }: ScanEyeIconProps) {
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
      className={`la-scan-eye${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-scan-eye-done-${uid}`}>
          <path className="la-scan-eye__done" d="M0-12h24v24H0z" />
        </clipPath>
        <mask id={`la-scan-eye-ok-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-eye__fx-cut la-scan-eye__tick" pathLength={1} stroke="#000" strokeWidth="1.9" d="m9 12 2.2 2.2 4-4.2" />
        </mask>
      </defs>
      <g className="la-scan-eye__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g className="la-scan-eye__eye">
        <g className="la-scan-eye__iris">
          <circle className="la-scan-eye__pupil" cx="12" cy="12" r="1" />
        </g>
        <path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />
      </g>
      <g mask={`url(#la-scan-eye-ok-${uid})`}>
        <g clipPath={`url(#la-scan-eye-done-${uid})`}>
          <path className="la-scan-eye__fx-ink" fill="currentColor" d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0z" />
        </g>
      </g>
      <path className="la-scan-eye__fx-half" d="M5.056 12a10.5 10.5 0 0 1 13.888 0a7.5 7.5 0 0 1-13.888 0" />
      <path className="la-scan-eye__fx-shut" d="M5.056 12.8q6.944 2.6 13.888 0" />
      <path className="la-scan-eye__fx-laser" strokeWidth={1.4} d="M4.8 12h14.4" />
    </svg>
  )
}

export default ScanEyeIcon
