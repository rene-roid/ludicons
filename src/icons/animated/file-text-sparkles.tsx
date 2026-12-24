import type { SVGProps } from 'react'

export interface FileTextSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rewritten by magic: the sparkle swallows the text line by line, swelling into a fatter star with each one, leaps
// into the middle of the empty page and shines there, huge; then it goes back to its corner and the text is written out again, clean.
const css = `
.la-file-text-sparkles__line-1, .la-file-text-sparkles__line-2, .la-file-text-sparkles__line-3 { transform-box: fill-box; transform-origin: center; }
.la-file-text-sparkles__fx-star { transform-box: view-box; transform-origin: 18px 19.6px; }
.la-file-text-sparkles__small { transform-box: view-box; transform-origin: 21px 14px; }
.la-file-text-sparkles__fx-star { opacity: 0; }
.la-file-text-sparkles:hover .la-file-text-sparkles__line-1, .la-file-text-sparkles.la-on .la-file-text-sparkles__line-1 { animation: la-file-text-sparkles-line-1 1.25s both; }
.la-file-text-sparkles:hover .la-file-text-sparkles__line-2, .la-file-text-sparkles.la-on .la-file-text-sparkles__line-2 { animation: la-file-text-sparkles-line-2 1.25s both; }
.la-file-text-sparkles:hover .la-file-text-sparkles__line-3, .la-file-text-sparkles.la-on .la-file-text-sparkles__line-3 { animation: la-file-text-sparkles-line-3 1.25s both; }
.la-file-text-sparkles:hover .la-file-text-sparkles__plus, .la-file-text-sparkles.la-on .la-file-text-sparkles__plus { animation: la-file-text-sparkles-plus 1.25s both; }
.la-file-text-sparkles:hover .la-file-text-sparkles__small, .la-file-text-sparkles.la-on .la-file-text-sparkles__small { animation: la-file-text-sparkles-small 1.25s both; }
.la-file-text-sparkles:hover .la-file-text-sparkles__fx-star, .la-file-text-sparkles.la-on .la-file-text-sparkles__fx-star { animation: la-file-text-sparkles-star 1.25s both; }
@keyframes la-file-text-sparkles-line-3 {
  0%, 6% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  14% { transform: translate(2.5px, 2px) scale(.3); opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.1%, 79% { transform: none; opacity: 0; stroke-dasharray: .2 2; stroke-dashoffset: -0.84; animation-timing-function: steps(1, end); }
  79.1% { transform: none; opacity: 1; stroke-dasharray: .2 2; stroke-dashoffset: -0.84; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91%, 100% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-text-sparkles-line-2 {
  0%, 14% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  22% { transform: translate(1.5px, 6px) scale(.3); opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22.1%, 71% { transform: none; opacity: 0; stroke-dasharray: .2 2; stroke-dashoffset: -0.84; animation-timing-function: steps(1, end); }
  71.1% { transform: none; opacity: 1; stroke-dasharray: .2 2; stroke-dashoffset: -0.84; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83%, 100% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-text-sparkles-line-1 {
  0%, 22% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  30% { transform: translate(8px, 10px) scale(.3); opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30.1%, 63% { transform: none; opacity: 0; stroke-dasharray: .2 2; stroke-dashoffset: -0.84; animation-timing-function: steps(1, end); }
  63.1% { transform: none; opacity: 1; stroke-dasharray: .2 2; stroke-dashoffset: -0.84; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75%, 100% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-text-sparkles-plus {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  94% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-text-sparkles-small {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 52% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  59% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-file-text-sparkles-star {
  0% { opacity: 0; transform: scale(.45); animation-timing-function: steps(1, end); }
  5%, 12% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 20% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 28% { opacity: 1; transform: scale(.95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44%, 58% { opacity: 1; transform: translate(-6px, -5.4px) scale(1.44); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74%, 80% { opacity: 1; transform: scale(.95); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  91%, 94% { opacity: 1; transform: scale(.48); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: scale(.45); }
}
@media (prefers-reduced-motion: reduce) { .la-file-text-sparkles .la-file-text-sparkles__line-1, .la-file-text-sparkles .la-file-text-sparkles__line-2, .la-file-text-sparkles .la-file-text-sparkles__line-3, .la-file-text-sparkles .la-file-text-sparkles__plus, .la-file-text-sparkles .la-file-text-sparkles__small, .la-file-text-sparkles .la-file-text-sparkles__fx-star { animation: none !important; } }
`

export function FileTextSparklesIcon({ size = 24, animate, className, ...props }: FileTextSparklesIconProps) {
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
      className={`la-file-text-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-file-text-sparkles__line-1" pathLength={1} d="M10 9H8" />
      <path d="M12.536 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8" />
      <path className="la-file-text-sparkles__line-3" pathLength={1} d="M13.5 17H8" />
      <path d="M15 8a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8z" />
      <path className="la-file-text-sparkles__line-2" pathLength={1} d="M16 13H8" />
      <path className="la-file-text-sparkles__plus" d="M18 22v-4" />
      <path className="la-file-text-sparkles__plus" d="M20 20h-4" />
      <path d="M20 8v1.127" />
      <g className="la-file-text-sparkles__small">
        <path d="M21 13v2" />
        <path d="M22 14h-2" />
      </g>
      <path className="la-file-text-sparkles__fx-star" d="M18 15.6c.5 2.6 1.4 3.5 4 4-2.6.5-3.5 1.4-4 4-.5-2.6-1.4-3.5-4-4 2.6-.5 3.5-1.4 4-4z" fill="currentColor" strokeWidth={.8} />
    </svg>
  )
}

export default FileTextSparklesIcon
