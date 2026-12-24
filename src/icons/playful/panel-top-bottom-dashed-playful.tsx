import { type SVGProps, useId } from 'react'

export interface PanelTopBottomDashedPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut along the dotted lines: a pair of scissors snips along the upper one and the panel comes away in solid black, then along the lower
// one, and that panel falls away too; the page is left in the middle, until both are slipped back in and the lines are dashed again.
// Three stand-in pieces take over from the frame as it is cut. Scissors and strips leave the frame on purpose.
const css = `
.la-panel-top-bottom-dashed-playful { overflow: visible; }
.la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-joined, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-page { opacity: 0; }
.la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-strip-t { opacity: 0; transform-box: view-box; transform-origin: 6px 6px; }
.la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-strip-b { opacity: 0; transform-box: view-box; transform-origin: 6px 18px; }
.la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-scissors { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-scissors-a, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-scissors-b { transform-box: view-box; transform-origin: 0px 0px; opacity: 0; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__whole, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__whole { animation: la-panel-top-bottom-dashed-playful-whole 1.43s both; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__lower-dashes, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__lower-dashes { animation: la-panel-top-bottom-dashed-playful-lower-dashes 1.43s both; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__fx-joined, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__fx-joined { animation: la-panel-top-bottom-dashed-playful-joined 1.43s both; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__fx-page, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__fx-page { animation: la-panel-top-bottom-dashed-playful-page 1.43s both; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__fx-strip-t, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__fx-strip-t { animation: la-panel-top-bottom-dashed-playful-strip-t 1.43s both; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__fx-strip-b, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__fx-strip-b { animation: la-panel-top-bottom-dashed-playful-strip-b 1.43s both; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__fx-scissors, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__fx-scissors { animation: la-panel-top-bottom-dashed-playful-scissors 1.43s both; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__fx-scissors-a, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__fx-scissors-a { animation: la-panel-top-bottom-dashed-playful-scissors-a 1.43s both; }
.la-panel-top-bottom-dashed-playful:hover .la-panel-top-bottom-dashed-playful__fx-scissors-b, .la-panel-top-bottom-dashed-playful.la-on .la-panel-top-bottom-dashed-playful__fx-scissors-b { animation: la-panel-top-bottom-dashed-playful-scissors-b 1.43s both; }
@keyframes la-panel-top-bottom-dashed-playful-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27.97% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-panel-top-bottom-dashed-playful-lower-dashes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  54.55% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-panel-top-bottom-dashed-playful-joined {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.97% { opacity: 1; animation-timing-function: steps(1, end); }
  54.55%, 100% { opacity: 0; }
}
@keyframes la-panel-top-bottom-dashed-playful-page {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.55% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-panel-top-bottom-dashed-playful-strip-t {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  27.97% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.96%, 79.02% { opacity: 1; transform: translate(.6px, -3.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  99%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-top-bottom-dashed-playful-strip-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  54.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.53%, 79.02% { opacity: 1; transform: translate(.6px, 3.4px) rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  99%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-top-bottom-dashed-playful-scissors {
  0% { opacity: 0; transform: translate(-4.76px, 9px) rotate(-90deg); animation-timing-function: steps(1, end); }
  2.8% { opacity: 1; transform: translate(-4.76px, 9px) rotate(-90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.39% { opacity: 1; transform: translate(-2.6px, 9px) rotate(-90deg); animation-timing-function: linear; }
  27.97% { opacity: 1; transform: translate(15.4px, 9px) rotate(-90deg); animation-timing-function: steps(1, end); }
  31.47% { opacity: 1; transform: translate(-4.76px, 15px) rotate(-90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.97% { opacity: 1; transform: translate(-2.6px, 15px) rotate(-90deg); animation-timing-function: linear; }
  54.55% { opacity: 1; transform: translate(15.4px, 15px) rotate(-90deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.84% { opacity: 1; transform: translate(17.56px, 15px) rotate(-90deg); animation-timing-function: steps(1, end); }
  60.91%, 100% { opacity: 0; transform: translate(17.56px, 15px) rotate(-90deg); }
}
@keyframes la-panel-top-bottom-dashed-playful-scissors-a {
  0%, 8.39% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.78% { opacity: 1; transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.57%, 34.9% { opacity: 1; transform: rotate(3deg); animation-timing-function: steps(1, end); }
  34.97% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.35% { opacity: 1; transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.76% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.14%, 100% { opacity: 1; transform: rotate(3deg); }
}
@keyframes la-panel-top-bottom-dashed-playful-scissors-b {
  0%, 8.39% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.78% { opacity: 1; transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.57%, 34.9% { opacity: 1; transform: rotate(-3deg); animation-timing-function: steps(1, end); }
  34.97% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.35% { opacity: 1; transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.76% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.14%, 100% { opacity: 1; transform: rotate(-3deg); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__whole, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__lower-dashes, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-joined, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-page, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-strip-t, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-strip-b, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-scissors, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-scissors-a, .la-panel-top-bottom-dashed-playful .la-panel-top-bottom-dashed-playful__fx-scissors-b { animation: none !important; } }
`

