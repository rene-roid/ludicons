import type { SVGProps } from 'react'

export interface ClefAltoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The viola clef is played like a viola: its outer bar is a string, plucked far out to the side and let go. It twangs
// back and forth, and the sound shoves the curls away for as long as it rings.
const css = `
.la-clef-alto .la-clef-alto__fx-pull, .la-clef-alto .la-clef-alto__fx-bow-1, .la-clef-alto .la-clef-alto__fx-bow-2, .la-clef-alto .la-clef-alto__fx-bow-3, .la-clef-alto .la-clef-alto__fx-bow-4, .la-clef-alto .la-clef-alto__fx-bow-5, .la-clef-alto .la-clef-alto__fx-bow-6, .la-clef-alto .la-clef-alto__fx-bow-7, .la-clef-alto .la-clef-alto__fx-bow-8, .la-clef-alto .la-clef-alto__fx-bow-9 { opacity: 0; }
.la-clef-alto .la-clef-alto__up { transform-box: view-box; transform-origin: 6px 4px; }
.la-clef-alto .la-clef-alto__down { transform-box: view-box; transform-origin: 6px 20px; }
.la-clef-alto:hover .la-clef-alto__string, .la-clef-alto.la-on .la-clef-alto__string { animation: la-clef-alto-string 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__curls, .la-clef-alto.la-on .la-clef-alto__curls { animation: la-clef-alto-curls 1.05s both; }
.la-clef-alto:hover .la-clef-alto__fx-pull, .la-clef-alto.la-on .la-clef-alto__fx-pull { animation: la-clef-alto-pull 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__up, .la-clef-alto.la-on .la-clef-alto__up { animation: la-clef-alto-up 1.05s both; }
.la-clef-alto:hover .la-clef-alto__down, .la-clef-alto.la-on .la-clef-alto__down { animation: la-clef-alto-down 1.05s both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-1, .la-clef-alto.la-on .la-clef-alto__fx-bow-1 { animation: la-clef-alto-bow1 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-2, .la-clef-alto.la-on .la-clef-alto__fx-bow-2 { animation: la-clef-alto-bow2 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-3, .la-clef-alto.la-on .la-clef-alto__fx-bow-3 { animation: la-clef-alto-bow3 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-4, .la-clef-alto.la-on .la-clef-alto__fx-bow-4 { animation: la-clef-alto-bow4 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-5, .la-clef-alto.la-on .la-clef-alto__fx-bow-5 { animation: la-clef-alto-bow5 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-6, .la-clef-alto.la-on .la-clef-alto__fx-bow-6 { animation: la-clef-alto-bow6 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-7, .la-clef-alto.la-on .la-clef-alto__fx-bow-7 { animation: la-clef-alto-bow7 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-8, .la-clef-alto.la-on .la-clef-alto__fx-bow-8 { animation: la-clef-alto-bow8 1.05s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-bow-9, .la-clef-alto.la-on .la-clef-alto__fx-bow-9 { animation: la-clef-alto-bow9 1.05s steps(1, end) both; }
@keyframes la-clef-alto-string {
  0% { opacity: 0; }
  72.57% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-clef-alto-pull {
  0% { opacity: 1; }
  31.43% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-clef-alto-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  23.81% { transform: skewX(-28deg); }
  31.43% { transform: skewX(-28deg); }
  99.62% { transform: skewX(-28deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-clef-alto-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  23.81% { transform: skewX(28deg); }
  31.43% { transform: skewX(28deg); }
  99.62% { transform: skewX(28deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-clef-alto-curls {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.81% { transform: translate(-1px, 0px); }
  31.43% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.1% { transform: translate(2.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  83.81% { transform: none; }
  100% { transform: none; }
}
@keyframes la-clef-alto-bow1 {
  0% { opacity: 0; }
  31.43% { opacity: 1; }
  36% { opacity: 0; }
}
@keyframes la-clef-alto-bow2 {
  0% { opacity: 0; }
  36% { opacity: 1; }
  40.57% { opacity: 0; }
}
@keyframes la-clef-alto-bow3 {
  0% { opacity: 0; }
  40.57% { opacity: 1; }
  45.14% { opacity: 0; }
}
@keyframes la-clef-alto-bow4 {
  0% { opacity: 0; }
  45.14% { opacity: 1; }
  49.71% { opacity: 0; }
}
@keyframes la-clef-alto-bow5 {
  0% { opacity: 0; }
  49.71% { opacity: 1; }
  54.29% { opacity: 0; }
}
@keyframes la-clef-alto-bow6 {
  0% { opacity: 0; }
  54.29% { opacity: 1; }
  58.86% { opacity: 0; }
}
@keyframes la-clef-alto-bow7 {
  0% { opacity: 0; }
  58.86% { opacity: 1; }
  63.43% { opacity: 0; }
}
@keyframes la-clef-alto-bow8 {
  0% { opacity: 0; }
  63.43% { opacity: 1; }
  68% { opacity: 0; }
}
@keyframes la-clef-alto-bow9 {
  0% { opacity: 0; }
  68% { opacity: 1; }
  72.57% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clef-alto .la-clef-alto__string, .la-clef-alto .la-clef-alto__curls, .la-clef-alto .la-clef-alto__fx-pull, .la-clef-alto .la-clef-alto__up, .la-clef-alto .la-clef-alto__down, .la-clef-alto .la-clef-alto__fx-bow-1, .la-clef-alto .la-clef-alto__fx-bow-2, .la-clef-alto .la-clef-alto__fx-bow-3, .la-clef-alto .la-clef-alto__fx-bow-4, .la-clef-alto .la-clef-alto__fx-bow-5, .la-clef-alto .la-clef-alto__fx-bow-6, .la-clef-alto .la-clef-alto__fx-bow-7, .la-clef-alto .la-clef-alto__fx-bow-8, .la-clef-alto .la-clef-alto__fx-bow-9 { animation: none !important; } }
`

