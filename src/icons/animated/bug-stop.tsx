import { type SVGProps, useId } from 'react'

export interface BugStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stop the debugger. The feelers perk up and the coat goes on, black with white spots: it is a ladybird. It
// scurries off like bug, but the stop button is pressed in and lights up solid, and it freezes in mid-stride, legs
// in the air, until the button comes back out and the coat is folded away.
const css = `
.la-bug-stop .la-bug-stop__fx-coat { opacity: 0; }
.la-bug-stop .la-bug-stop__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug-stop .la-bug-stop__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-stop .la-bug-stop__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-stop .la-bug-stop__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-stop .la-bug-stop__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-stop .la-bug-stop__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-stop .la-bug-stop__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-stop .la-bug-stop__button { transform-box: fill-box; transform-origin: center; }
.la-bug-stop:hover .la-bug-stop__body, .la-bug-stop.la-on .la-bug-stop__body { animation: la-bug-stop-body 1.2s both; }
.la-bug-stop:hover .la-bug-stop__l1, .la-bug-stop.la-on .la-bug-stop__l1 { animation: la-bug-stop-l1 1.2s both; }
.la-bug-stop:hover .la-bug-stop__r1, .la-bug-stop.la-on .la-bug-stop__r1 { animation: la-bug-stop-l1 1.2s both; }
.la-bug-stop:hover .la-bug-stop__l2, .la-bug-stop.la-on .la-bug-stop__l2 { animation: la-bug-stop-l2 1.2s both; }
.la-bug-stop:hover .la-bug-stop__l3, .la-bug-stop.la-on .la-bug-stop__l3 { animation: la-bug-stop-l3 1.2s both; }
.la-bug-stop:hover .la-bug-stop__ant-l, .la-bug-stop.la-on .la-bug-stop__ant-l { animation: la-bug-stop-ant-l 1.2s both; }
.la-bug-stop:hover .la-bug-stop__ant-r, .la-bug-stop.la-on .la-bug-stop__ant-r { animation: la-bug-stop-ant-r 1.2s both; }
.la-bug-stop:hover .la-bug-stop__fx-coat, .la-bug-stop.la-on .la-bug-stop__fx-coat { animation: la-bug-stop-coat 1.2s both; }
.la-bug-stop:hover .la-bug-stop__shade, .la-bug-stop.la-on .la-bug-stop__shade { animation: la-bug-stop-shade 1.2s both; }
.la-bug-stop:hover .la-bug-stop__button, .la-bug-stop.la-on .la-bug-stop__button { animation: la-bug-stop-button 1.2s both; }
@keyframes la-bug-stop-body {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(2deg); animation-timing-function: linear; }
  46%, 71.67% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-stop-l1 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(-13.600000000000001deg); animation-timing-function: linear; }
  46%, 71.67% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-stop-l2 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(-12deg); animation-timing-function: linear; }
  46%, 71.67% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-stop-l3 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(-8.8deg); animation-timing-function: linear; }
  46%, 71.67% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-stop-ant-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  28.33% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  38.33% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  46%, 71.67% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-stop-ant-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  28.33% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  38.33% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  46%, 71.67% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-stop-coat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 0; }
}
@keyframes la-bug-stop-shade {
  0% { transform: none; animation-timing-function: steps(1, end); }
  3.17%, 3.33% { transform: translateY(-16px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  16.67%, 75% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  88.33% { transform: translateY(-16px); animation-timing-function: steps(1, end); }
  88.58%, 100% { transform: none; }
}
@keyframes la-bug-stop-button {
  0%, 35.83% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  43.75% { transform: scale(.72); fill: transparent; animation-timing-function: steps(1, end); }
  43.92%, 70.83% { transform: scale(.72); fill: currentColor; animation-timing-function: steps(1, end); }
  71% { transform: scale(.72); fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.83%, 100% { transform: none; fill: transparent; }
}
@media (prefers-reduced-motion: reduce) { .la-bug-stop .la-bug-stop__body, .la-bug-stop .la-bug-stop__l1, .la-bug-stop .la-bug-stop__r1, .la-bug-stop .la-bug-stop__l2, .la-bug-stop .la-bug-stop__l3, .la-bug-stop .la-bug-stop__ant-l, .la-bug-stop .la-bug-stop__ant-r, .la-bug-stop .la-bug-stop__fx-coat, .la-bug-stop .la-bug-stop__shade, .la-bug-stop .la-bug-stop__button { animation: none !important; } }
`

export function BugStopIcon({ size = 24, animate, className, ...props }: BugStopIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const downId = `la-bug-stop-down-${uid}`
  const spotsId = `la-bug-stop-spots-${uid}`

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
      className={`la-bug-stop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={downId}>
          <path className="la-bug-stop__shade" d="M2 5h20v16.5H2z" />
        </clipPath>
        <mask id={spotsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="none" d="M7.8 11.8a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0M8.2 16a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0" />
        </mask>
      </defs>
      <g className="la-bug-stop__body">
        <path d="M18 11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9" />
        <g clipPath={`url(#${downId})`}>
          <path className="la-bug-stop__fx-coat" mask={`url(#${spotsId})`} fill="currentColor" stroke="none" d="M18 11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9z" />
        </g>
        <path d="M9 7.13V6a3 3 0 0 1 6 0v1.13" />
        <path className="la-bug-stop__ant-l" d="m8 2 1.88 1.88" />
        <path className="la-bug-stop__ant-r" d="M14.12 3.88 16 2" />
        <path className="la-bug-stop__l1" d="M3 5a4 4 0 0 0 3.55 3.97" />
        <path className="la-bug-stop__r1" d="M21 5a4 4 0 0 1-3.55 3.97" />
        <path className="la-bug-stop__l2" d="M6 13H2" />
        <path className="la-bug-stop__l3" d="M3 21a4 4 0 0 1 3.81-4" />
      </g>
      <rect className="la-bug-stop__button" x="16" y="15" width="6" height="6" rx="1" />
    </svg>
  )
}

export default BugStopIcon
