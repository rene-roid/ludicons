import { type SVGProps, useId } from 'react'

export interface PanelRightDashedPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut along the dotted line: a pair of scissors comes in and snips its way along the dashes, three bites, right through to the other edge,
// and the panel comes off, a loose strip in solid black, and falls away to the side; then it is slipped back in and the line is dashed again.
// Two stand-in pieces take over from the frame once it is cut. Scissors and strip leave the frame on purpose.
const css = `
.la-panel-right-dashed-playful { overflow: visible; }
.la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-rest, .la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-strip-ink { opacity: 0; }
.la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-strip { opacity: 0; transform-box: view-box; transform-origin: 18px 20px; }
.la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-scissors { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-scissors-a, .la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-scissors-b { transform-box: view-box; transform-origin: 0px 0px; opacity: 0; }
.la-panel-right-dashed-playful:hover .la-panel-right-dashed-playful__whole, .la-panel-right-dashed-playful.la-on .la-panel-right-dashed-playful__whole { animation: la-panel-right-dashed-playful-whole 1.3s both; }
.la-panel-right-dashed-playful:hover .la-panel-right-dashed-playful__fx-rest, .la-panel-right-dashed-playful.la-on .la-panel-right-dashed-playful__fx-rest { animation: la-panel-right-dashed-playful-rest 1.3s both; }
.la-panel-right-dashed-playful:hover .la-panel-right-dashed-playful__fx-strip, .la-panel-right-dashed-playful.la-on .la-panel-right-dashed-playful__fx-strip { animation: la-panel-right-dashed-playful-strip 1.3s both; }
.la-panel-right-dashed-playful:hover .la-panel-right-dashed-playful__fx-strip-ink, .la-panel-right-dashed-playful.la-on .la-panel-right-dashed-playful__fx-strip-ink { animation: la-panel-right-dashed-playful-strip-ink 1.3s both; }
.la-panel-right-dashed-playful:hover .la-panel-right-dashed-playful__fx-scissors, .la-panel-right-dashed-playful.la-on .la-panel-right-dashed-playful__fx-scissors { animation: la-panel-right-dashed-playful-scissors 1.3s both; }
.la-panel-right-dashed-playful:hover .la-panel-right-dashed-playful__fx-scissors-a, .la-panel-right-dashed-playful.la-on .la-panel-right-dashed-playful__fx-scissors-a { animation: la-panel-right-dashed-playful-scissors-a 1.3s both; }
.la-panel-right-dashed-playful:hover .la-panel-right-dashed-playful__fx-scissors-b, .la-panel-right-dashed-playful.la-on .la-panel-right-dashed-playful__fx-scissors-b { animation: la-panel-right-dashed-playful-scissors-b 1.3s both; }
@keyframes la-panel-right-dashed-playful-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43.08% { opacity: 0; animation-timing-function: steps(1, end); }
  92.31%, 100% { opacity: 1; }
}
@keyframes la-panel-right-dashed-playful-rest {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; animation-timing-function: steps(1, end); }
  92.31%, 100% { opacity: 0; }
}
@keyframes la-panel-right-dashed-playful-strip {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.46%, 73.85% { opacity: 1; transform: translate(3.4px, .8px) rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.54% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.31%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-right-dashed-playful-strip-ink {
  0% { opacity: 1; fill: currentColor; animation-timing-function: linear; }
  74% { opacity: 1; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  91%, 100% { opacity: 1; fill: transparent; }
}
@keyframes la-panel-right-dashed-playful-scissors {
  0% { opacity: 0; transform: translate(15px, -4.76px); animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: translate(15px, -4.76px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { opacity: 1; transform: translate(15px, -2.6px); animation-timing-function: linear; }
  43.08% { opacity: 1; transform: translate(15px, 15.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: translate(15px, 17.56px); animation-timing-function: steps(1, end); }
  50.08%, 100% { opacity: 0; transform: translate(15px, 17.56px); }
}
@keyframes la-panel-right-dashed-playful-scissors-a {
  0%, 10% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.06% { opacity: 1; transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.03% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.09% { opacity: 1; transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.05% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.12%, 100% { opacity: 1; transform: rotate(3deg); }
}
@keyframes la-panel-right-dashed-playful-scissors-b {
  0%, 10% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.06% { opacity: 1; transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.03% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.09% { opacity: 1; transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.05% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.12%, 100% { opacity: 1; transform: rotate(-3deg); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-right-dashed-playful .la-panel-right-dashed-playful__whole, .la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-rest, .la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-strip, .la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-strip-ink, .la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-scissors, .la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-scissors-a, .la-panel-right-dashed-playful .la-panel-right-dashed-playful__fx-scissors-b { animation: none !important; } }
`

export function PanelRightDashedPlayfulIcon({ size = 24, animate, className, ...props }: PanelRightDashedPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-panel-right-dashed-playful-halo-${uid}`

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
      className={`la-panel-right-dashed-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <g className="la-panel-right-dashed-playful__fx-scissors" stroke="black" strokeWidth={4}>
            <g className="la-panel-right-dashed-playful__fx-scissors-a">
              <path className="la-panel-right-dashed-playful__fx-scissors-part" d="M0 5.4V0L1.1-2.6" />
              <circle className="la-panel-right-dashed-playful__fx-scissors-part" cx="2" cy="-4.2" r="1.7" />
            </g>
            <g className="la-panel-right-dashed-playful__fx-scissors-b">
              <path className="la-panel-right-dashed-playful__fx-scissors-part" d="M0 5.4V0L-1.1-2.6" />
              <circle className="la-panel-right-dashed-playful__fx-scissors-part" cx="-2" cy="-4.2" r="1.7" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-panel-right-dashed-playful__whole">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M15 14v1" />
          <path d="M15 19v2" />
          <path d="M15 3v2" />
          <path d="M15 9v1" />
        </g>
        <path className="la-panel-right-dashed-playful__fx-rest" d="M15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10z" />
        <g className="la-panel-right-dashed-playful__fx-strip">
          <path className="la-panel-right-dashed-playful__fx-strip-ink" d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4z" />
        </g>
      </g>
      <g className="la-panel-right-dashed-playful__fx-scissors" strokeWidth={1.7}>
        <g className="la-panel-right-dashed-playful__fx-scissors-a">
          <path className="la-panel-right-dashed-playful__fx-scissors-part" d="M0 5.4V0L1.1-2.6" />
          <circle className="la-panel-right-dashed-playful__fx-scissors-part" cx="2" cy="-4.2" r="1.7" />
        </g>
        <g className="la-panel-right-dashed-playful__fx-scissors-b">
          <path className="la-panel-right-dashed-playful__fx-scissors-part" d="M0 5.4V0L-1.1-2.6" />
          <circle className="la-panel-right-dashed-playful__fx-scissors-part" cx="-2" cy="-4.2" r="1.7" />
        </g>
      </g>
    </svg>
  )
}

export default PanelRightDashedPlayfulIcon
