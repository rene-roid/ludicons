import type { SVGProps } from 'react'

export interface BugPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Run the debugger: the play button is pressed in and comes back out, and the press sets the bug off
// scurrying like bug: feelers perk up, each side's legs paddle together for two strides while the body waddles,
// and it stops dead.
const css = `
.la-bug-play__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug-play__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-play__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-play__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-play__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-play__play { transform-box: fill-box; transform-origin: center; }
.la-bug-play__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-play__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-play:hover .la-bug-play__body, .la-bug-play.la-on .la-bug-play__body { animation: la-bug-play-waddle 1s .2s both; }
.la-bug-play:hover .la-bug-play__l1, .la-bug-play.la-on .la-bug-play__l1,
.la-bug-play:hover .la-bug-play__r1, .la-bug-play.la-on .la-bug-play__r1 { animation: la-bug-play-fwd 1s .2s both; }
.la-bug-play:hover .la-bug-play__l2, .la-bug-play.la-on .la-bug-play__l2 { animation: la-bug-play-back 1s .2s both; }
.la-bug-play:hover .la-bug-play__ant-l, .la-bug-play.la-on .la-bug-play__ant-l { animation: la-bug-play-feel-l 1s .2s both; }
.la-bug-play:hover .la-bug-play__ant-r, .la-bug-play.la-on .la-bug-play__ant-r { animation: la-bug-play-feel-r 1s .24s both; }
.la-bug-play:hover .la-bug-play__play, .la-bug-play.la-on .la-bug-play__play { animation: la-bug-play-press .55s both; }
.la-bug-play:hover .la-bug-play__l3, .la-bug-play.la-on .la-bug-play__l3 { animation: la-bug-play-fwd-hind 1s .2s both; }
@keyframes la-bug-play-fwd {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-play-fwd-hind {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-play-back {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-play-waddle {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-play-feel-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  50% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  70% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  80% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-bug-play-feel-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  50% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  70% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  80% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-bug-play-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  22%, 34% { transform: translateY(.5px) scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bug-play .la-bug-play__body, .la-bug-play .la-bug-play__l1, .la-bug-play .la-bug-play__l2, .la-bug-play .la-bug-play__l3, .la-bug-play .la-bug-play__r1, .la-bug-play .la-bug-play__ant-l, .la-bug-play .la-bug-play__ant-r, .la-bug-play .la-bug-play__play { animation: none !important; } }
`

export function BugPlayIcon({ size = 24, animate, className, ...props }: BugPlayIconProps) {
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
      className={`la-bug-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bug-play__body">
        <path d="M18 11.204V11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9" />
        <path d="M9 7.13V6a3 3 0 0 1 6 0v1.13" />
        <path className="la-bug-play__ant-l" d="m8 2 1.88 1.88" />
        <path className="la-bug-play__ant-r" d="M14.12 3.88 16 2" />
        <path className="la-bug-play__l1" d="M3 5a4 4 0 0 0 3.55 3.97" />
        <path className="la-bug-play__r1" d="M21 5a4 4 0 0 1-3.55 3.97" />
        <path className="la-bug-play__l2" d="M6 13H2" />
        <path className="la-bug-play__l3" d="M3 21a4 4 0 0 1 3.81-4" />
      </g>
      <path className="la-bug-play__play" d="M21.033 17.44a.65.65 0 0 1 0 1.12l-4.065 2.352a.65.65 0 0 1-.968-.56v-4.704a.65.65 0 0 1 .967-.56z" />
    </svg>
  )
}

export default BugPlayIcon