export function PanelTopBottomDashedPlayfulIcon({ size = 24, animate, className, ...props }: PanelTopBottomDashedPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-panel-top-bottom-dashed-playful-halo-${uid}`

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
      className={`la-panel-top-bottom-dashed-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <g className="la-panel-top-bottom-dashed-playful__fx-scissors" stroke="black" strokeWidth={4}>
            <g className="la-panel-top-bottom-dashed-playful__fx-scissors-a">
              <path className="la-panel-top-bottom-dashed-playful__fx-scissors-part" d="M0 5.4V0L1.1-2.6" />
              <circle className="la-panel-top-bottom-dashed-playful__fx-scissors-part" cx="2" cy="-4.2" r="1.7" />
            </g>
            <g className="la-panel-top-bottom-dashed-playful__fx-scissors-b">
              <path className="la-panel-top-bottom-dashed-playful__fx-scissors-part" d="M0 5.4V0L-1.1-2.6" />
              <circle className="la-panel-top-bottom-dashed-playful__fx-scissors-part" cx="-2" cy="-4.2" r="1.7" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-panel-top-bottom-dashed-playful__lower-dashes">
          <path d="M14 15h1" />
          <path d="M19 15h2" />
          <path d="M3 15h2" />
          <path d="M9 15h1" />
        </g>
        <g className="la-panel-top-bottom-dashed-playful__whole">
          <path d="M14 9h1" />
          <path d="M19 9h2" />
          <path d="M3 9h2" />
          <path d="M9 9h1" />
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </g>
        <path className="la-panel-top-bottom-dashed-playful__fx-joined" d="M3 9v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9z" />
        <path className="la-panel-top-bottom-dashed-playful__fx-page" d="M3 9h18v6H3z" />
        <path className="la-panel-top-bottom-dashed-playful__fx-strip-t" fill="currentColor" d="M3 9V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4z" />
        <path className="la-panel-top-bottom-dashed-playful__fx-strip-b" fill="currentColor" d="M3 15h18v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </g>
      <g className="la-panel-top-bottom-dashed-playful__fx-scissors" strokeWidth={1.7}>
        <g className="la-panel-top-bottom-dashed-playful__fx-scissors-a">
          <path className="la-panel-top-bottom-dashed-playful__fx-scissors-part" d="M0 5.4V0L1.1-2.6" />
          <circle className="la-panel-top-bottom-dashed-playful__fx-scissors-part" cx="2" cy="-4.2" r="1.7" />
        </g>
        <g className="la-panel-top-bottom-dashed-playful__fx-scissors-b">
          <path className="la-panel-top-bottom-dashed-playful__fx-scissors-part" d="M0 5.4V0L-1.1-2.6" />
          <circle className="la-panel-top-bottom-dashed-playful__fx-scissors-part" cx="-2" cy="-4.2" r="1.7" />
        </g>
      </g>
    </svg>
  )
}

export default PanelTopBottomDashedPlayfulIcon
