import { type SVGProps } from 'react'

export interface ArrowsFromAxisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Like poles of two magnets: the arrows are forced in toward the axis, trembling against the push, until the axis zaps and flings them apart; they slam into the edges, squash and rebound to rest.
const css = `
.la-arrows-from-axis-vertical__arrow-a { transform-box: fill-box; transform-origin: 0% 50%; }
.la-arrows-from-axis-vertical__arrow-b { transform-box: fill-box; transform-origin: 100% 50%; }
.la-arrows-from-axis-vertical__axis { transform-box: fill-box; transform-origin: center; }
.la-arrows-from-axis-vertical:hover .la-arrows-from-axis-vertical__arrow-a, .la-arrows-from-axis-vertical.la-on .la-arrows-from-axis-vertical__arrow-a { animation: la-arrows-from-axis-vertical-push-a 1.1s both; }
.la-arrows-from-axis-vertical:hover .la-arrows-from-axis-vertical__arrow-b, .la-arrows-from-axis-vertical.la-on .la-arrows-from-axis-vertical__arrow-b { animation: la-arrows-from-axis-vertical-push-b 1.1s both; }
.la-arrows-from-axis-vertical:hover .la-arrows-from-axis-vertical__axis, .la-arrows-from-axis-vertical.la-on .la-arrows-from-axis-vertical__axis { animation: la-arrows-from-axis-vertical-zap 1.1s both; }
@keyframes la-arrows-from-axis-vertical-push-a {
  0% { transform: none; animation-timing-function: ease-out; }
  24% { transform: translateX(1.8px); animation-timing-function: ease-in-out; }
  25.3% { transform: translateX(1.4px); animation-timing-function: ease-in-out; }
  26.6% { transform: translateX(1.9px); animation-timing-function: ease-in-out; }
  27.8% { transform: translateX(1.5px); animation-timing-function: ease-in-out; }
  29% { transform: translateX(1.8px); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  32% { transform: translateX(0.2px) scale(1.22, 0.88); animation-timing-function: linear; }
  36% { transform: translateX(-0.8px) scale(0.72, 1.16); animation-timing-function: ease-out; }
  47% { transform: translateX(1px) scale(1.05, 0.97); animation-timing-function: ease-in-out; }
  57% { transform: translateX(-0.4px) scale(0.95, 1.02); animation-timing-function: ease-in-out; }
  67% { transform: translateX(0.3px); animation-timing-function: ease-in-out; }
  77%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-vertical-push-b {
  0% { transform: none; animation-timing-function: ease-out; }
  24% { transform: translateX(-1.8px); animation-timing-function: ease-in-out; }
  25.3% { transform: translateX(-1.4px); animation-timing-function: ease-in-out; }
  26.6% { transform: translateX(-1.9px); animation-timing-function: ease-in-out; }
  27.8% { transform: translateX(-1.5px); animation-timing-function: ease-in-out; }
  29% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  32% { transform: translateX(-0.2px) scale(1.22, 0.88); animation-timing-function: linear; }
  36% { transform: translateX(0.8px) scale(0.72, 1.16); animation-timing-function: ease-out; }
  47% { transform: translateX(-1px) scale(1.05, 0.97); animation-timing-function: ease-in-out; }
  57% { transform: translateX(0.4px) scale(0.95, 1.02); animation-timing-function: ease-in-out; }
  67% { transform: translateX(-0.3px); animation-timing-function: ease-in-out; }
  77%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-vertical-zap {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: scale(1.25, 0.97); animation-timing-function: ease-in-out; }
  26.5% { transform: scale(1.1, 0.98); animation-timing-function: ease-in-out; }
  29% { transform: scale(1.7, 1.05); animation-timing-function: ease-out; }
  36% { transform: scale(0.8, 0.99); animation-timing-function: ease-in-out; }
  44% { transform: scale(1.15, 1.01); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-from-axis-vertical .la-arrows-from-axis-vertical__arrow-a, .la-arrows-from-axis-vertical .la-arrows-from-axis-vertical__arrow-b, .la-arrows-from-axis-vertical .la-arrows-from-axis-vertical__axis { animation: none !important; } }
`

export function ArrowsFromAxisVerticalIcon({ size = 24, animate, className, ...props }: ArrowsFromAxisVerticalIconProps) {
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
      className={`la-arrows-from-axis-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-from-axis-vertical__axis" d="M12 22V2" />
      <g className="la-arrows-from-axis-vertical__arrow la-arrows-from-axis-vertical__arrow-a">
        <path d="M8 12H2" />
        <path d="m5 15-3-3 3-3" />
      </g>
      <g className="la-arrows-from-axis-vertical__arrow la-arrows-from-axis-vertical__arrow-b">
        <path d="M22 12h-6" />
        <path d="m19 15 3-3-3-3" />
      </g>
    </svg>
  )
}

export default ArrowsFromAxisVerticalIcon
