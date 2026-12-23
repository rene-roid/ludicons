import type { SVGProps } from 'react'

export interface PanelRightCloseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse button: the chevron winds back and shoves the panel shut right into the wall, the frame jolts, and the
// button flips over to "open", glides the panel back out and flips back.
const css = `
.la-panel-right-close__fx-arm-a, .la-panel-right-close__fx-arm-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-panel-right-close:hover .la-panel-right-close__body, .la-panel-right-close.la-on .la-panel-right-close__body { animation: la-panel-right-close-jolt 1.2s both; }
.la-panel-right-close:hover .la-panel-right-close__edge, .la-panel-right-close.la-on .la-panel-right-close__edge { animation: la-panel-right-close-edge 1.2s both; }
.la-panel-right-close:hover .la-panel-right-close__push, .la-panel-right-close.la-on .la-panel-right-close__push { animation: la-panel-right-close-push 1.2s both; }
.la-panel-right-close:hover .la-panel-right-close__chevron, .la-panel-right-close.la-on .la-panel-right-close__chevron { animation: la-panel-right-close-swap 1.2s both; }
.la-panel-right-close:hover .la-panel-right-close__fx-arm-a, .la-panel-right-close.la-on .la-panel-right-close__fx-arm-a { animation: la-panel-right-close-flip-a 1.2s both, la-panel-right-close-show 1.2s both; }
.la-panel-right-close:hover .la-panel-right-close__fx-arm-b, .la-panel-right-close.la-on .la-panel-right-close__fx-arm-b { animation: la-panel-right-close-flip-b 1.2s both, la-panel-right-close-show 1.2s both; }
@keyframes la-panel-right-close-jolt {
  0%, 27% { transform: none; animation-timing-function: steps(1, end); }
  27.1% { transform: translateX(2px); animation-timing-function: steps(1, end); }
  31% { transform: translateX(1px); animation-timing-function: steps(1, end); }
  35%, 100% { transform: none; }
}
@keyframes la-panel-right-close-edge {
  0% { transform: none; animation-timing-function: ease-out; }
  13% { transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: translateX(2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  27.1% { transform: translateX(2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  52% { transform: translateX(2.8px); opacity: 1; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 100% { transform: none; opacity: 1; }
}
@keyframes la-panel-right-close-push {
  0% { transform: none; animation-timing-function: ease-out; }
  13% { transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 51% { transform: translateX(5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-panel-right-close-flip-a {
  0%, 38% { transform: none; animation-timing-function: ease-in-out; }
  48%, 76% { transform: rotate(90deg); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-panel-right-close-flip-b {
  0%, 38% { transform: none; animation-timing-function: ease-in-out; }
  48%, 76% { transform: rotate(-90deg); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-panel-right-close-swap {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-panel-right-close-show {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-right-close .la-panel-right-close__body, .la-panel-right-close .la-panel-right-close__edge, .la-panel-right-close .la-panel-right-close__push, .la-panel-right-close .la-panel-right-close__chevron, .la-panel-right-close .la-panel-right-close__fx-arm-a, .la-panel-right-close .la-panel-right-close__fx-arm-b { animation: none !important; } }
`

export function PanelRightCloseIcon({ size = 24, animate, className, ...props }: PanelRightCloseIconProps) {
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
      className={`la-panel-right-close${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-panel-right-close__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-right-close__edge" d="M15 3v18" />
        <g className="la-panel-right-close__push">
          <path className="la-panel-right-close__chevron" d="m8 9 3 3-3 3" />
          {/* the chevron's two arms, turned about their middles to flip it */}
          <path className="la-panel-right-close__fx-arm-a" d="M11 12 8 9" />
          <path className="la-panel-right-close__fx-arm-b" d="M11 12 8 15" />
        </g>
      </g>
    </svg>
  )
}

export default PanelRightCloseIcon
