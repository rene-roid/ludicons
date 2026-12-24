import type { SVGProps } from 'react'

export interface PhoneLogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The log fills up: three calls come in one after another, the handset shaking and going solid with each, and each
// one puts a fresh line at the top of the list and pushes the others down, until the page is full.
const css = `
.la-phone-log .la-phone-log__handset { transform-box: view-box; transform-origin: 10px 14px; }
.la-phone-log .la-phone-log__fx-live { opacity: 0; }
.la-phone-log .la-phone-log__fx-row-one { opacity: 0; }
.la-phone-log .la-phone-log__fx-row-two { opacity: 0; }
.la-phone-log .la-phone-log__fx-row-three { opacity: 0; }
.la-phone-log:hover .la-phone-log__handset, .la-phone-log.la-on .la-phone-log__handset { animation: la-phone-log-ring 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-live, .la-phone-log.la-on .la-phone-log__fx-live { animation: la-phone-log-live-show 1.4s both; }
.la-phone-log:hover .la-phone-log__list, .la-phone-log.la-on .la-phone-log__list { animation: la-phone-log-list-hide 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-row-one-in, .la-phone-log.la-on .la-phone-log__fx-row-one-in { animation: la-phone-log-one-down 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-row-one, .la-phone-log.la-on .la-phone-log__fx-row-one { animation: la-phone-log-row-one-show 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-row-two-in, .la-phone-log.la-on .la-phone-log__fx-row-two-in { animation: la-phone-log-two-down 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-row-two, .la-phone-log.la-on .la-phone-log__fx-row-two { animation: la-phone-log-row-two-show 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-row-three, .la-phone-log.la-on .la-phone-log__fx-row-three { animation: la-phone-log-row-three-show 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-row-one-line, .la-phone-log.la-on .la-phone-log__fx-row-one-line { animation: la-phone-log-write-one 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-row-two-line, .la-phone-log.la-on .la-phone-log__fx-row-two-line { animation: la-phone-log-write-two 1.4s both; }
.la-phone-log:hover .la-phone-log__fx-row-three-line, .la-phone-log.la-on .la-phone-log__fx-row-three-line { animation: la-phone-log-write-three 1.4s both; }
@keyframes la-phone-log-ring {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.29% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.43% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.64% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.86% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.36% { transform: none; animation-timing-function: steps(1, end); }
  27.86% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.21% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.43% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.93% { transform: none; animation-timing-function: steps(1, end); }
  51.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.57% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.79% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.5%, 100% { transform: none; }
}
@keyframes la-phone-log-live-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.71% { opacity: 1; animation-timing-function: steps(1, end); }
  24.29% { opacity: 0; animation-timing-function: steps(1, end); }
  34.29% { opacity: 1; animation-timing-function: steps(1, end); }
  47.86% { opacity: 0; animation-timing-function: steps(1, end); }
  57.86% { opacity: 1; animation-timing-function: steps(1, end); }
  71.43%, 100% { opacity: 0; }
}
@keyframes la-phone-log-list-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.57% { opacity: 0; animation-timing-function: steps(1, end); }
  92.14%, 100% { opacity: 1; }
}
@keyframes la-phone-log-one-down {
  0% { transform: none; animation-timing-function: steps(1, end); }
  31.43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.57% { transform: translate(0px, 4px); animation-timing-function: steps(1, end); }
  55% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.14%, 100% { transform: translate(0px, 8px); }
}
@keyframes la-phone-log-row-one-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.71% { opacity: 1; animation-timing-function: steps(1, end); }
  88.57%, 100% { opacity: 0; }
}
@keyframes la-phone-log-two-down {
  0% { transform: none; animation-timing-function: steps(1, end); }
  55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.14%, 100% { transform: translate(0px, 4px); }
}
@keyframes la-phone-log-row-two-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34.29% { opacity: 1; animation-timing-function: steps(1, end); }
  92.14%, 100% { opacity: 0; }
}
@keyframes la-phone-log-row-three-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  57.86% { opacity: 1; animation-timing-function: steps(1, end); }
  92.14%, 100% { opacity: 0; }
}
@keyframes la-phone-log-write-one {
  0% { stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  10.71% { stroke-dasharray: .1 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.86% { stroke-dasharray: 1.05 3; animation-timing-function: linear; }
  81.43% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.57%, 100% { stroke-dasharray: .1 3; }
}
@keyframes la-phone-log-write-two {
  0% { stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  34.29% { stroke-dasharray: .1 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.43%, 100% { stroke-dasharray: 1.05 3; }
}
@keyframes la-phone-log-write-three {
  0% { stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  57.86% { stroke-dasharray: .1 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 100% { stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-log .la-phone-log__handset, .la-phone-log .la-phone-log__fx-live, .la-phone-log .la-phone-log__list, .la-phone-log .la-phone-log__fx-row-one-in, .la-phone-log .la-phone-log__fx-row-one, .la-phone-log .la-phone-log__fx-row-two-in, .la-phone-log .la-phone-log__fx-row-two, .la-phone-log .la-phone-log__fx-row-three, .la-phone-log .la-phone-log__fx-row-one-line, .la-phone-log .la-phone-log__fx-row-two-line, .la-phone-log .la-phone-log__fx-row-three-line { animation: none !important; } }
`

export function PhoneLogIcon({ size = 24, animate, className, ...props }: PhoneLogIconProps) {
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
      className={`la-phone-log${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-phone-log__handset">
        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        <path className="la-phone-log__fx-live" fill="currentColor" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      </g>
      <g className="la-phone-log__list">
        <path d="M14.396 4.171h7.171" />
        <path d="M17.343 8.17h4.224" />
      </g>
      <g className="la-phone-log__fx-row-one">
        <g className="la-phone-log__fx-row-one-in">
          <path className="la-phone-log__fx-row-one-line" pathLength={1} d="M22 3h-8.6" />
        </g>
      </g>
      <g className="la-phone-log__fx-row-two">
        <g className="la-phone-log__fx-row-two-in">
          <path className="la-phone-log__fx-row-two-line" pathLength={1} d="M22 3h-8.6" />
        </g>
      </g>
      <g className="la-phone-log__fx-row-three">
        <g className="la-phone-log__fx-row-three-in">
          <path className="la-phone-log__fx-row-three-line" pathLength={1} d="M22 3h-8.6" />
        </g>
      </g>
    </svg>
  )
}

export default PhoneLogIcon
