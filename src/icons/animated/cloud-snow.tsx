import { type SVGProps, useId } from 'react'

export interface CloudSnowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It snows until there is a snowman: the flakes fall and pile up under the cloud into a body, a head lands on it,
// and the hat comes down on top; he stands there a moment, buttons, eyes and all, then melts away into the ground as
// fresh flakes come down.
const css = `
.la-cloud-snow .la-cloud-snow__body { transform-box: view-box; transform-origin: 12px 23px; }
.la-cloud-snow .la-cloud-snow__fx-head { opacity: 0; }
.la-cloud-snow .la-cloud-snow__fx-hat { opacity: 0; }
.la-cloud-snow .la-cloud-snow__fx-man { opacity: 0; }
.la-cloud-snow:hover .la-cloud-snow__flake-1, .la-cloud-snow.la-on .la-cloud-snow__flake-1 { animation: la-cloud-snow-flake-1 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__flake-2, .la-cloud-snow.la-on .la-cloud-snow__flake-2 { animation: la-cloud-snow-flake-2 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__flake-3, .la-cloud-snow.la-on .la-cloud-snow__flake-3 { animation: la-cloud-snow-flake-3 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__flake-4, .la-cloud-snow.la-on .la-cloud-snow__flake-4 { animation: la-cloud-snow-flake-4 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__flake-5, .la-cloud-snow.la-on .la-cloud-snow__flake-5 { animation: la-cloud-snow-flake-5 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__flake-6, .la-cloud-snow.la-on .la-cloud-snow__flake-6 { animation: la-cloud-snow-flake-6 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__body, .la-cloud-snow.la-on .la-cloud-snow__body { animation: la-cloud-snow-body 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__fx-man-ball, .la-cloud-snow.la-on .la-cloud-snow__fx-man-ball { animation: la-cloud-snow-head 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__fx-man-topper, .la-cloud-snow.la-on .la-cloud-snow__fx-man-topper { animation: la-cloud-snow-hat 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__fx-head, .la-cloud-snow.la-on .la-cloud-snow__fx-head { animation: la-cloud-snow-head-show 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__fx-hat, .la-cloud-snow.la-on .la-cloud-snow__fx-hat { animation: la-cloud-snow-hat-show 1.45s both; }
.la-cloud-snow:hover .la-cloud-snow__fx-man, .la-cloud-snow.la-on .la-cloud-snow__fx-man { animation: la-cloud-snow-melt 1.45s both, la-cloud-snow-man-show 1.45s both; }
@keyframes la-cloud-snow-flake-1 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  5.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  17.18% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  17.25% { opacity: 0; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  78.62% { opacity: 1; transform: translate(0px, -6.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  95.17%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-snow-flake-2 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  1.03% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  10.2% { opacity: 1; transform: translate(0px, 3px); animation-timing-function: steps(1, end); }
  10.27% { opacity: 0; transform: translate(0px, 3px); animation-timing-function: steps(1, end); }
  75.17% { opacity: 1; transform: translate(0px, -6.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  91.72%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-snow-flake-3 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  4.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  15.22% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: steps(1, end); }
  15.28% { opacity: 0; transform: translate(0px, 5px); animation-timing-function: steps(1, end); }
  82.07% { opacity: 1; transform: translate(0px, -6.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  98.62%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-snow-flake-4 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  0.34% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  7.24% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  7.31% { opacity: 0; transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  76.55% { opacity: 1; transform: translate(0px, -6.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  93.1%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-snow-flake-5 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  6.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  18.56% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  18.62% { opacity: 0; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  80.69% { opacity: 1; transform: translate(0px, -6.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  97.24%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-snow-flake-6 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  2.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  11.58% { opacity: 1; transform: translate(0px, 3px); animation-timing-function: steps(1, end); }
  11.65% { opacity: 0; transform: translate(0px, 3px); animation-timing-function: steps(1, end); }
  75.86% { opacity: 1; transform: translate(0px, -6.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  92.41%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-snow-body {
  0% { transform: scale(0.2); animation-timing-function: linear; }
  11.72% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.83%, 100% { transform: none; }
}
@keyframes la-cloud-snow-head {
  0% { transform: translate(0px, -14px); animation-timing-function: linear; }
  22.76% { transform: translate(0px, -14px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  32.41%, 100% { transform: none; }
}
@keyframes la-cloud-snow-hat {
  0% { transform: translate(0px, -7px); animation-timing-function: linear; }
  33.1% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  42.07%, 100% { transform: none; }
}
@keyframes la-cloud-snow-head-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.76% { opacity: 1; animation-timing-function: steps(1, end); }
  89.66%, 100% { opacity: 0; }
}
@keyframes la-cloud-snow-hat-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.1% { opacity: 1; animation-timing-function: steps(1, end); }
  89.66%, 100% { opacity: 0; }
}
@keyframes la-cloud-snow-melt {
  0% { transform: none; animation-timing-function: linear; }
  42.07% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.1% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.66% { transform: none; animation-timing-function: linear; }
  66.21% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  85.52% { transform: translate(0px, 17px); animation-timing-function: steps(1, end); }
  85.59%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-cloud-snow-man-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.38% { opacity: 1; animation-timing-function: steps(1, end); }
  85.52%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-snow .la-cloud-snow__flake-1, .la-cloud-snow .la-cloud-snow__flake-2, .la-cloud-snow .la-cloud-snow__flake-3, .la-cloud-snow .la-cloud-snow__flake-4, .la-cloud-snow .la-cloud-snow__flake-5, .la-cloud-snow .la-cloud-snow__flake-6, .la-cloud-snow .la-cloud-snow__body, .la-cloud-snow .la-cloud-snow__fx-man-ball, .la-cloud-snow .la-cloud-snow__fx-man-topper, .la-cloud-snow .la-cloud-snow__fx-head, .la-cloud-snow .la-cloud-snow__fx-hat, .la-cloud-snow .la-cloud-snow__fx-man { animation: none !important; } }
`

