import type { SVGProps } from 'react'

export interface BugXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Squashed: the bug scurries like bug (feelers up, legs paddling in a tripod gait) while the X is lifted toward you
// like a rubber stamp, tilted; then the X slams back down beside it and the bug is squashed flat: its body
// flattens, its legs and feelers splay out sideways, it holds a beat and then picks itself back up.
const css = `
.la-bug-x__body { transform-box: view-box; transform-origin: 12px 20px; }
.la-bug-x__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-x__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-x__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-x__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-x__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-x__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-x__x { transform-box: fill-box; transform-origin: center; }
.la-bug-x:hover .la-bug-x__body, .la-bug-x.la-on .la-bug-x__body { animation: la-bug-x-waddle 1.2s both; }
.la-bug-x:hover .la-bug-x__l1, .la-bug-x.la-on .la-bug-x__l1 { animation: la-bug-x-l1 1.2s both; }
.la-bug-x:hover .la-bug-x__r1, .la-bug-x.la-on .la-bug-x__r1 { animation: la-bug-x-r1 1.2s both; }
.la-bug-x:hover .la-bug-x__l2, .la-bug-x.la-on .la-bug-x__l2 { animation: la-bug-x-l2 1.2s both; }
.la-bug-x:hover .la-bug-x__l3, .la-bug-x.la-on .la-bug-x__l3 { animation: la-bug-x-l3 1.2s both; }
.la-bug-x:hover .la-bug-x__ant-l, .la-bug-x.la-on .la-bug-x__ant-l { animation: la-bug-x-feel-l 1.2s both; }
.la-bug-x:hover .la-bug-x__ant-r, .la-bug-x.la-on .la-bug-x__ant-r { animation: la-bug-x-feel-r 1.2s both; }
.la-bug-x:hover .la-bug-x__x, .la-bug-x.la-on .la-bug-x__x { animation: la-bug-x-stamp 1.2s both; }
@keyframes la-bug-x-l1 {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(32deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 64% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-bug-x-r1 {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(32deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 64% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-bug-x-l3 {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(21deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 64% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-bug-x-l2 {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(19deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 64% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-bug-x-waddle {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 64% { transform: scale(1.02, .88); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-bug-x-feel-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  22% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  36% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  45% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 64% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-bug-x-feel-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  22% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  36% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  45% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 64% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-bug-x-stamp {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 38% { transform: translate(-.5px, -.5px) scale(1.12) rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 52% { transform: translateY(.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bug-x .la-bug-x__body, .la-bug-x .la-bug-x__l1, .la-bug-x .la-bug-x__l2, .la-bug-x .la-bug-x__l3, .la-bug-x .la-bug-x__r1, .la-bug-x .la-bug-x__ant-l, .la-bug-x .la-bug-x__ant-r, .la-bug-x .la-bug-x__x { animation: none !important; } }
`

export function BugXIcon({ size = 24, animate, className, ...props }: BugXIconProps) {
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
      className={`la-bug-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bug-x__body">
        <path d="M12 11v9a6 6 0 0 1-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1.537" />
        <path d="M9 7.13V6a3 3 0 0 1 6 0v1.13" />
        <path className="la-bug-x__ant-l" d="m8 2 1.88 1.88" />
        <path className="la-bug-x__ant-r" d="M14.12 3.88 16 2" />
        <path className="la-bug-x__l1" d="M3 5a4 4 0 0 0 3.55 3.97" />
        <path className="la-bug-x__r1" d="M21 5a4 4 0 0 1-3.55 3.97" />
        <path className="la-bug-x__l2" d="M6 13H2" />
        <path className="la-bug-x__l3" d="M3 21a4 4 0 0 1 3.81-4" />
      </g>
      <g className="la-bug-x__x">
        <path d="m16 21 5-5" />
        <path d="m21 21-5-5" />
      </g>
    </svg>
  )
}

export default BugXIcon
