import type { SVGProps } from 'react'

export interface SquareDashedSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching the selection: the lens sets off from its corner, sweeps one smooth loop through the empty selection, up the
// right side, round the far corner and back along the bottom, tilting as it turns. While it is away the
// corner of the outline it was covering shows whole. The loop is sampled from an ellipse along the diagonal.
const css = `
.la-square-dashed-search .la-square-dashed-search__lens { transform-box: view-box; transform-origin: 17px 17px; }
.la-square-dashed-search .la-square-dashed-search__fx-corner { opacity: 0; }
.la-square-dashed-search:hover .la-square-dashed-search__lens, .la-square-dashed-search.la-on .la-square-dashed-search__lens { animation: la-square-dashed-search-sweep 1.2s linear both; }
.la-square-dashed-search:hover .la-square-dashed-search__fx-corner, .la-square-dashed-search.la-on .la-square-dashed-search__fx-corner { animation: la-square-dashed-search-corner 1.2s steps(1, end) both; }
@keyframes la-square-dashed-search-sweep {
  0% { transform: none; }
  5.88% { transform: translate(0.09px, -0.11px) rotate(0.8deg); }
  11.75% { transform: translate(0.25px, -0.54px) rotate(3.2deg); }
  17.62% { transform: translate(0.18px, -1.45px) rotate(6.6deg); }
  23.5% { transform: translate(-0.50px, -2.97px) rotate(10.0deg); }
  29.38% { transform: translate(-1.98px, -4.93px) rotate(11.9deg); }
  35.25% { transform: translate(-4.12px, -6.84px) rotate(11.0deg); }
  41.12% { transform: translate(-6.33px, -7.97px) rotate(6.6deg); }
  47% { transform: translate(-7.80px, -7.80px) rotate(0.0deg); }
  52.88% { transform: translate(-7.97px, -6.33px) rotate(-6.6deg); }
  58.75% { transform: translate(-6.84px, -4.12px) rotate(-11.0deg); }
  64.62% { transform: translate(-4.93px, -1.98px) rotate(-11.9deg); }
  70.5% { transform: translate(-2.97px, -0.50px) rotate(-10.0deg); }
  76.38% { transform: translate(-1.45px, 0.18px) rotate(-6.6deg); }
  82.25% { transform: translate(-0.54px, 0.25px) rotate(-3.2deg); }
  88.12% { transform: translate(-0.11px, 0.09px) rotate(-0.8deg); }
  94%, 100% { transform: none; }
}
@keyframes la-square-dashed-search-corner {
  0% { opacity: 0; }
  35.25% { opacity: 1; }
  58.75%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-search .la-square-dashed-search__lens, .la-square-dashed-search .la-square-dashed-search__fx-corner { animation: none !important; } }
`

export function SquareDashedSearchIcon({ size = 24, animate, className, ...props }: SquareDashedSearchIconProps) {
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
      className={`la-square-dashed-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <path d="M5 21a2 2 0 0 1-2-2" />
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M9 21h1" />
      <path d="M9 3h1" />
      <path className="la-square-dashed-search__fx-corner" d="M21 14v1M21 19a2 2 0 0 1-2 2M14 21h1" />
      <g className="la-square-dashed-search__lens">
        <path d="m21 21-1.875-1.875" />
        <circle cx="17" cy="17" r="3" />
      </g>
    </svg>
  )
}

export default SquareDashedSearchIcon