export function CloudSnowIcon({ size = 24, animate, className, ...props }: CloudSnowIconProps) {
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
      className={`la-cloud-snow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-cloud-snow-ground-${uid}`}>
          <path d="M9 16A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2V23H4v-8.1z" />
        </clipPath>
        <mask id={`la-cloud-snow-face-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1.3} d="M10.9 13h.01M13.1 13h.01M12 17.6h.01M12 20.2h.01" />
        </mask>
      </defs>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path className="la-cloud-snow__flake-1" d="M8 15h.01" />
      <path className="la-cloud-snow__flake-2" d="M8 19h.01" />
      <path className="la-cloud-snow__flake-3" d="M12 17h.01" />
      <path className="la-cloud-snow__flake-4" d="M12 21h.01" />
      <path className="la-cloud-snow__flake-5" d="M16 15h.01" />
      <path className="la-cloud-snow__flake-6" d="M16 19h.01" />
      <g clipPath={`url(#la-cloud-snow-ground-${uid})`}>
        <g className="la-cloud-snow__fx-man">
          <g mask={`url(#la-cloud-snow-face-${uid})`} fill="currentColor" stroke="none">
            <g className="la-cloud-snow__body">
              <circle className="la-cloud-snow__fx-man-belly" cx="12" cy="19.2" r="3.9" />
              <path className="la-cloud-snow__fx-man-arms" fill="none" stroke="currentColor" strokeWidth={1.3} d="M9 17.6 6.6 15.9M15 17.6l2.4-1.7" />
            </g>
            <g className="la-cloud-snow__fx-head">
              <circle className="la-cloud-snow__fx-man-ball" cx="12" cy="13.6" r="2.7" />
            </g>
            <g className="la-cloud-snow__fx-hat">
              <path className="la-cloud-snow__fx-man-topper" d="M9.6 10.5a.7.7 0 0 1 0-1.4h.5V7a.8.8 0 0 1 .8-.8h2.2a.8.8 0 0 1 .8.8v2.1h.5a.7.7 0 0 1 0 1.4z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CloudSnowIcon
