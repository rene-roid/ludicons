import { useId, type SVGProps } from 'react'

export interface TabletSmartphoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Watch it on the big screen: play is pressed on the phone, and the film is thrown across: it opens up over the whole
// tablet, the triangle growing as it flies, and plays there, the bar running along, while the phone goes dark.
const css = `
.la-tablet-smartphone .la-tablet-smartphone__fx-small, .la-tablet-smartphone .la-tablet-smartphone__fx-big { opacity: 0; }
.la-tablet-smartphone .la-tablet-smartphone__iris { transform: scale(0); transform-box: view-box; transform-origin: 7px 14.5px; }
.la-tablet-smartphone .la-tablet-smartphone__fx-bar { opacity: 0; }
.la-tablet-smartphone .la-tablet-smartphone__play { transform-box: view-box; transform-origin: 0px 0px; transform: scale(0); }
.la-tablet-smartphone:hover .la-tablet-smartphone__fx-small, .la-tablet-smartphone.la-on .la-tablet-smartphone__fx-small { animation: la-tablet-smartphone-fx-small 1.2s steps(1, end) both; }
.la-tablet-smartphone:hover .la-tablet-smartphone__fx-big, .la-tablet-smartphone.la-on .la-tablet-smartphone__fx-big { animation: la-tablet-smartphone-fx-big 1.2s steps(1, end) both; }
.la-tablet-smartphone:hover .la-tablet-smartphone__iris, .la-tablet-smartphone.la-on .la-tablet-smartphone__iris { animation: la-tablet-smartphone-iris 1.2s both; }
.la-tablet-smartphone:hover .la-tablet-smartphone__fx-big-in, .la-tablet-smartphone.la-on .la-tablet-smartphone__fx-big-in { animation: la-tablet-smartphone-fx-big-in 1.2s both; }
.la-tablet-smartphone:hover .la-tablet-smartphone__play, .la-tablet-smartphone.la-on .la-tablet-smartphone__play { animation: la-tablet-smartphone-play 1.2s both; }
.la-tablet-smartphone:hover .la-tablet-smartphone__phone, .la-tablet-smartphone.la-on .la-tablet-smartphone__phone { animation: la-tablet-smartphone-phone 1.2s both; }
.la-tablet-smartphone:hover .la-tablet-smartphone__fx-bar, .la-tablet-smartphone.la-on .la-tablet-smartphone__fx-bar { animation: la-tablet-smartphone-fx-bar 1.2s steps(1, end) both; }
.la-tablet-smartphone:hover .la-tablet-smartphone__fx-bar-in, .la-tablet-smartphone.la-on .la-tablet-smartphone__fx-bar-in { animation: la-tablet-smartphone-fx-bar-in 1.2s both; }
@keyframes la-tablet-smartphone-fx-small {
  0% { opacity: 0; }
  4.17% { opacity: 1; }
  31.67%, 100% { opacity: 0; }
}
@keyframes la-tablet-smartphone-fx-big {
  0% { opacity: 0; }
  23.33% { opacity: 1; }
  93.33%, 100% { opacity: 0; }
}
@keyframes la-tablet-smartphone-iris {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  23.33% { transform: scale(.15); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  43.33% { transform: none; animation-timing-function: steps(1, end); }
  93.42%, 100% { transform: scale(0); }
}
@keyframes la-tablet-smartphone-fx-big-in {
  0% { transform: none; animation-timing-function: steps(1, end); }
  80.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.92%, 100% { transform: translateY(23px); }
}
@keyframes la-tablet-smartphone-play {
  0% { transform: translate(7px, 14.5px) scale(.3); animation-timing-function: steps(1, end); }
  4.17% { transform: translate(7px, 14.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.67% { transform: translate(6.9px, 14.5px) scale(.85); animation-timing-function: steps(1, end); }
  15.83% { transform: translate(6.9px, 14.5px) scale(.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.58% { transform: translate(7px, 14.5px) scale(.65); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { transform: translate(6.9px, 14.5px) scale(.85); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  41.67% { transform: translate(16.8px, 9.8px) scale(1.05); animation-timing-function: steps(1, end); }
  75% { transform: translate(16.8px, 9.8px) scale(1.05); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.67% { transform: translate(16.8px, 9.8px) scale(.1); animation-timing-function: steps(1, end); }
  81.75%, 100% { transform: scale(0); }
}
@keyframes la-tablet-smartphone-phone {
  0% { transform: none; animation-timing-function: steps(1, end); }
  23.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: translate(-1px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-tablet-smartphone-fx-bar {
  0% { opacity: 0; }
  43.33% { opacity: 1; }
  78.33%, 100% { opacity: 0; }
}
@keyframes la-tablet-smartphone-fx-bar-in {
  0% { stroke-dashoffset: 6; animation-timing-function: steps(1, end); }
  45% { stroke-dashoffset: 6; animation-timing-function: linear; }
  73.33%, 100% { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tablet-smartphone .la-tablet-smartphone__fx-small, .la-tablet-smartphone .la-tablet-smartphone__fx-big, .la-tablet-smartphone .la-tablet-smartphone__iris, .la-tablet-smartphone .la-tablet-smartphone__fx-big-in, .la-tablet-smartphone .la-tablet-smartphone__play, .la-tablet-smartphone .la-tablet-smartphone__phone, .la-tablet-smartphone .la-tablet-smartphone__fx-bar, .la-tablet-smartphone .la-tablet-smartphone__fx-bar-in { animation: none !important; } }
`

export function TabletSmartphoneIcon({ size = 24, animate, className, ...props }: TabletSmartphoneIconProps) {
  const id = `la-tablet-smartphone-${useId().replace(/\W/g, '')}`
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
      className={`la-tablet-smartphone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-play`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-tablet-smartphone__play" fill="#000" stroke="#000" strokeWidth={1} d="M-1.7-2.4 2.3 0-1.7 2.4z" />
          <g className="la-tablet-smartphone__fx-bar" stroke="#000" strokeWidth={1.8}>
            <path className="la-tablet-smartphone__fx-bar-in" strokeDasharray="3.1 6" d="M15.6 17.4h3" />
          </g>
        </mask>
        <mask id={`${id}-tablet`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M7 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-6V6H5V4a2 2 0 0 1 2-2z" />
        </mask>
        <clipPath id={`${id}-iris`}>
          <circle className="la-tablet-smartphone__iris" cx="7" cy="14.5" r="21" />
        </clipPath>
      </defs>
      <path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-4.4" />
      <g className="la-tablet-smartphone__fx-big" fill="currentColor" stroke="none" mask={`url(#${id}-tablet)`}>
        <g mask={`url(#${id}-play)`} clipPath={`url(#${id}-iris)`}>
          <path className="la-tablet-smartphone__fx-big-in" d="M4 1h18v22H4z" />
        </g>
      </g>
      <g className="la-tablet-smartphone__phone">
        <path d="M7 18h.01" />
        <rect x="3" y="8" width="8" height="14" rx="2" />
      </g>
      <g className="la-tablet-smartphone__fx-small" fill="currentColor" stroke="none">
        <g mask={`url(#${id}-play)`}><rect className="la-tablet-smartphone__fx-small-art" x="3" y="8" width="8" height="14" rx="2" /></g>
      </g>
    </svg>
  )
}

export default TabletSmartphoneIcon
