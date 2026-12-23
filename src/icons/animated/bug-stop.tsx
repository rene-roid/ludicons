import type { SVGProps } from 'react'

export interface BugStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stop the debugger: the bug scurries off like bug, but the stop button is pressed in and lights up solid, and the
// bug freezes in mid-stride, legs in the air, until the button comes back out.
const css = `
.la-bug-stop .la-bug-stop__fx-lit { opacity: 0; }
.la-bug-stop .la-bug-stop__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug-stop .la-bug-stop__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-stop .la-bug-stop__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-stop .la-bug-stop__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-stop .la-bug-stop__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-stop .la-bug-stop__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-stop .la-bug-stop__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-stop .la-bug-stop__button { transform-box: fill-box; transform-origin: center; }
.la-bug-stop:hover .la-bug-stop__body, .la-bug-stop.la-on .la-bug-stop__body { animation: la-bug-stop-body 1.2s both; }
.la-bug-stop:hover .la-bug-stop__l1, .la-bug-stop.la-on .la-bug-stop__l1,
.la-bug-stop:hover .la-bug-stop__r1, .la-bug-stop.la-on .la-bug-stop__r1 { animation: la-bug-stop-l1 1.2s both; }
.la-bug-stop:hover .la-bug-stop__l2, .la-bug-stop.la-on .la-bug-stop__l2 { animation: la-bug-stop-l2 1.2s both; }
.la-bug-stop:hover .la-bug-stop__l3, .la-bug-stop.la-on .la-bug-stop__l3 { animation: la-bug-stop-l3 1.2s both; }
.la-bug-stop:hover .la-bug-stop__ant-l, .la-bug-stop.la-on .la-bug-stop__ant-l { animation: la-bug-stop-ant-l 1.2s both; }
.la-bug-stop:hover .la-bug-stop__ant-r, .la-bug-stop.la-on .la-bug-stop__ant-r { animation: la-bug-stop-ant-r 1.2s both; }
.la-bug-stop:hover .la-bug-stop__button, .la-bug-stop.la-on .la-bug-stop__button { animation: la-bug-stop-button 1.2s both; }
.la-bug-stop:hover .la-bug-stop__fx-lit, .la-bug-stop.la-on .la-bug-stop__fx-lit { animation: la-bug-stop-fx-lit 1.2s steps(1, end) both; }
@keyframes la-bug-stop-body {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42% { transform: rotate(2deg); animation-timing-function: linear; }
  46% { transform: rotate(-7deg); animation-timing-function: steps(1, end); }
  72% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bug-stop-l1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42% { transform: rotate(-13.600000000000001deg); animation-timing-function: linear; }
  46% { transform: rotate(34deg); animation-timing-function: steps(1, end); }
  72% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bug-stop-l2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42% { transform: rotate(8deg); animation-timing-function: linear; }
  46% { transform: rotate(-20deg); animation-timing-function: steps(1, end); }
  72% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bug-stop-l3 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42% { transform: rotate(-8.8deg); animation-timing-function: linear; }
  46% { transform: rotate(22deg); animation-timing-function: steps(1, end); }
  72% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bug-stop-ant-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46% { transform: rotate(9deg); }
  72% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bug-stop-ant-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46% { transform: rotate(-9deg); }
  72% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bug-stop-button {
  0% { transform: none; }
  36% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: scale(.76); }
  70% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bug-stop-fx-lit { 0% { opacity: 0; } 40% { opacity: 1; } 72%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .la-bug-stop .la-bug-stop__body, .la-bug-stop .la-bug-stop__l1, .la-bug-stop .la-bug-stop__r1, .la-bug-stop .la-bug-stop__l2, .la-bug-stop .la-bug-stop__l3, .la-bug-stop .la-bug-stop__ant-l, .la-bug-stop .la-bug-stop__ant-r, .la-bug-stop .la-bug-stop__button, .la-bug-stop .la-bug-stop__fx-lit { animation: none !important; } }
`

export function BugStopIcon({ size = 24, animate, className, ...props }: BugStopIconProps) {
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
      <g className="la-bug-stop__body">
        <path d="M18 11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9" />
        <path d="M9 7.13V6a3 3 0 0 1 6 0v1.13" />
        <path className="la-bug-stop__ant-l" d="m8 2 1.88 1.88" />
        <path className="la-bug-stop__ant-r" d="M14.12 3.88 16 2" />
        <path className="la-bug-stop__l1" d="M3 5a4 4 0 0 0 3.55 3.97" />
        <path className="la-bug-stop__r1" d="M21 5a4 4 0 0 1-3.55 3.97" />
        <path className="la-bug-stop__l2" d="M6 13H2" />
        <path className="la-bug-stop__l3" d="M3 21a4 4 0 0 1 3.81-4" />
      </g>
      <g className="la-bug-stop__button">
        <rect x="16" y="15" width="6" height="6" rx="1" />
        <rect className="la-bug-stop__fx-lit" fill="currentColor" x="16" y="15" width="6" height="6" rx="1" />
      </g>
    </svg>
  )
}

export default BugStopIcon
