import { type SVGProps, useId } from 'react'

export interface BugXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bug squashed: the X lifts off. The feelers perk up and the coat goes on, black with white spots: it is a
// ladybird. It makes a run for it like bug, but the X slams back down, the bug jolts and drops dead, legs and
// feelers gone limp, before it picks itself up again and folds the coat away.
const css = `
.la-bug-x .la-bug-x__fx-coat { opacity: 0; }
.la-bug-x .la-bug-x__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug-x .la-bug-x__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-x .la-bug-x__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-x .la-bug-x__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-x .la-bug-x__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-x .la-bug-x__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-x .la-bug-x__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-x .la-bug-x__x { transform-box: fill-box; transform-origin: center; }
.la-bug-x:hover .la-bug-x__body, .la-bug-x.la-on .la-bug-x__body { animation: la-bug-x-body 1.2s both; }
.la-bug-x:hover .la-bug-x__l1, .la-bug-x.la-on .la-bug-x__l1 { animation: la-bug-x-l1 1.2s both; }
.la-bug-x:hover .la-bug-x__r1, .la-bug-x.la-on .la-bug-x__r1 { animation: la-bug-x-r1 1.2s both; }
.la-bug-x:hover .la-bug-x__l2, .la-bug-x.la-on .la-bug-x__l2 { animation: la-bug-x-l2 1.2s both; }
.la-bug-x:hover .la-bug-x__l3, .la-bug-x.la-on .la-bug-x__l3 { animation: la-bug-x-l3 1.2s both; }
.la-bug-x:hover .la-bug-x__ant-l, .la-bug-x.la-on .la-bug-x__ant-l { animation: la-bug-x-ant-l 1.2s both; }
.la-bug-x:hover .la-bug-x__ant-r, .la-bug-x.la-on .la-bug-x__ant-r { animation: la-bug-x-ant-r 1.2s both; }
.la-bug-x:hover .la-bug-x__fx-coat, .la-bug-x.la-on .la-bug-x__fx-coat { animation: la-bug-x-coat 1.2s both; }
.la-bug-x:hover .la-bug-x__shade, .la-bug-x.la-on .la-bug-x__shade { animation: la-bug-x-shade 1.2s both; }
.la-bug-x:hover .la-bug-x__jolt, .la-bug-x.la-on .la-bug-x__jolt { animation: la-bug-x-jolt 1.2s both; }
.la-bug-x:hover .la-bug-x__x, .la-bug-x.la-on .la-bug-x__x { animation: la-bug-x-x 1.2s both; }
@keyframes la-bug-x-body {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(2deg); animation-timing-function: linear; }
  46%, 100% { transform: none; }
}
@keyframes la-bug-x-l1 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(-13.600000000000001deg); animation-timing-function: linear; }
  46%, 71.67% { transform: rotate(-52deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-x-r1 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(-13.600000000000001deg); animation-timing-function: linear; }
  46%, 71.67% { transform: rotate(52deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-x-l2 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(-12deg); animation-timing-function: linear; }
  46%, 71.67% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-x-l3 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.92% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.08% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.33% { transform: rotate(-8.8deg); animation-timing-function: linear; }
  46%, 71.67% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-x-ant-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  28.33% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  38.33% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  46%, 71.67% { transform: rotate(-58deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-x-ant-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  28.33% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  38.33% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  46%, 71.67% { transform: rotate(58deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-x-coat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 0; }
}
@keyframes la-bug-x-shade {
  0% { transform: none; animation-timing-function: steps(1, end); }
  3.17%, 3.33% { transform: translateY(-16px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  16.67%, 75% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  88.33% { transform: translateY(-16px); animation-timing-function: steps(1, end); }
  88.58%, 100% { transform: none; }
}
@keyframes la-bug-x-jolt {
  0%, 45.42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 71.67% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-bug-x-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.67%, 35.83% { transform: translate(1px, -3.5px) rotate(28deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bug-x .la-bug-x__body, .la-bug-x .la-bug-x__l1, .la-bug-x .la-bug-x__r1, .la-bug-x .la-bug-x__l2, .la-bug-x .la-bug-x__l3, .la-bug-x .la-bug-x__ant-l, .la-bug-x .la-bug-x__ant-r, .la-bug-x .la-bug-x__fx-coat, .la-bug-x .la-bug-x__shade, .la-bug-x .la-bug-x__jolt, .la-bug-x .la-bug-x__x { animation: none !important; } }
`

export function BugXIcon({ size = 24, animate, className, ...props }: BugXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const downId = `la-bug-x-down-${uid}`
  const spotsId = `la-bug-x-spots-${uid}`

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
      <defs>
        <clipPath id={downId}>
          <path className="la-bug-x__shade" d="M2 5h20v16.5H2z" />
        </clipPath>
        <mask id={spotsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="none" d="M7.8 11.8a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0M8.2 16a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0" />
        </mask>
      </defs>
      <g className="la-bug-x__jolt">
        <g className="la-bug-x__body">
          <path d="M12 11v9a6 6 0 0 1-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1.537" />
          <g clipPath={`url(#${downId})`}>
            <path className="la-bug-x__fx-coat" mask={`url(#${spotsId})`} fill="currentColor" stroke="none" d="M12 20a6 6 0 0 1-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4H12z" />
          </g>
          <path d="M9 7.13V6a3 3 0 0 1 6 0v1.13" />
          <path className="la-bug-x__ant-l" d="m8 2 1.88 1.88" />
          <path className="la-bug-x__ant-r" d="M14.12 3.88 16 2" />
          <path className="la-bug-x__l1" d="M3 5a4 4 0 0 0 3.55 3.97" />
          <path className="la-bug-x__r1" d="M21 5a4 4 0 0 1-3.55 3.97" />
          <path className="la-bug-x__l2" d="M6 13H2" />
          <path className="la-bug-x__l3" d="M3 21a4 4 0 0 1 3.81-4" />
        </g>
      </g>
      <g className="la-bug-x__x">
        <path d="m16 21 5-5" />
        <path d="m21 21-5-5" />
      </g>
    </svg>
  )
}

export default BugXIcon
