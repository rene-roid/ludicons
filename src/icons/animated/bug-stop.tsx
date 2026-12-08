import type { SVGProps } from 'react'

export interface BugStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stop debugging: the bug scurries like bug (feelers up, legs paddling in a tripod gait, body waddling), then
// the stop button is pressed in and the bug freezes mid-stride, feelers stiff, holds it, and relaxes back
// to rest as the button comes back up.
const css = `
.la-bug-stop__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug-stop__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-stop__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-stop__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-stop__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-stop__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-stop__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-stop__stop { transform-box: fill-box; transform-origin: center; }
.la-bug-stop:hover .la-bug-stop__body, .la-bug-stop.la-on .la-bug-stop__body { animation: la-bug-stop-waddle 1.25s both; }
.la-bug-stop:hover .la-bug-stop__l1, .la-bug-stop.la-on .la-bug-stop__l1,
.la-bug-stop:hover .la-bug-stop__r1, .la-bug-stop.la-on .la-bug-stop__r1 { animation: la-bug-stop-fwd 1.25s both; }
.la-bug-stop:hover .la-bug-stop__l2, .la-bug-stop.la-on .la-bug-stop__l2 { animation: la-bug-stop-back 1.25s both; }
.la-bug-stop:hover .la-bug-stop__ant-l, .la-bug-stop.la-on .la-bug-stop__ant-l { animation: la-bug-stop-feel-l 1.25s both; }
.la-bug-stop:hover .la-bug-stop__ant-r, .la-bug-stop.la-on .la-bug-stop__ant-r { animation: la-bug-stop-feel-r 1.25s both; }
.la-bug-stop:hover .la-bug-stop__stop, .la-bug-stop.la-on .la-bug-stop__stop { animation: la-bug-stop-press 1.25s both; }
.la-bug-stop:hover .la-bug-stop__l3, .la-bug-stop.la-on .la-bug-stop__l3 { animation: la-bug-stop-fwd-hind 1.25s both; }
@keyframes la-bug-stop-fwd {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  39%, 76% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-bug-stop-fwd-hind {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  39%, 76% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-bug-stop-back {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  39%, 76% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-bug-stop-waddle {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  39%, 76% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-bug-stop-feel-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  22% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  33% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 76% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-bug-stop-feel-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  22% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  33% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 76% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-bug-stop-press {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  34%, 42% { transform: translateY(.5px) scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bug-stop .la-bug-stop__body, .la-bug-stop .la-bug-stop__l1, .la-bug-stop .la-bug-stop__l2, .la-bug-stop .la-bug-stop__l3, .la-bug-stop .la-bug-stop__r1, .la-bug-stop .la-bug-stop__ant-l, .la-bug-stop .la-bug-stop__ant-r, .la-bug-stop .la-bug-stop__stop { animation: none !important; } }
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
      <rect className="la-bug-stop__stop" x="16" y="15" width="6" height="6" rx="1" />
    </svg>
  )
}

export default BugStopIcon
