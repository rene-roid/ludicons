import { type SVGProps } from 'react'

export interface ArrowsFromAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Like poles of two magnets: the arrows are forced in toward the axis, trembling against the push, until the axis zaps and flings them apart; they slam into the edges, squash and rebound to rest.
const css = `
.la-arrows-from-axis-horizontal__arrow-a { transform-box: fill-box; transform-origin: 50% 0%; }
.la-arrows-from-axis-horizontal__arrow-b { transform-box: fill-box; transform-origin: 50% 100%; }
.la-arrows-from-axis-horizontal__axis { transform-box: fill-box; transform-origin: center; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__arrow-a, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__arrow-a { animation: la-arrows-from-axis-horizontal-push-a 1.1s both; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__arrow-b, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__arrow-b { animation: la-arrows-from-axis-horizontal-push-b 1.1s both; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__axis, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__axis { animation: la-arrows-from-axis-horizontal-zap 1.1s both; }
@keyframes la-arrows-from-axis-horizontal-push-a {
  0% { transform: none; animation-timing-function: ease-out; }
  24% { transform: translateY(1.8px); animation-timing-function: ease-in-out; }
  25.3% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  26.6% { transform: translateY(1.9px); animation-timing-function: ease-in-out; }
  27.8% { transform: translateY(1.5px); animation-timing-function: ease-in-out; }
  29% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  32% { transform: translateY(0.2px) scale(0.88, 1.22); animation-timing-function: linear; }
  36% { transform: translateY(-0.8px) scale(1.16, 0.72); animation-timing-function: ease-out; }
  47% { transform: translateY(1px) scale(0.97, 1.05); animation-timing-function: ease-in-out; }
  57% { transform: translateY(-0.4px) scale(1.02, 0.95); animation-timing-function: ease-in-out; }
  67% { transform: translateY(0.3px); animation-timing-function: ease-in-out; }
  77%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-horizontal-push-b {
  0% { transform: none; animation-timing-function: ease-out; }
  24% { transform: translateY(-1.8px); animation-timing-function: ease-in-out; }
  25.3% { transform: translateY(-1.4px); animation-timing-function: ease-in-out; }
  26.6% { transform: translateY(-1.9px); animation-timing-function: ease-in-out; }
  27.8% { transform: translateY(-1.5px); animation-timing-function: ease-in-out; }
  29% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  32% { transform: translateY(-0.2px) scale(0.88, 1.22); animation-timing-function: linear; }
  36% { transform: translateY(0.8px) scale(1.16, 0.72); animation-timing-function: ease-out; }
  47% { transform: translateY(-1px) scale(0.97, 1.05); animation-timing-function: ease-in-out; }
  57% { transform: translateY(0.4px) scale(1.02, 0.95); animation-timing-function: ease-in-out; }
  67% { transform: translateY(-0.3px); animation-timing-function: ease-in-out; }
  77%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-horizontal-zap {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: scale(0.97, 1.25); animation-timing-function: ease-in-out; }
  26.5% { transform: scale(0.98, 1.1); animation-timing-function: ease-in-out; }
  29% { transform: scale(1.05, 1.7); animation-timing-function: ease-out; }
  36% { transform: scale(0.99, 0.8); animation-timing-function: ease-in-out; }
  44% { transform: scale(1.01, 1.15); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__arrow-a, .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__arrow-b, .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__axis { animation: none !important; } }
`

export function ArrowsFromAxisHorizontalIcon({ size = 24, animate, className, ...props }: ArrowsFromAxisHorizontalIconProps) {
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
      className={`la-arrows-from-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-from-axis-horizontal__axis" d="M22 12H2" />
      <g className="la-arrows-from-axis-horizontal__arrow la-arrows-from-axis-horizontal__arrow-a">
        <path d="M12 2v6" />
        <path d="m15 5-3-3-3 3" />
      </g>
      <g className="la-arrows-from-axis-horizontal__arrow la-arrows-from-axis-horizontal__arrow-b">
        <path d="M12 16v6" />
        <path d="m15 19-3 3-3-3" />
      </g>
    </svg>
  )
}

export default ArrowsFromAxisHorizontalIcon
