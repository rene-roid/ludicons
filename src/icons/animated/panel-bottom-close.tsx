import type { SVGProps } from 'react'

export interface PanelBottomCloseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse button: the chevron winds back and shoves the panel shut down into the wall, the frame jolts, and the
// button flips over to "open", glides the panel back out and flips back.
const css = `
.la-panel-bottom-close__fx-arm-a, .la-panel-bottom-close__fx-arm-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-panel-bottom-close:hover .la-panel-bottom-close__body, .la-panel-bottom-close.la-on .la-panel-bottom-close__body { animation: la-panel-bottom-close-jolt 1.2s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__edge, .la-panel-bottom-close.la-on .la-panel-bottom-close__edge { animation: la-panel-bottom-close-edge 1.2s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__push, .la-panel-bottom-close.la-on .la-panel-bottom-close__push { animation: la-panel-bottom-close-push 1.2s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__chevron, .la-panel-bottom-close.la-on .la-panel-bottom-close__chevron { animation: la-panel-bottom-close-swap 1.2s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__fx-arm-a, .la-panel-bottom-close.la-on .la-panel-bottom-close__fx-arm-a { animation: la-panel-bottom-close-flip-a 1.2s both, la-panel-bottom-close-show 1.2s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__fx-arm-b, .la-panel-bottom-close.la-on .la-panel-bottom-close__fx-arm-b { animation: la-panel-bottom-close-flip-b 1.2s both, la-panel-bottom-close-show 1.2s both; }
@keyframes la-panel-bottom-close-jolt {
  0%, 27% { transform: none; animation-timing-function: steps(1, end); }
  27.1% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  31% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  35%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-edge {
  0% { transform: none; animation-timing-function: ease-out; }
  13% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: translateY(2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  27.1% { transform: translateY(2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  52% { transform: translateY(2.8px); opacity: 1; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 100% { transform: none; opacity: 1; }
}
@keyframes la-panel-bottom-close-push {
  0% { transform: none; animation-timing-function: ease-out; }
  13% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 51% { transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-flip-a {
  0%, 38% { transform: none; animation-timing-function: ease-in-out; }
  48%, 76% { transform: rotate(-90deg); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-flip-b {
  0%, 38% { transform: none; animation-timing-function: ease-in-out; }
  48%, 76% { transform: rotate(90deg); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-swap {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-panel-bottom-close-show {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-bottom-close .la-panel-bottom-close__body, .la-panel-bottom-close .la-panel-bottom-close__edge, .la-panel-bottom-close .la-panel-bottom-close__push, .la-panel-bottom-close .la-panel-bottom-close__chevron, .la-panel-bottom-close .la-panel-bottom-close__fx-arm-a, .la-panel-bottom-close .la-panel-bottom-close__fx-arm-b { animation: none !important; } }
`

export function PanelBottomCloseIcon({ size = 24, animate, className, ...props }: PanelBottomCloseIconProps) {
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
      className={`la-panel-bottom-close${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-panel-bottom-close__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-bottom-close__edge" d="M3 15h18" />
        <g className="la-panel-bottom-close__push">
          <path className="la-panel-bottom-close__chevron" d="m15 8-3 3-3-3" />
          {/* the chevron's two arms, turned about their middles to flip it */}
          <path className="la-panel-bottom-close__fx-arm-a" d="M12 11 9 8" />
          <path className="la-panel-bottom-close__fx-arm-b" d="M12 11 15 8" />
        </g>
      </g>
    </svg>
  )
}

export default PanelBottomCloseIcon
