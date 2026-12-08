import type { SVGProps } from 'react'

export interface BugIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scurrying: the feelers perk up, then the six legs paddle in an insect's tripod gait (front and back legs
// on one side with the middle leg on the other) for two quick strides while the body waddles with each
// step; it stops dead and the feelers settle.
const css = `
.la-bug__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug__r2 { transform-box: view-box; transform-origin: 18px 13px; }
.la-bug__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug__r3 { transform-box: view-box; transform-origin: 17.19px 17px; }
.la-bug__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug:hover .la-bug__body, .la-bug.la-on .la-bug__body { animation: la-bug-waddle 1s both; }
.la-bug:hover .la-bug__l1, .la-bug.la-on .la-bug__l1,
.la-bug:hover .la-bug__r1, .la-bug.la-on .la-bug__r1 { animation: la-bug-fwd 1s both; }
.la-bug:hover .la-bug__l2, .la-bug.la-on .la-bug__l2,
.la-bug:hover .la-bug__r2, .la-bug.la-on .la-bug__r2 { animation: la-bug-back 1s both; }
.la-bug:hover .la-bug__ant-l, .la-bug.la-on .la-bug__ant-l { animation: la-bug-feel-l 1s both; }
.la-bug:hover .la-bug__ant-r, .la-bug.la-on .la-bug__ant-r { animation: la-bug-feel-r 1s .04s both; }
.la-bug:hover .la-bug__l3, .la-bug.la-on .la-bug__l3 { animation: la-bug-fwd-hind 1s both; }
.la-bug:hover .la-bug__r3, .la-bug.la-on .la-bug__r3 { animation: la-bug-fwd-hind 1s both; }
@keyframes la-bug-fwd {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-fwd-hind {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-back {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-waddle {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-feel-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  50% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  70% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  80% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-bug-feel-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  50% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  70% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  80% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bug .la-bug__body, .la-bug .la-bug__l1, .la-bug .la-bug__l2, .la-bug .la-bug__l3, .la-bug .la-bug__r1, .la-bug .la-bug__r2, .la-bug .la-bug__r3, .la-bug .la-bug__ant-l, .la-bug .la-bug__ant-r { animation: none !important; } }
`

export function BugIcon({ size = 24, animate, className, ...props }: BugIconProps) {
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
      className={`la-bug${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bug__body">
        <path d="M12 20v-9" />
        <path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
        <path d="M9 7.13V6a3 3 0 1 1 6 0v1.13" />
        <path className="la-bug__ant-l" d="m8 2 1.88 1.88" />
        <path className="la-bug__ant-r" d="M14.12 3.88 16 2" />
        <path className="la-bug__l1" d="M3 5a4 4 0 0 0 3.55 3.97" />
        <path className="la-bug__r1" d="M21 5a4 4 0 0 1-3.55 3.97" />
        <path className="la-bug__l2" d="M6 13H2" />
        <path className="la-bug__r2" d="M22 13h-4" />
        <path className="la-bug__l3" d="M3 21a4 4 0 0 1 3.81-4" />
        <path className="la-bug__r3" d="M21 21a4 4 0 0 0-3.81-4" />
      </g>
    </svg>
  )
}

export default BugIcon
