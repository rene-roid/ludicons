import type { SVGProps } from 'react'

export interface HandsFoldedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A prayer: the hands open like a book, wait, and are pressed together palm to palm, and light shines out all round
// them as they bow. While they are apart each hand is whole: __fx halves of the shared middle line and wrists stand
// in for the joined ones in Lucide.
const css = `
.la-hands-folded .la-hands-folded__left { transform-box: view-box; transform-origin: 4.5px 19.25px; }
.la-hands-folded .la-hands-folded__right { transform-box: view-box; transform-origin: 19.5px 19.25px; }
.la-hands-folded .la-hands-folded__fx-left, .la-hands-folded .la-hands-folded__fx-right { opacity: 0; }
.la-hands-folded .la-hands-folded__fx-ray-0 { opacity: 0; }
.la-hands-folded .la-hands-folded__fx-ray-1 { opacity: 0; }
.la-hands-folded .la-hands-folded__fx-ray-2 { opacity: 0; }
.la-hands-folded:hover .la-hands-folded__left, .la-hands-folded.la-on .la-hands-folded__left { animation: la-hands-folded-open-left 1.2s both; }
.la-hands-folded:hover .la-hands-folded__right, .la-hands-folded.la-on .la-hands-folded__right { animation: la-hands-folded-open-right 1.2s both; }
.la-hands-folded:hover .la-hands-folded__pair, .la-hands-folded.la-on .la-hands-folded__pair { animation: la-hands-folded-bow 1.2s both; }
.la-hands-folded:hover .la-hands-folded__joint, .la-hands-folded.la-on .la-hands-folded__joint { animation: la-hands-folded-joint-hide 1.2s both; }
.la-hands-folded:hover .la-hands-folded__fx-left, .la-hands-folded.la-on .la-hands-folded__fx-left { animation: la-hands-folded-show 1.2s both; }
.la-hands-folded:hover .la-hands-folded__fx-right, .la-hands-folded.la-on .la-hands-folded__fx-right { animation: la-hands-folded-show 1.2s both; }
.la-hands-folded:hover .la-hands-folded__fx-ray-0, .la-hands-folded.la-on .la-hands-folded__fx-ray-0 { animation: la-hands-folded-shine-0 1.2s both; }
.la-hands-folded:hover .la-hands-folded__fx-ray-1, .la-hands-folded.la-on .la-hands-folded__fx-ray-1 { animation: la-hands-folded-shine-1 1.2s both; }
.la-hands-folded:hover .la-hands-folded__fx-ray-2, .la-hands-folded.la-on .la-hands-folded__fx-ray-2 { animation: la-hands-folded-shine-2 1.2s both; }
@keyframes la-hands-folded-open-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  25% { transform: rotate(-16deg); animation-timing-function: linear; }
  33.33% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.33%, 100% { transform: none; }
}
@keyframes la-hands-folded-open-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  25% { transform: rotate(16deg); animation-timing-function: linear; }
  33.33% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.33%, 100% { transform: none; }
}
@keyframes la-hands-folded-bow {
  0% { transform: none; animation-timing-function: linear; }
  42.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translate(0px, 1px); animation-timing-function: linear; }
  70.83% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-hands-folded-joint-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.5% { opacity: 0; animation-timing-function: steps(1, end); }
  43.33%, 100% { opacity: 1; }
}
@keyframes la-hands-folded-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; animation-timing-function: steps(1, end); }
  43.33%, 100% { opacity: 0; }
}
@keyframes la-hands-folded-shine-0 {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; opacity: 0; animation-timing-function: steps(1, end); }
  43.33% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: linear; }
  70% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.17% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.6; opacity: 1; animation-timing-function: steps(1, end); }
  79.25%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.6; opacity: 0; }
}
@keyframes la-hands-folded-shine-1 {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; opacity: 0; animation-timing-function: steps(1, end); }
  46.25% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.75% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: linear; }
  72.92% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.08% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.6; opacity: 1; animation-timing-function: steps(1, end); }
  82.17%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.6; opacity: 0; }
}
@keyframes la-hands-folded-shine-2 {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; opacity: 0; animation-timing-function: steps(1, end); }
  49.17% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: linear; }
  75.83% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.6; opacity: 1; animation-timing-function: steps(1, end); }
  85.08%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.6; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hands-folded .la-hands-folded__left, .la-hands-folded .la-hands-folded__right, .la-hands-folded .la-hands-folded__pair, .la-hands-folded .la-hands-folded__joint, .la-hands-folded .la-hands-folded__fx-left, .la-hands-folded .la-hands-folded__fx-right, .la-hands-folded .la-hands-folded__fx-ray-0, .la-hands-folded .la-hands-folded__fx-ray-1, .la-hands-folded .la-hands-folded__fx-ray-2 { animation: none !important; } }
`

export function HandsFoldedIcon({ size = 24, animate, className, ...props }: HandsFoldedIconProps) {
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
      className={`la-hands-folded${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hands-folded__pair">
        <g className="la-hands-folded__left">
          <path d="M12 14V4a2 2 0 0 0-4 0v3c0 1.5-1 3-1 4v1c0 1-.667 1.667-1 2l-3.5 3.5" />
          <path d="m2 17 5 5" />
          <path className="la-hands-folded__fx-left" d="M12 14v.343a4 4 0 0 1-1.172 2.829L6.5 21.5" />
        </g>
        <g className="la-hands-folded__right">
          <path d="M12 4a2 2 0 0 1 4 0v3c0 1.5 1 3 1 4v1c0 1 .667 1.667 1 2l3.5 3.5" />
          <path d="m22 17-5 5" />
          <path className="la-hands-folded__fx-right" d="M12 4v10.343a4 4 0 0 0 1.172 2.829L17.5 21.5" />
        </g>
        <path className="la-hands-folded__joint" d="m17.5 21.5-4.328-4.328A4 4 0 0 1 12 14.343a4 4 0 0 1-1.172 2.829L6.5 21.5" />
      </g>
      <path className="la-hands-folded__fx-ray-0" pathLength={1} d="M5.3 3.9L3.3 2.1" />
      <path className="la-hands-folded__fx-ray-0" pathLength={1} d="M18.7 3.9L20.7 2.1" />
      <path className="la-hands-folded__fx-ray-1" pathLength={1} d="M4.3 8L1.6 7.2" />
      <path className="la-hands-folded__fx-ray-1" pathLength={1} d="M19.7 8L22.4 7.2" />
      <path className="la-hands-folded__fx-ray-2" pathLength={1} d="M3.9 12L1.7 12.5" />
      <path className="la-hands-folded__fx-ray-2" pathLength={1} d="M20.1 12L22.3 12.5" />
    </svg>
  )
}

export default HandsFoldedIcon
