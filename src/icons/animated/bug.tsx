import { type SVGProps, useId } from 'react'

export interface BugIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The feelers perk up and the coat goes on, black with white spots: it is a ladybird. It scurries off on six legs,
// each side pulling together against the other for two quick strides, then stops and folds the coat away.
const css = `
.la-bug .la-bug__fx-coat { opacity: 0; }
.la-bug .la-bug__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug .la-bug__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug .la-bug__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug .la-bug__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug .la-bug__r2 { transform-box: view-box; transform-origin: 18px 13px; }
.la-bug .la-bug__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug .la-bug__r3 { transform-box: view-box; transform-origin: 17.19px 17px; }
.la-bug .la-bug__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug .la-bug__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug:hover .la-bug__body, .la-bug.la-on .la-bug__body { animation: la-bug-body 1.04s both; }
.la-bug:hover .la-bug__l1, .la-bug.la-on .la-bug__l1 { animation: la-bug-l1 1.04s both; }
.la-bug:hover .la-bug__r1, .la-bug.la-on .la-bug__r1 { animation: la-bug-l1 1.04s both; }
.la-bug:hover .la-bug__l2, .la-bug.la-on .la-bug__l2 { animation: la-bug-l2 1.04s both; }
.la-bug:hover .la-bug__r2, .la-bug.la-on .la-bug__r2 { animation: la-bug-l2 1.04s both; }
.la-bug:hover .la-bug__l3, .la-bug.la-on .la-bug__l3 { animation: la-bug-l3 1.04s both; }
.la-bug:hover .la-bug__r3, .la-bug.la-on .la-bug__r3 { animation: la-bug-l3 1.04s both; }
.la-bug:hover .la-bug__ant-l, .la-bug.la-on .la-bug__ant-l { animation: la-bug-ant-l 1.04s both; }
.la-bug:hover .la-bug__ant-r, .la-bug.la-on .la-bug__ant-r { animation: la-bug-ant-r 1.04s both; }
.la-bug:hover .la-bug__fx-coat, .la-bug.la-on .la-bug__fx-coat { animation: la-bug-coat 1.04s both; }
.la-bug:hover .la-bug__shade, .la-bug.la-on .la-bug__shade { animation: la-bug-shade 1.04s both; }
.la-bug:hover .la-bug__clear, .la-bug.la-on .la-bug__clear { animation: la-bug-clear 1.04s both; }
@keyframes la-bug-body {
  0%, 13.46% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  23.08% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.46% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.85% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.54%, 100% { transform: none; }
}
@keyframes la-bug-l1 {
  0%, 13.46% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  23.08% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.46% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.85% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.54%, 100% { transform: none; }
}
@keyframes la-bug-l2 {
  0%, 13.46% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  23.08% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.46% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.85% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.54%, 100% { transform: none; }
}
@keyframes la-bug-l3 {
  0%, 13.46% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  23.08% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.46% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.85% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.54%, 100% { transform: none; }
}
@keyframes la-bug-ant-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.62% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  28.85% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  48.08% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  67.31% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  76.92% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  96.15%, 100% { transform: none; }
}
@keyframes la-bug-ant-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.62% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  28.85% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  48.08% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  67.31% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  76.92% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  96.15%, 100% { transform: none; }
}
@keyframes la-bug-coat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.77% { opacity: 1; animation-timing-function: steps(1, end); }
  92.31%, 100% { opacity: 0; }
}
@keyframes la-bug-shade {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5.58%, 5.77% { transform: translateY(-16px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  23.08%, 76.92% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  92.31% { transform: translateY(-16px); animation-timing-function: steps(1, end); }
  92.6%, 100% { transform: none; }
}
@keyframes la-bug-clear {
  0%, 5.77% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  23.08%, 76.92% { transform: translateY(16px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  92.31%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bug .la-bug__body, .la-bug .la-bug__l1, .la-bug .la-bug__r1, .la-bug .la-bug__l2, .la-bug .la-bug__r2, .la-bug .la-bug__l3, .la-bug .la-bug__r3, .la-bug .la-bug__ant-l, .la-bug .la-bug__ant-r, .la-bug .la-bug__fx-coat, .la-bug .la-bug__shade, .la-bug .la-bug__clear { animation: none !important; } }
`

export function BugIcon({ size = 24, animate, className, ...props }: BugIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const downId = `la-bug-down-${uid}`
  const clearId = `la-bug-clear-${uid}`
  const spotsId = `la-bug-spots-${uid}`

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
      <defs>
        <clipPath id={downId}>
          <path className="la-bug__shade" d="M2 5h20v16.5H2z" />
        </clipPath>
        <clipPath id={clearId}>
          <path className="la-bug__clear" d="M2 5.5h20V40H2z" />
        </clipPath>
        <mask id={spotsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="1.2" d="M12 9.5V22" />
          <path fill="#000" stroke="none" d="M7.6 11.9a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M13.8 11.9a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M8.2 15.8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0M13.4 15.8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0" />
        </mask>
      </defs>
      <g className="la-bug__body">
        <g clipPath={`url(#${clearId})`}>
          <path d="M12 20v-9" />
        </g>
        <path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
        <g clipPath={`url(#${downId})`}>
          <path className="la-bug__fx-coat" mask={`url(#${spotsId})`} fill="currentColor" stroke="none" d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
        </g>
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
