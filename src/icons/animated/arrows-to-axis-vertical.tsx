import { type SVGProps } from 'react'

export interface ArrowsToAxisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clap: the arrows wind back and slam into the axis from both sides, flattening it as impact lines burst out, then clap again softer and rebound to rest.
const css = `
.la-arrows-to-axis-vertical__arrow-a { transform-box: fill-box; transform-origin: 100% 50%; }
.la-arrows-to-axis-vertical__arrow-b { transform-box: fill-box; transform-origin: 0% 50%; }
.la-arrows-to-axis-vertical__axis { transform-box: fill-box; transform-origin: center; }
.la-arrows-to-axis-vertical__fx-pow { opacity: 0; }
.la-arrows-to-axis-vertical:hover .la-arrows-to-axis-vertical__arrow-a, .la-arrows-to-axis-vertical.la-on .la-arrows-to-axis-vertical__arrow-a { animation: la-arrows-to-axis-vertical-clap-a 1.1s both; }
.la-arrows-to-axis-vertical:hover .la-arrows-to-axis-vertical__arrow-b, .la-arrows-to-axis-vertical.la-on .la-arrows-to-axis-vertical__arrow-b { animation: la-arrows-to-axis-vertical-clap-b 1.1s both; }
.la-arrows-to-axis-vertical:hover .la-arrows-to-axis-vertical__axis, .la-arrows-to-axis-vertical.la-on .la-arrows-to-axis-vertical__axis { animation: la-arrows-to-axis-vertical-flatten 1.1s both; }
.la-arrows-to-axis-vertical:hover .la-arrows-to-axis-vertical__fx-pow, .la-arrows-to-axis-vertical.la-on .la-arrows-to-axis-vertical__fx-pow { animation: la-arrows-to-axis-vertical-pow .42s .3s ease-out both; }
@keyframes la-arrows-to-axis-vertical-clap-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateX(2px) scale(0.85, 1.1); animation-timing-function: ease-out; }
  38% { transform: translateX(-0.3px) scale(1.03, 0.98); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: translateX(1.6px) scale(0.9, 1.06); animation-timing-function: ease-out; }
  58% { transform: translateX(-0.2px); animation-timing-function: ease-in-out; }
  68% { transform: translateX(0.3px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-vertical-clap-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateX(0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateX(-2px) scale(0.85, 1.1); animation-timing-function: ease-out; }
  38% { transform: translateX(0.3px) scale(1.03, 0.98); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: translateX(-1.6px) scale(0.9, 1.06); animation-timing-function: ease-out; }
  58% { transform: translateX(0.2px); animation-timing-function: ease-in-out; }
  68% { transform: translateX(-0.3px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-vertical-flatten {
  0%, 27% { transform: none; animation-timing-function: ease-out; }
  29% { transform: scale(0.4, 1.03); animation-timing-function: ease-out; }
  36% { transform: scale(1.3, 0.99); animation-timing-function: ease-in-out; }
  44% { transform: scale(0.95, 1); animation-timing-function: ease-out; }
  49% { transform: scale(0.55, 1.02); animation-timing-function: ease-out; }
  56% { transform: scale(1.15, 1); animation-timing-function: ease-in-out; }
  66% { transform: scale(0.95, 1); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-vertical-pow {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-to-axis-vertical .la-arrows-to-axis-vertical__arrow-a, .la-arrows-to-axis-vertical .la-arrows-to-axis-vertical__arrow-b, .la-arrows-to-axis-vertical .la-arrows-to-axis-vertical__axis, .la-arrows-to-axis-vertical .la-arrows-to-axis-vertical__fx-pow { animation: none !important; } }
`

export function ArrowsToAxisVerticalIcon({ size = 24, animate, className, ...props }: ArrowsToAxisVerticalIconProps) {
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
      className={`la-arrows-to-axis-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-to-axis-vertical__fx-pow" pathLength={1} strokeWidth={1.5} d="M10.3 9.3L9.2 5.5" />
      <path className="la-arrows-to-axis-vertical__fx-pow" pathLength={1} strokeWidth={1.5} d="M10.3 14.7L9.2 18.5" />
      <path className="la-arrows-to-axis-vertical__fx-pow" pathLength={1} strokeWidth={1.5} d="M13.7 9.3L14.8 5.5" />
      <path className="la-arrows-to-axis-vertical__fx-pow" pathLength={1} strokeWidth={1.5} d="M13.7 14.7L14.8 18.5" />
      <path className="la-arrows-to-axis-vertical__axis" d="M12 22V2" />
      <g className="la-arrows-to-axis-vertical__arrow la-arrows-to-axis-vertical__arrow-a">
        <path d="M2 12h6" />
        <path d="m5 15 3-3-3-3" />
      </g>
      <g className="la-arrows-to-axis-vertical__arrow la-arrows-to-axis-vertical__arrow-b">
        <path d="M16 12h6" />
        <path d="m19 15-3-3 3-3" />
      </g>
    </svg>
  )
}

export default ArrowsToAxisVerticalIcon
