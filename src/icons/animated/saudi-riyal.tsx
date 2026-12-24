import { type SVGProps } from 'react'

export interface SaudiRiyalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: its two slanted bars are pulled out and both tall strokes run off, and right behind
// themselves are written again in bold, one after the other, and the bars slash across them.
const css = `
.la-saudi-riyal:hover .la-saudi-riyal__sign, .la-saudi-riyal.la-on .la-saudi-riyal__sign { animation: la-saudi-riyal-weight 0.9s both; }
.la-saudi-riyal:hover .la-saudi-riyal__left, .la-saudi-riyal.la-on .la-saudi-riyal__left { animation: la-saudi-riyal-left 0.9s both; }
.la-saudi-riyal:hover .la-saudi-riyal__right, .la-saudi-riyal.la-on .la-saudi-riyal__right { animation: la-saudi-riyal-right 0.9s both; }
.la-saudi-riyal:hover .la-saudi-riyal__long, .la-saudi-riyal.la-on .la-saudi-riyal__long { animation: la-saudi-riyal-long 0.9s both; }
.la-saudi-riyal:hover .la-saudi-riyal__short, .la-saudi-riyal.la-on .la-saudi-riyal__short { animation: la-saudi-riyal-short 0.9s both; }
@keyframes la-saudi-riyal-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 81.11% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-saudi-riyal-left {
  0%, 4.44% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  47.78% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  48.33%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-saudi-riyal-right {
  0%, 13.33% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  56.67% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  57.22%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-saudi-riyal-long {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.22% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  12.33% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  51.11% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  64.44%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-saudi-riyal-short {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  15.67% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  63.33% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  74.44%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-saudi-riyal .la-saudi-riyal__sign, .la-saudi-riyal .la-saudi-riyal__left, .la-saudi-riyal .la-saudi-riyal__right, .la-saudi-riyal .la-saudi-riyal__long, .la-saudi-riyal .la-saudi-riyal__short { animation: none !important; } }
`

export function SaudiRiyalIcon({ size = 24, animate, className, ...props }: SaudiRiyalIconProps) {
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
      className={`la-saudi-riyal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-saudi-riyal__sign">
        <path className="la-saudi-riyal__left" pathLength={1} d="M10 2.977v13.19a2 2 0 0 1-1.23 1.846L4 19.999" />
        <path className="la-saudi-riyal__right" pathLength={1} d="M14 4v9.523a1 1 0 0 0 1.371.928L19 13" />
        <path className="la-saudi-riyal__short" pathLength={1} d="m19 18-5 2" />
        <path className="la-saudi-riyal__long" pathLength={1} d="M19 8 4 14" />
      </g>
    </svg>
  )
}

export default SaudiRiyalIcon
