import type { SVGProps } from 'react'

export interface HandsFoldedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Praying hands: they open out like a book, wait, then press together, palm to palm, and bow. While they are apart each
// hand is whole: __fx halves of the shared middle line and wrists stand in for Lucide's joined ones.
const css = `
.la-hands-folded .la-hands-folded__left { transform-box: view-box; transform-origin: 4.5px 19.25px; }
.la-hands-folded .la-hands-folded__right { transform-box: view-box; transform-origin: 19.5px 19.25px; }
.la-hands-folded .la-hands-folded__fx-left, .la-hands-folded .la-hands-folded__fx-right { opacity: 0; }
.la-hands-folded:hover .la-hands-folded__pair, .la-hands-folded.la-on .la-hands-folded__pair { animation: la-hands-folded-bow 1.1s both; }
.la-hands-folded:hover .la-hands-folded__left, .la-hands-folded.la-on .la-hands-folded__left { animation: la-hands-folded-open-left 1.1s both; }
.la-hands-folded:hover .la-hands-folded__right, .la-hands-folded.la-on .la-hands-folded__right { animation: la-hands-folded-open-right 1.1s both; }
.la-hands-folded:hover .la-hands-folded__joint, .la-hands-folded.la-on .la-hands-folded__joint { animation: la-hands-folded-hide 1.1s steps(1, end) both; }
.la-hands-folded:hover .la-hands-folded__fx-left, .la-hands-folded.la-on .la-hands-folded__fx-left { animation: la-hands-folded-show 1.1s steps(1, end) both; }
.la-hands-folded:hover .la-hands-folded__fx-right, .la-hands-folded.la-on .la-hands-folded__fx-right { animation: la-hands-folded-show 1.1s steps(1, end) both; }
@keyframes la-hands-folded-open-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 46% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-hands-folded-open-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 46% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-hands-folded-bow {
  0%, 57% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 74% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-hands-folded-hide {
  0% { opacity: 1; }
  .5% { opacity: 0; }
  58%, 100% { opacity: 1; }
}
@keyframes la-hands-folded-show {
  0% { opacity: 0; }
  .5% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hands-folded .la-hands-folded__pair, .la-hands-folded .la-hands-folded__left, .la-hands-folded .la-hands-folded__right, .la-hands-folded .la-hands-folded__joint, .la-hands-folded .la-hands-folded__fx-left, .la-hands-folded .la-hands-folded__fx-right { animation: none !important; } }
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
    </svg>
  )
}

export default HandsFoldedIcon