export function ClefAltoIcon({ size = 24, animate, className, ...props }: ClefAltoIconProps) {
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
      className={`la-clef-alto${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clef-alto__curls">
        <path d="M10 4v16" />
        <path d="M14 4.764a3 3 0 1 1-.152 4.327A4 4 0 0 1 10 12a4 4 0 0 1 3.848 2.909A3 3 0 1 1 14 19.236" />
      </g>
      <path className="la-clef-alto__string" d="M6 4v16" />
      {/* the string: pulled out by its middle, then one drawing for every swing */}
      <g className="la-clef-alto__fx-pull">
        <g className="la-clef-alto__up">
          <path className="la-clef-alto__fx-pull-up" d="M6 4v8" />
        </g>
        <g className="la-clef-alto__down">
          <path className="la-clef-alto__fx-pull-down" d="M6 20v-8" />
        </g>
      </g>
      <path className="la-clef-alto__fx-bow-1" d="M6 4Q-0.8 12 6 20" />
      <path className="la-clef-alto__fx-bow-2" d="M6 4Q8.8 12 6 20" />
      <path className="la-clef-alto__fx-bow-3" d="M6 4Q0.4 12 6 20" />
      <path className="la-clef-alto__fx-bow-4" d="M6 4Q8.4 12 6 20" />
      <path className="la-clef-alto__fx-bow-5" d="M6 4Q2 12 6 20" />
      <path className="la-clef-alto__fx-bow-6" d="M6 4Q8 12 6 20" />
      <path className="la-clef-alto__fx-bow-7" d="M6 4Q3.4 12 6 20" />
      <path className="la-clef-alto__fx-bow-8" d="M6 4Q7.4 12 6 20" />
      <path className="la-clef-alto__fx-bow-9" d="M6 4Q4.6 12 6 20" />
    </svg>
  )
}

export default ClefAltoIcon
