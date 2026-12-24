import { type SVGProps, useId } from 'react'

export interface ContainerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stacked on the quay: the container is set down small and full, a second one is lowered on top of it and lands with
// a thud, and a third on top of that; then the top two are lifted off again and the first one is back at full size.
const css = `
.la-container { overflow: visible; }
.la-container .la-container__box { transform-box: view-box; transform-origin: 12px 22.6px; }
.la-container .la-container__fx-one { opacity: 0; }
.la-container .la-container__fx-one, .la-container .la-container__fx-two, .la-container .la-container__fx-three { transform-box: view-box; transform-origin: 12px 22.6px; }
.la-container .la-container__fx-two { opacity: 0; }
.la-container .la-container__fx-three { opacity: 0; }
.la-container:hover .la-container__box, .la-container.la-on .la-container__box { animation: la-container-size 1.4s both; }
.la-container:hover .la-container__lines, .la-container.la-on .la-container__lines { animation: la-container-lines-hide 1.4s both; }
.la-container:hover .la-container__fx-one, .la-container.la-on .la-container__fx-one { animation: la-container-one-show 1.4s both, la-container-first 1.4s both; }
.la-container:hover .la-container__fx-two, .la-container.la-on .la-container__fx-two { animation: la-container-second 1.4s both, la-container-two-show 1.4s both; }
.la-container:hover .la-container__fx-three, .la-container.la-on .la-container__fx-three { animation: la-container-third 1.4s both, la-container-three-show 1.4s both; }
.la-container:hover .la-container__stack, .la-container.la-on .la-container__stack { animation: la-container-thud 1.4s both; }
@keyframes la-container-size {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.14% { transform: scale(0.56); animation-timing-function: linear; }
  80.71% { transform: scale(0.56); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.57%, 100% { transform: none; }
}
@keyframes la-container-lines-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.71% { opacity: 0; animation-timing-function: steps(1, end); }
  82.86%, 100% { opacity: 1; }
}
@keyframes la-container-one-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.71% { opacity: 1; animation-timing-function: steps(1, end); }
  82.86%, 100% { opacity: 0; }
}
@keyframes la-container-second {
  0% { transform: translate(0px, -19.3px) scale(0.56); animation-timing-function: linear; }
  14.29% { transform: translate(0px, -19.3px) scale(0.56); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  28.57% { transform: translate(0px, -5.3px) scale(0.56); animation-timing-function: linear; }
  72.86% { transform: translate(0px, -5.3px) scale(0.56); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.86%, 100% { transform: translate(0px, -20.3px) scale(0.56); }
}
@keyframes la-container-two-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.29% { opacity: 1; animation-timing-function: steps(1, end); }
  82.5%, 100% { opacity: 0; }
}
@keyframes la-container-third {
  0% { transform: translate(0px, -20.6px) scale(0.56); animation-timing-function: linear; }
  33.57% { transform: translate(0px, -20.6px) scale(0.56); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  46.43% { transform: translate(0px, -10.6px) scale(0.56); animation-timing-function: linear; }
  66.43% { transform: translate(0px, -10.6px) scale(0.56); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.71%, 100% { transform: translate(0px, -21.6px) scale(0.56); }
}
@keyframes la-container-three-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.57% { opacity: 1; animation-timing-function: steps(1, end); }
  75.36%, 100% { opacity: 0; }
}
@keyframes la-container-thud {
  0% { transform: none; animation-timing-function: steps(1, end); }
  28.57% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.71% { transform: none; animation-timing-function: steps(1, end); }
  46.43% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.29%, 100% { transform: none; }
}
@keyframes la-container-first {
  0% { transform: translate(0px, 0px) scale(0.56); animation-timing-function: steps(1, end); }
  99.93%, 100% { transform: translate(0px, 0px) scale(0.56); }
}
@media (prefers-reduced-motion: reduce) { .la-container .la-container__box, .la-container .la-container__lines, .la-container .la-container__fx-one, .la-container .la-container__fx-two, .la-container .la-container__fx-three, .la-container .la-container__stack { animation: none !important; } }
`

export function ContainerIcon({ size = 24, animate, className, ...props }: ContainerIconProps) {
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
      className={`la-container${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-container-ribs-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={1.9}>
            <path d="M10 21.9V14L2.1 9.1" />
            <path d="m10 14 11.9-6.9" />
            <path d="M14 19.8v-8.1" />
            <path d="M18 17.5V9.4" />
          </g>
        </mask>
        <mask id={`la-container-undertwo-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <path fill="#fff" stroke="none" d="M-12 -24h48v60h-48z" />
          <path className="la-container__fx-two" fill="#000" stroke="#000" strokeWidth={5} d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
        </mask>
        <mask id={`la-container-underthree-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <path fill="#fff" stroke="none" d="M-12 -24h48v60h-48z" />
          <path className="la-container__fx-three" fill="#000" stroke="#000" strokeWidth={5} d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
        </mask>
      </defs>
      <g className="la-container__stack">
        <g className="la-container__box">
          <g className="la-container__lines">
            <path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
            <path d="M10 21.9V14L2.1 9.1" />
            <path d="m10 14 11.9-6.9" />
            <path d="M14 19.8v-8.1" />
            <path d="M18 17.5V9.4" />
          </g>
        </g>
        <g mask={`url(#la-container-undertwo-${uid})`}>
          <g className="la-container__fx-one">
            <path className="la-container__fx-one-steel" mask={`url(#la-container-ribs-${uid})`} fill="currentColor" d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
          </g>
        </g>
        <g mask={`url(#la-container-underthree-${uid})`}>
          <g className="la-container__fx-two">
            <path className="la-container__fx-two-steel" mask={`url(#la-container-ribs-${uid})`} fill="currentColor" d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
          </g>
        </g>
        <g className="la-container__fx-three">
          <path className="la-container__fx-three-steel" mask={`url(#la-container-ribs-${uid})`} fill="currentColor" d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
        </g>
      </g>
    </svg>
  )
}

export default ContainerIcon
