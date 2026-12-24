import { type SVGProps, useId } from 'react'

export interface PanelLeftRightDashedPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut along the dotted lines: a pair of scissors snips down the one on the left and the panel falls away in solid black, then down the one on
// the right, and that panel falls away too; the page is left in the middle, until both are slipped back in and the lines are dashed again.
// Three stand-in pieces take over from the frame as it is cut. Scissors and strips leave the frame on purpose.
const css = `
.la-panel-left-right-dashed-playful { overflow: visible; }
.la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-joined, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-page { opacity: 0; }
.la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-strip-l { opacity: 0; transform-box: view-box; transform-origin: 6px 20px; }
.la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-strip-r { opacity: 0; transform-box: view-box; transform-origin: 18px 20px; }
.la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-scissors { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-scissors-a, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-scissors-b { transform-box: view-box; transform-origin: 0px 0px; opacity: 0; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__whole, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__whole { animation: la-panel-left-right-dashed-playful-whole 1.43s both; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__right-dashes, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__right-dashes { animation: la-panel-left-right-dashed-playful-right-dashes 1.43s both; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__fx-joined, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__fx-joined { animation: la-panel-left-right-dashed-playful-joined 1.43s both; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__fx-page, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__fx-page { animation: la-panel-left-right-dashed-playful-page 1.43s both; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__fx-strip-l, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__fx-strip-l { animation: la-panel-left-right-dashed-playful-strip-l 1.43s both; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__fx-strip-r, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__fx-strip-r { animation: la-panel-left-right-dashed-playful-strip-r 1.43s both; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__fx-scissors, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__fx-scissors { animation: la-panel-left-right-dashed-playful-scissors 1.43s both; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__fx-scissors-a, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__fx-scissors-a { animation: la-panel-left-right-dashed-playful-scissors-a 1.43s both; }
.la-panel-left-right-dashed-playful:hover .la-panel-left-right-dashed-playful__fx-scissors-b, .la-panel-left-right-dashed-playful.la-on .la-panel-left-right-dashed-playful__fx-scissors-b { animation: la-panel-left-right-dashed-playful-scissors-b 1.43s both; }
@keyframes la-panel-left-right-dashed-playful-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27.97% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-panel-left-right-dashed-playful-right-dashes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  54.55% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-panel-left-right-dashed-playful-joined {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.97% { opacity: 1; animation-timing-function: steps(1, end); }
  54.55%, 100% { opacity: 0; }
}
@keyframes la-panel-left-right-dashed-playful-page {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.55% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-panel-left-right-dashed-playful-strip-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  27.97% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.96%, 79.02% { opacity: 1; transform: translate(-3.4px, .6px) rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  99%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-left-right-dashed-playful-strip-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  54.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.53%, 79.02% { opacity: 1; transform: translate(3.4px, .6px) rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  99%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-left-right-dashed-playful-scissors {
  0% { opacity: 0; transform: translate(9px, -4.76px); animation-timing-function: steps(1, end); }
  2.8% { opacity: 1; transform: translate(9px, -4.76px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.39% { opacity: 1; transform: translate(9px, -2.6px); animation-timing-function: linear; }
  27.97% { opacity: 1; transform: translate(9px, 15.4px); animation-timing-function: steps(1, end); }
  31.47% { opacity: 1; transform: translate(15px, -4.76px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.97% { opacity: 1; transform: translate(15px, -2.6px); animation-timing-function: linear; }
  54.55% { opacity: 1; transform: translate(15px, 15.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.84% { opacity: 1; transform: translate(15px, 17.56px); animation-timing-function: steps(1, end); }
  60.91%, 100% { opacity: 0; transform: translate(15px, 17.56px); }
}
@keyframes la-panel-left-right-dashed-playful-scissors-a {
  0%, 8.39% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.78% { opacity: 1; transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.57%, 34.9% { opacity: 1; transform: rotate(3deg); animation-timing-function: steps(1, end); }
  34.97% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.35% { opacity: 1; transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.76% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.14%, 100% { opacity: 1; transform: rotate(3deg); }
}
@keyframes la-panel-left-right-dashed-playful-scissors-b {
  0%, 8.39% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.78% { opacity: 1; transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.57%, 34.9% { opacity: 1; transform: rotate(-3deg); animation-timing-function: steps(1, end); }
  34.97% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.35% { opacity: 1; transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.76% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.14%, 100% { opacity: 1; transform: rotate(-3deg); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__whole, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__right-dashes, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-joined, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-page, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-strip-l, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-strip-r, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-scissors, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-scissors-a, .la-panel-left-right-dashed-playful .la-panel-left-right-dashed-playful__fx-scissors-b { animation: none !important; } }
`

export function PanelLeftRightDashedPlayfulIcon({ size = 24, animate, className, ...props }: PanelLeftRightDashedPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-panel-left-right-dashed-playful-halo-${uid}`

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
      className={`la-panel-left-right-dashed-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <g className="la-panel-left-right-dashed-playful__fx-scissors" stroke="black" strokeWidth={4}>
            <g className="la-panel-left-right-dashed-playful__fx-scissors-a">
              <path className="la-panel-left-right-dashed-playful__fx-scissors-part" d="M0 5.4V0L1.1-2.6" />
              <circle className="la-panel-left-right-dashed-playful__fx-scissors-part" cx="2" cy="-4.2" r="1.7" />
            </g>
            <g className="la-panel-left-right-dashed-playful__fx-scissors-b">
              <path className="la-panel-left-right-dashed-playful__fx-scissors-part" d="M0 5.4V0L-1.1-2.6" />
              <circle className="la-panel-left-right-dashed-playful__fx-scissors-part" cx="-2" cy="-4.2" r="1.7" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-panel-left-right-dashed-playful__right-dashes">
          <path d="M15 10V9" />
          <path d="M15 15v-1" />
          <path d="M15 21v-2" />
          <path d="M15 5V3" />
        </g>
        <g className="la-panel-left-right-dashed-playful__whole">
          <path d="M9 10V9" />
          <path d="M9 15v-1" />
          <path d="M9 21v-2" />
          <path d="M9 5V3" />
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </g>
        <path className="la-panel-left-right-dashed-playful__fx-joined" d="M9 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9z" />
        <path className="la-panel-left-right-dashed-playful__fx-page" d="M9 3h6v18H9z" />
        <path className="la-panel-left-right-dashed-playful__fx-strip-l" fill="currentColor" d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4z" />
        <path className="la-panel-left-right-dashed-playful__fx-strip-r" fill="currentColor" d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4z" />
      </g>
      <g className="la-panel-left-right-dashed-playful__fx-scissors" strokeWidth={1.7}>
        <g className="la-panel-left-right-dashed-playful__fx-scissors-a">
          <path className="la-panel-left-right-dashed-playful__fx-scissors-part" d="M0 5.4V0L1.1-2.6" />
          <circle className="la-panel-left-right-dashed-playful__fx-scissors-part" cx="2" cy="-4.2" r="1.7" />
        </g>
        <g className="la-panel-left-right-dashed-playful__fx-scissors-b">
          <path className="la-panel-left-right-dashed-playful__fx-scissors-part" d="M0 5.4V0L-1.1-2.6" />
          <circle className="la-panel-left-right-dashed-playful__fx-scissors-part" cx="-2" cy="-4.2" r="1.7" />
        </g>
      </g>
    </svg>
  )
}

export default PanelLeftRightDashedPlayfulIcon
