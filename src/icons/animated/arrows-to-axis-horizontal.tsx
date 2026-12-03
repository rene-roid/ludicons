import { type SVGProps } from 'react'

export interface ArrowsToAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clap: the arrows wind back and slam into the axis from both sides, flattening it as impact lines burst out, then clap again softer and rebound to rest.
const css = `
.la-arrows-to-axis-horizontal__arrow-a { transform-box: fill-box; transform-origin: 50% 100%; }
.la-arrows-to-axis-horizontal__arrow-b { transform-box: fill-box; transform-origin: 50% 0%; }
.la-arrows-to-axis-horizontal__axis { transform-box: fill-box; transform-origin: center; }
.la-arrows-to-axis-horizontal__fx-pow { opacity: 0; }
.la-arrows-to-axis-horizontal:hover .la-arrows-to-axis-horizontal__arrow-a, .la-arrows-to-axis-horizontal.la-on .la-arrows-to-axis-horizontal__arrow-a { animation: la-arrows-to-axis-horizontal-clap-a 1.1s both; }
.la-arrows-to-axis-horizontal:hover .la-arrows-to-axis-horizontal__arrow-b, .la-arrows-to-axis-horizontal.la-on .la-arrows-to-axis-horizontal__arrow-b { animation: la-arrows-to-axis-horizontal-clap-b 1.1s both; }
.la-arrows-to-axis-horizontal:hover .la-arrows-to-axis-horizontal__axis, .la-arrows-to-axis-horizontal.la-on .la-arrows-to-axis-horizontal__axis { animation: la-arrows-to-axis-horizontal-flatten 1.1s both; }
.la-arrows-to-axis-horizontal:hover .la-arrows-to-axis-horizontal__fx-pow, .la-arrows-to-axis-horizontal.la-on .la-arrows-to-axis-horizontal__fx-pow { animation: la-arrows-to-axis-horizontal-pow .42s .3s ease-out both; }
@keyframes la-arrows-to-axis-horizontal-clap-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateY(2px) scale(1.1, 0.85); animation-timing-function: ease-out; }
  38% { transform: translateY(-0.3px) scale(0.98, 1.03); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: translateY(1.6px) scale(1.06, 0.9); animation-timing-function: ease-out; }
  58% { transform: translateY(-0.2px); animation-timing-function: ease-in-out; }
  68% { transform: translateY(0.3px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-horizontal-clap-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateY(-2px) scale(1.1, 0.85); animation-timing-function: ease-out; }
  38% { transform: translateY(0.3px) scale(0.98, 1.03); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: translateY(-1.6px) scale(1.06, 0.9); animation-timing-function: ease-out; }
  58% { transform: translateY(0.2px); animation-timing-function: ease-in-out; }
  68% { transform: translateY(-0.3px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-horizontal-flatten {
  0%, 27% { transform: none; animation-timing-function: ease-out; }
  29% { transform: scale(1.03, 0.4); animation-timing-function: ease-out; }
  36% { transform: scale(0.99, 1.3); animation-timing-function: ease-in-out; }
  44% { transform: scale(1, 0.95); animation-timing-function: ease-out; }
  49% { transform: scale(1.02, 0.55); animation-timing-function: ease-out; }
  56% { transform: scale(1, 1.15); animation-timing-function: ease-in-out; }
  66% { transform: scale(1, 0.95); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-horizontal-pow {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-to-axis-horizontal .la-arrows-to-axis-horizontal__arrow-a, .la-arrows-to-axis-horizontal .la-arrows-to-axis-horizontal__arrow-b, .la-arrows-to-axis-horizontal .la-arrows-to-axis-horizontal__axis, .la-arrows-to-axis-horizontal .la-arrows-to-axis-horizontal__fx-pow { animation: none !important; } }
`

export function ArrowsToAxisHorizontalIcon({ size = 24, animate, className, ...props }: ArrowsToAxisHorizontalIconProps) {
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
      className={`la-arrows-to-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-to-axis-horizontal__fx-pow" pathLength={1} strokeWidth={1.5} d="M9.3 10.3L5.5 9.2" />
      <path className="la-arrows-to-axis-horizontal__fx-pow" pathLength={1} strokeWidth={1.5} d="M14.7 10.3L18.5 9.2" />
      <path className="la-arrows-to-axis-horizontal__fx-pow" pathLength={1} strokeWidth={1.5} d="M9.3 13.7L5.5 14.8" />
      <path className="la-arrows-to-axis-horizontal__fx-pow" pathLength={1} strokeWidth={1.5} d="M14.7 13.7L18.5 14.8" />
      <path className="la-arrows-to-axis-horizontal__axis" d="M22 12H2" />
      <g className="la-arrows-to-axis-horizontal__arrow la-arrows-to-axis-horizontal__arrow-a">
        <path d="M12 8V2" />
        <path d="m15 5-3 3-3-3" />
      </g>
      <g className="la-arrows-to-axis-horizontal__arrow la-arrows-to-axis-horizontal__arrow-b">
        <path d="M12 22v-6" />
        <path d="m15 19-3-3-3 3" />
      </g>
    </svg>
  )
}

export default ArrowsToAxisHorizontalIcon
