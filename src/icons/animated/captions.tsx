import type { SVGProps } from 'react'

export interface CaptionsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Roll-up captions: the top line of dialogue rolls up and out of the box as the bottom line moves up into its
// place, and a new line is typed in underneath, word by word; then it rolls once more, so the box ends on the
// same two lines it started with. Lucide draws all four words as one path, so __fx copies of each line carry
// the motion and the real path takes over again at the end.
const css = `
.la-captions__fx-a0, .la-captions__fx-b0, .la-captions__fx-a1-w1, .la-captions__fx-a1-w2, .la-captions__fx-b1-w1, .la-captions__fx-b1-w2 { opacity: 0; }
.la-captions:hover .la-captions__text, .la-captions.la-on .la-captions__text { animation: la-captions-text 1.2s both; }
.la-captions:hover .la-captions__fx-a0, .la-captions.la-on .la-captions__fx-a0 { animation: la-captions-a0 1.2s both; }
.la-captions:hover .la-captions__fx-b0, .la-captions.la-on .la-captions__fx-b0 { animation: la-captions-b0 1.2s both; }
.la-captions:hover .la-captions__a1, .la-captions.la-on .la-captions__a1 { animation: la-captions-a1 1.2s both; }
.la-captions:hover .la-captions__fx-a1-w1, .la-captions.la-on .la-captions__fx-a1-w1 { animation: la-captions-type-a1 1.2s both; }
.la-captions:hover .la-captions__fx-a1-w2, .la-captions.la-on .la-captions__fx-a1-w2 { animation: la-captions-type-a1-w2 1.2s both; }
.la-captions:hover .la-captions__fx-b1-w1, .la-captions.la-on .la-captions__fx-b1-w1 { animation: la-captions-type-b1 1.2s both; }
.la-captions:hover .la-captions__fx-b1-w2, .la-captions.la-on .la-captions__fx-b1-w2 { animation: la-captions-type-b1-w2 1.2s both; }
@keyframes la-captions-text {
  0%, .4% { opacity: 1; }
  .5%, 96.9% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-captions-a0 {
  0%, .4% { opacity: 0; transform: none; }
  .5%, 8% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  22% { opacity: 0; transform: translateY(-3.2px); }
  100% { opacity: 0; transform: translateY(-3.2px); }
}
@keyframes la-captions-b0 {
  0%, .4% { opacity: 0; transform: none; }
  .5%, 8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 48% { opacity: 1; transform: translateY(-4px); animation-timing-function: ease-in; }
  62% { opacity: 0; transform: translateY(-7.2px); }
  100% { opacity: 0; transform: translateY(-7.2px); }
}
@keyframes la-captions-a1 {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66%, 96.9% { transform: translateY(-4px); }
  97%, 100% { transform: none; }
}
@keyframes la-captions-type-a1 {
  0%, 25.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  26% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: ease-out; }
  32%, 96.9% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  97%, 100% { opacity: 0; }
}
@keyframes la-captions-type-b1 {
  0%, 65.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  66% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: ease-out; }
  72%, 96.9% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  97%, 100% { opacity: 0; }
}
@keyframes la-captions-type-a1-w2 {
  0%, 31.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  32% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: ease-out; }
  39%, 96.9% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  97%, 100% { opacity: 0; }
}
@keyframes la-captions-type-b1-w2 {
  0%, 71.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  72% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: ease-out; }
  79%, 96.9% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-captions .la-captions__text, .la-captions .la-captions__fx-a0, .la-captions .la-captions__fx-b0, .la-captions .la-captions__a1, .la-captions .la-captions__fx-a1-w1, .la-captions .la-captions__fx-a1-w2, .la-captions .la-captions__fx-b1-w1, .la-captions .la-captions__fx-b1-w2 { animation: none !important; } }
`

export function CaptionsIcon({ size = 24, animate, className, ...props }: CaptionsIconProps) {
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
      className={`la-captions${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="14" x="3" y="5" rx="2" ry="2" />
      <path className="la-captions__text" d="M7 15h4m4 0h2M7 11h2m4 0h4" />
      {/* the lines as they roll: a0/b0 are the two lines on screen, a1/b1 the two typed in after them */}
      <path className="la-captions__fx-a0" d="M7 11h2M13 11h4" />
      <path className="la-captions__fx-b0" d="M7 15h4M15 15h2" />
      <g className="la-captions__a1">
        <path className="la-captions__fx-a1-w1" pathLength={1} d="M7 15h2" />
        <path className="la-captions__fx-a1-w2" pathLength={1} d="M13 15h4" />
      </g>
      <path className="la-captions__fx-b1-w1" pathLength={1} d="M7 15h4" />
      <path className="la-captions__fx-b1-w2" pathLength={1} d="M15 15h2" />
    </svg>
  )
}

export default CaptionsIcon
