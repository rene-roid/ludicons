import { type SVGProps, useId } from 'react'

export interface BugPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Run it: the play button is pressed in and lights up solid. The feelers perk up and the coat goes on, black with
// white spots: it is a ladybird. It scurries off on the spot like bug, two quick strides, and when it stops the
// coat is folded away and the button comes back out.
const css = `
.la-bug-play .la-bug-play__fx-coat { opacity: 0; }
.la-bug-play .la-bug-play__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug-play .la-bug-play__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-play .la-bug-play__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-play .la-bug-play__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-play .la-bug-play__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-play .la-bug-play__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-play .la-bug-play__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-play .la-bug-play__play { transform-box: fill-box; transform-origin: center; }
.la-bug-play:hover .la-bug-play__body, .la-bug-play.la-on .la-bug-play__body { animation: la-bug-play-body 1.24s both; }
.la-bug-play:hover .la-bug-play__l1, .la-bug-play.la-on .la-bug-play__l1 { animation: la-bug-play-l1 1.24s both; }
.la-bug-play:hover .la-bug-play__r1, .la-bug-play.la-on .la-bug-play__r1 { animation: la-bug-play-l1 1.24s both; }
.la-bug-play:hover .la-bug-play__l2, .la-bug-play.la-on .la-bug-play__l2 { animation: la-bug-play-l2 1.24s both; }
.la-bug-play:hover .la-bug-play__l3, .la-bug-play.la-on .la-bug-play__l3 { animation: la-bug-play-l3 1.24s both; }
.la-bug-play:hover .la-bug-play__ant-l, .la-bug-play.la-on .la-bug-play__ant-l { animation: la-bug-play-ant-l 1.24s both; }
.la-bug-play:hover .la-bug-play__ant-r, .la-bug-play.la-on .la-bug-play__ant-r { animation: la-bug-play-ant-r 1.24s both; }
.la-bug-play:hover .la-bug-play__fx-coat, .la-bug-play.la-on .la-bug-play__fx-coat { animation: la-bug-play-coat 1.24s both; }
.la-bug-play:hover .la-bug-play__shade, .la-bug-play.la-on .la-bug-play__shade { animation: la-bug-play-shade 1.24s both; }
.la-bug-play:hover .la-bug-play__play, .la-bug-play.la-on .la-bug-play__play { animation: la-bug-play-play 1.24s both; }
@keyframes la-bug-play-body {
  0%, 27.42% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  35.48% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.39% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.29% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.19% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.71%, 100% { transform: none; }
}
@keyframes la-bug-play-l1 {
  0%, 27.42% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  35.48% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.39% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.29% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.19% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.71%, 100% { transform: none; }
}
@keyframes la-bug-play-l2 {
  0%, 27.42% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  35.48% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.39% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.29% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.19% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.71%, 100% { transform: none; }
}
@keyframes la-bug-play-l3 {
  0%, 27.42% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  35.48% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.39% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.29% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.19% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.71%, 100% { transform: none; }
}
@keyframes la-bug-play-ant-l {
  0%, 16.13% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.19% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  40.32% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  56.45% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  72.58% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  80.65% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  96.77%, 100% { transform: none; }
}
@keyframes la-bug-play-ant-r {
  0%, 16.13% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.19% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40.32% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  56.45% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  72.58% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  80.65% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  96.77%, 100% { transform: none; }
}
@keyframes la-bug-play-coat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.97% { opacity: 1; animation-timing-function: steps(1, end); }
  92.74%, 100% { opacity: 0; }
}
@keyframes la-bug-play-shade {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20.81%, 20.97% { transform: translateY(-16px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34.68%, 80.65% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  92.74% { transform: translateY(-16px); animation-timing-function: steps(1, end); }
  92.98%, 100% { transform: none; }
}
@keyframes la-bug-play-play {
  0% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  9.68% { transform: translateY(.5px) scale(.72); fill: transparent; animation-timing-function: steps(1, end); }
  9.84%, 15.32% { transform: translateY(.5px) scale(.72); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.65%, 87.1% { transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  87.26%, 100% { transform: none; fill: transparent; }
}
@media (prefers-reduced-motion: reduce) { .la-bug-play .la-bug-play__body, .la-bug-play .la-bug-play__l1, .la-bug-play .la-bug-play__r1, .la-bug-play .la-bug-play__l2, .la-bug-play .la-bug-play__l3, .la-bug-play .la-bug-play__ant-l, .la-bug-play .la-bug-play__ant-r, .la-bug-play .la-bug-play__fx-coat, .la-bug-play .la-bug-play__shade, .la-bug-play .la-bug-play__play { animation: none !important; } }
`

export function BugPlayIcon({ size = 24, animate, className, ...props }: BugPlayIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const downId = `la-bug-play-down-${uid}`
  const spotsId = `la-bug-play-spots-${uid}`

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
      <defs>
        <clipPath id={downId}>
          <path className="la-bug-play__shade" d="M2 5h20v16.5H2z" />
        </clipPath>
        <mask id={spotsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="none" d="M7.8 11.8a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0M8.2 16a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0" />
        </mask>
      </defs>
      <g className="la-bug-play__body">
        <path d="M18 11.204V11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9" />
        <g clipPath={`url(#${downId})`}>
          <path className="la-bug-play__fx-coat" mask={`url(#${spotsId})`} fill="currentColor" stroke="none" d="M18 11.204V11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9z" />
        </g>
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
