import { type SVGProps, useId } from 'react'

export interface TransgenderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Jump for joy: a face wakes up in the ring, the arrows are its arms and the cross its leg. It crouches with both
// arms pulled in and leaps, punching them at the sky, twice, beaming (as in mars); the stroke is a bangle that lags
// behind.
const css = `
.la-transgender .la-transgender__fx-face { opacity: 0; }
.la-transgender .la-transgender__fx-face-happy { opacity: 0; }
.la-transgender:hover .la-transgender__body, .la-transgender.la-on .la-transgender__body { animation: la-transgender-crouch 1.15s both; }
.la-transgender:hover .la-transgender__arm-r, .la-transgender.la-on .la-transgender__arm-r { animation: la-transgender-pump-right 1.15s both; }
.la-transgender:hover .la-transgender__arm-l, .la-transgender.la-on .la-transgender__arm-l { animation: la-transgender-pump-left 1.15s both; }
.la-transgender:hover .la-transgender__leg, .la-transgender.la-on .la-transgender__leg { animation: la-transgender-tuck 1.15s both; }
.la-transgender:hover .la-transgender__bangle, .la-transgender.la-on .la-transgender__bangle { animation: la-transgender-lag 1.15s both; }
.la-transgender:hover .la-transgender__fx-face, .la-transgender.la-on .la-transgender__fx-face { animation: la-transgender-face-show 1.15s both; }
.la-transgender:hover .la-transgender__fx-face-open, .la-transgender.la-on .la-transgender__fx-face-open { animation: la-transgender-look 1.15s both; }
.la-transgender:hover .la-transgender__fx-face-happy, .la-transgender.la-on .la-transgender__fx-face-happy { animation: la-transgender-beam 1.15s both; }
@keyframes la-transgender-crouch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0px, -0.6px); animation-timing-function: linear; }
  73.91% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-transgender-pump-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(-2.2px, 2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(-2.2px, 2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0.8px, -0.8px); animation-timing-function: linear; }
  73.91% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-transgender-pump-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(1.5px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(-0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(1.5px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(-0.8px, -0.8px); animation-timing-function: linear; }
  73.91% { transform: translate(-0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-transgender-tuck {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0px, -2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0px, -2.6px); animation-timing-function: linear; }
  73.91% { transform: translate(0px, -2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-transgender-lag {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(1.1px, 1.1px); animation-timing-function: linear; }
  17.39% { transform: translate(1.3px, 1.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.83% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(1.1px, 1.1px); animation-timing-function: linear; }
  41.74% { transform: translate(1.3px, 1.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.17% { transform: translate(-1px, -1px); animation-timing-function: linear; }
  73.91% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-transgender-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.09% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 0; }
}
@keyframes la-transgender-look {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.39% { opacity: 0; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; animation-timing-function: steps(1, end); }
  43.48% { opacity: 0; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 1; }
}
@keyframes la-transgender-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; animation-timing-function: steps(1, end); }
  34.78% { opacity: 0; animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-transgender .la-transgender__body, .la-transgender .la-transgender__arm-r, .la-transgender .la-transgender__arm-l, .la-transgender .la-transgender__leg, .la-transgender .la-transgender__bangle, .la-transgender .la-transgender__fx-face, .la-transgender .la-transgender__fx-face-open, .la-transgender .la-transgender__fx-face-happy { animation: none !important; } }
`

export function TransgenderIcon({ size = 24, animate, className, ...props }: TransgenderIconProps) {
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
      className={`la-transgender${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-transgender-cut-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-transgender__body" cx="12" cy="12" r="4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-transgender-cut-${uid})`}>
        <g className="la-transgender__arm-r">
          <path d="M18 2h4v4" />
          <path d="m22 2-7.17 7.17" />
        </g>
        <g className="la-transgender__arm-l">
          <path d="M2 5.355V2h3.357" />
          <path d="m2 2 7.17 7.17" />
        </g>
        <path className="la-transgender__bangle" d="M8 5 5 8" />
        <g className="la-transgender__leg">
          <path d="M12 16v6" />
          <path d="M14 20h-4" />
        </g>
      </g>
      <g className="la-transgender__body">
        <circle cx="12" cy="12" r="4" />
        <g className="la-transgender__fx-face">
          <path className="la-transgender__fx-face-open" strokeWidth={1.5} d="M10.6 11.3h.01M13.4 11.3h.01" />
          <path className="la-transgender__fx-face-happy" strokeWidth={1.1} d="M9.8 11.7q.8-1.3 1.6 0M12.6 11.7q.8-1.3 1.6 0" />
          <path className="la-transgender__fx-face-smile" strokeWidth={1.2} d="M10.6 13.2q1.4 1.5 2.8 0" />
        </g>
      </g>
    </svg>
  )
}

export default TransgenderIcon
