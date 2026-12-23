import type { SVGProps } from 'react'

export interface PanelTopCloseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse button: the chevron winds back and shoves the panel shut up into the wall, the frame jolts, and the
// button flips over to "open", glides the panel back out and flips back.
const css = `
.la-panel-top-close__fx-arm-a, .la-panel-top-close__fx-arm-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-panel-top-close:hover .la-panel-top-close__body, .la-panel-top-close.la-on .la-panel-top-close__body { animation: la-panel-top-close-jolt 1.2s both; }
.la-panel-top-close:hover .la-panel-top-close__edge, .la-panel-top-close.la-on .la-panel-top-close__edge { animation: la-panel-top-close-edge 1.2s both; }
.la-panel-top-close:hover .la-panel-top-close__push, .la-panel-top-close.la-on .la-panel-top-close__push { animation: la-panel-top-close-push 1.2s both; }
.la-panel-top-close:hover .la-panel-top-close__chevron, .la-panel-top-close.la-on .la-panel-top-close__chevron { animation: la-panel-top-close-swap 1.2s both; }
.la-panel-top-close:hover .la-panel-top-close__fx-arm-a, .la-panel-top-close.la-on .la-panel-top-close__fx-arm-a { animation: la-panel-top-close-flip-a 1.2s both, la-panel-top-close-show 1.2s both; }
.la-panel-top-close:hover .la-panel-top-close__fx-arm-b, .la-panel-top-close.la-on .la-panel-top-close__fx-arm-b { animation: la-panel-top-close-flip-b 1.2s both, la-panel-top-close-show 1.2s both; }
@keyframes la-panel-top-close-jolt {
  0%, 27% { transform: none; animation-timing-function: steps(1, end); }
  27.1% { transform: translateY(-2px); animation-timing-function: steps(1, end); }
  31% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  35%, 100% { transform: none; }
}
@keyframes la-panel-top-close-edge {
  0% { transform: none; animation-timing-function: ease-out; }
  13% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: translateY(-2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  27.1% { transform: translateY(-2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  52% { transform: translateY(-2.8px); opacity: 1; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 100% { transform: none; opacity: 1; }
}
@keyframes la-panel-top-close-push {
  0% { transform: none; animation-timing-function: ease-out; }
  13% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 51% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-panel-top-close-flip-a {
  0%, 38% { transform: none; animation-timing-function: ease-in-out; }
  48%, 76% { transform: rotate(90deg); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-panel-top-close-flip-b {
  0%, 38% { transform: none; animation-timing-function: ease-in-out; }
  48%, 76% { transform: rotate(-90deg); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-panel-top-close-swap {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-panel-top-close-show {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-top-close .la-panel-top-close__body, .la-panel-top-close .la-panel-top-close__edge, .la-panel-top-close .la-panel-top-close__push, .la-panel-top-close .la-panel-top-close__chevron, .la-panel-top-close .la-panel-top-close__fx-arm-a, .la-panel-top-close .la-panel-top-close__fx-arm-b { animation: none !important; } }
`

export function PanelTopCloseIcon({ size = 24, animate, className, ...props }: PanelTopCloseIconProps) {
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
      className={`la-panel-top-close${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-panel-top-close__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-top-close__edge" d="M3 9h18" />
        <g className="la-panel-top-close__push">
          <path className="la-panel-top-close__chevron" d="m9 16 3-3 3 3" />
          {/* the chevron's two arms, turned about their middles to flip it */}
          <path className="la-panel-top-close__fx-arm-a" d="M12 13 9 16" />
          <path className="la-panel-top-close__fx-arm-b" d="M12 13 15 16" />
        </g>
      </g>
    </svg>
  )
}

export default PanelTopCloseIcon
