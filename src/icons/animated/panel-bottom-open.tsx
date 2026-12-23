import type { SVGProps } from 'react'

export interface PanelBottomOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Expand button: the chevron flips over and slips the panel shut, flips back, winds up against the wall and flings
// the panel open up, jolting the frame as it hits its stop.
const css = `
.la-panel-bottom-open__fx-arm-a, .la-panel-bottom-open__fx-arm-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-panel-bottom-open:hover .la-panel-bottom-open__body, .la-panel-bottom-open.la-on .la-panel-bottom-open__body { animation: la-panel-bottom-open-jolt 1.1s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__edge, .la-panel-bottom-open.la-on .la-panel-bottom-open__edge { animation: la-panel-bottom-open-edge 1.1s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__push, .la-panel-bottom-open.la-on .la-panel-bottom-open__push { animation: la-panel-bottom-open-push 1.1s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__chevron, .la-panel-bottom-open.la-on .la-panel-bottom-open__chevron { animation: la-panel-bottom-open-swap 1.1s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__fx-arm-a, .la-panel-bottom-open.la-on .la-panel-bottom-open__fx-arm-a { animation: la-panel-bottom-open-flip-a 1.1s both, la-panel-bottom-open-show 1.1s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__fx-arm-b, .la-panel-bottom-open.la-on .la-panel-bottom-open__fx-arm-b { animation: la-panel-bottom-open-flip-b 1.1s both, la-panel-bottom-open-show 1.1s both; }
@keyframes la-panel-bottom-open-jolt {
  0%, 74% { transform: none; animation-timing-function: steps(1, end); }
  74.1% { transform: translateY(-2px); animation-timing-function: steps(1, end); }
  78% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  82%, 100% { transform: none; }
}
@keyframes la-panel-bottom-open-edge {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  26% { transform: translateY(2.6px); opacity: 1; animation-timing-function: steps(1, end); }
  26.1% { transform: translateY(2.6px); opacity: 0; animation-timing-function: steps(1, end); }
  66.5% { transform: translateY(2.4px); opacity: 1; animation-timing-function: linear; }
  74%, 100% { transform: none; opacity: 1; }
}
@keyframes la-panel-bottom-open-push {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  29%, 50% { transform: translateY(5px); animation-timing-function: ease-out; }
  62% { transform: translateY(7px); animation-timing-function: cubic-bezier(.4, .2, .5, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-panel-bottom-open-flip-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11%, 44% { transform: rotate(90deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-panel-bottom-open-flip-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11%, 44% { transform: rotate(-90deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-panel-bottom-open-swap {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-panel-bottom-open-show {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-bottom-open .la-panel-bottom-open__body, .la-panel-bottom-open .la-panel-bottom-open__edge, .la-panel-bottom-open .la-panel-bottom-open__push, .la-panel-bottom-open .la-panel-bottom-open__chevron, .la-panel-bottom-open .la-panel-bottom-open__fx-arm-a, .la-panel-bottom-open .la-panel-bottom-open__fx-arm-b { animation: none !important; } }
`

export function PanelBottomOpenIcon({ size = 24, animate, className, ...props }: PanelBottomOpenIconProps) {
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
      className={`la-panel-bottom-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-panel-bottom-open__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-bottom-open__edge" d="M3 15h18" />
        <g className="la-panel-bottom-open__push">
          <path className="la-panel-bottom-open__chevron" d="m9 10 3-3 3 3" />
          {/* the chevron's two arms, turned about their middles to flip it */}
          <path className="la-panel-bottom-open__fx-arm-a" d="M12 7 9 10" />
          <path className="la-panel-bottom-open__fx-arm-b" d="M12 7 15 10" />
        </g>
      </g>
    </svg>
  )
}

export default PanelBottomOpenIcon
