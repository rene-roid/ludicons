import type { SVGProps } from 'react'

export interface SearchSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ask the smart one: the two sparkles dive into the glass, which closes round them, and light up as two big solid
// stars that twinkle, first one, then the other; then the glass opens and they pop back out to their corner.
const css = `
.la-search-sparkles .la-search-sparkles__fx-big { transform-box: view-box; transform-origin: 0px 0px; }
.la-search-sparkles .la-search-sparkles__fx-small { transform-box: view-box; transform-origin: 0px 0px; }
.la-search-sparkles .la-search-sparkles__fx-rim, .la-search-sparkles .la-search-sparkles__fx-big, .la-search-sparkles .la-search-sparkles__fx-small { opacity: 0; }
.la-search-sparkles:hover .la-search-sparkles__lens, .la-search-sparkles.la-on .la-search-sparkles__lens { animation: la-search-sparkles-lens 1.36s both; }
.la-search-sparkles:hover .la-search-sparkles__big, .la-search-sparkles.la-on .la-search-sparkles__big { animation: la-search-sparkles-big 1.36s both; }
.la-search-sparkles:hover .la-search-sparkles__small, .la-search-sparkles.la-on .la-search-sparkles__small { animation: la-search-sparkles-small 1.36s both; }
.la-search-sparkles:hover .la-search-sparkles__gone-big, .la-search-sparkles.la-on .la-search-sparkles__gone-big { animation: la-search-sparkles-gone-big 1.36s both; }
.la-search-sparkles:hover .la-search-sparkles__gone-small, .la-search-sparkles.la-on .la-search-sparkles__gone-small { animation: la-search-sparkles-gone-small 1.36s both; }
.la-search-sparkles:hover .la-search-sparkles__fx-big, .la-search-sparkles.la-on .la-search-sparkles__fx-big { animation: la-search-sparkles-show-big 1.36s both; }
.la-search-sparkles:hover .la-search-sparkles__fx-small, .la-search-sparkles.la-on .la-search-sparkles__fx-small { animation: la-search-sparkles-show-small 1.36s both; }
.la-search-sparkles:hover .la-search-sparkles__fx-rim, .la-search-sparkles.la-on .la-search-sparkles__fx-rim { animation: la-search-sparkles-show-rim 1.36s both; }
@keyframes la-search-sparkles-lens {
  0% { transform: none; animation-timing-function: linear; }
  14.706% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.647% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.471%, 100% { transform: none; }
}
@keyframes la-search-sparkles-big {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { transform: translate(-8px, 3.4px); animation-timing-function: linear; }
  74.265% { transform: translate(-8px, 3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.5%, 100% { transform: none; }
}
@keyframes la-search-sparkles-small {
  0% { transform: none; animation-timing-function: linear; }
  3.676% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.176% { transform: translate(-.2px, 4px); animation-timing-function: linear; }
  70.588% { transform: translate(-.2px, 4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.088%, 100% { transform: none; }
}
@keyframes la-search-sparkles-gone-big {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.5% { opacity: 0; animation-timing-function: steps(1, end); }
  74.265%, 100% { opacity: 1; }
}
@keyframes la-search-sparkles-gone-small {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16.176% { opacity: 0; animation-timing-function: steps(1, end); }
  70.588%, 100% { opacity: 1; }
}
@keyframes la-search-sparkles-show-big {
  0% { opacity: 0; transform: scale(.4) rotate(-45deg); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: scale(.4) rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.265% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.353% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.235% { opacity: 1; transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.059% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.941% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.824% { opacity: 1; transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.647% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.647% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.265% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  74.338%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-sparkles-show-small {
  0% { opacity: 0; transform: scale(.4) rotate(-45deg); animation-timing-function: steps(1, end); }
  16.176% { opacity: 1; transform: scale(.4) rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.941% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.647% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.529% { opacity: 1; transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.353% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.971% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.588% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  70.662%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-sparkles-show-rim {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  9.559% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.324% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  63.235% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.529% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  73.603%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-search-sparkles .la-search-sparkles__lens, .la-search-sparkles .la-search-sparkles__big, .la-search-sparkles .la-search-sparkles__small, .la-search-sparkles .la-search-sparkles__gone-big, .la-search-sparkles .la-search-sparkles__gone-small, .la-search-sparkles .la-search-sparkles__fx-big, .la-search-sparkles .la-search-sparkles__fx-small, .la-search-sparkles .la-search-sparkles__fx-rim { animation: none !important; } }
`

export function SearchSparklesIcon({ size = 24, animate, className, ...props }: SearchSparklesIconProps) {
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
      className={`la-search-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-search-sparkles__lens">
        <path d="M18.419 14A8 8 0 1 1 10 3.062" />
        <path className="la-search-sparkles__fx-rim" pathLength={1} d="M10 3.062A8 8 0 0 1 18.419 14" />
        <path d="m21 21-4.34-4.34" />
      </g>
      <g className="la-search-sparkles__gone-small">
        <g className="la-search-sparkles__small">
          <path d="M14 3h2" />
          <path d="M15 2v2" />
        </g>
      </g>
      <g className="la-search-sparkles__gone-big">
        <g className="la-search-sparkles__big">
          <path d="M19 6v4" />
          <path d="M21 8h-4" />
        </g>
      </g>
      <g transform="translate(9.8 12.2) scale(5)" fill="currentColor" stroke="none">
        <path className="la-search-sparkles__fx-big" d="M0-1C.13-.3.3-.13 1 0 .3.13.13.3 0 1-.13.3-.3.13-1 0-.3-.13-.13-.3 0-1z" />
      </g>
      <g transform="translate(14.3 7.7) scale(2.9)" fill="currentColor" stroke="none">
        <path className="la-search-sparkles__fx-small" d="M0-1C.13-.3.3-.13 1 0 .3.13.13.3 0 1-.13.3-.3.13-1 0-.3-.13-.13-.3 0-1z" />
      </g>
    </svg>
  )
}

export default SearchSparklesIcon
