import type { SVGProps } from 'react'

export interface NotebookTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Notes are taken: the page is wiped and a text cursor waits at the top, then three bold lines are written one after
// another and the cursor stands at the end of the last; the text dries to its normal weight.
const css = `
.la-notebook-text__fx-cursor { opacity: 0; }
.la-notebook-text:hover .la-notebook-text__line-1, .la-notebook-text.la-on .la-notebook-text__line-1 { animation: la-notebook-text-line-1 .95s both, la-notebook-text-line-1-hide .95s steps(1, end) both; }
.la-notebook-text:hover .la-notebook-text__line-2, .la-notebook-text.la-on .la-notebook-text__line-2 { animation: la-notebook-text-line-2 .95s both, la-notebook-text-line-2-hide .95s steps(1, end) both; }
.la-notebook-text:hover .la-notebook-text__line-3, .la-notebook-text.la-on .la-notebook-text__line-3 { animation: la-notebook-text-line-3 .95s both, la-notebook-text-line-3-hide .95s steps(1, end) both; }
.la-notebook-text:hover .la-notebook-text__fx-cursor, .la-notebook-text.la-on .la-notebook-text__fx-cursor { animation: la-notebook-text-fx-cursor .95s both, la-notebook-text-fx-cursor-show .95s steps(1, end) both; }
@keyframes la-notebook-text-line-1 {
  0%, 0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.421% { stroke-dasharray: .1 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  22.105% { stroke-dasharray: .15 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  35.789%, 75.789% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.737%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-notebook-text-line-1-hide {
  0% { opacity: 1; }
  8.421% { opacity: 0; }
  22.105%, 100% { opacity: 1; }
}
@keyframes la-notebook-text-line-2 {
  0%, 1.579% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.579% { stroke-dasharray: .1 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  34.737% { stroke-dasharray: .15 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  50.526%, 75.789% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.737%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-notebook-text-line-2-hide {
  0% { opacity: 1; }
  11.579% { opacity: 0; }
  34.737%, 100% { opacity: 1; }
}
@keyframes la-notebook-text-line-3 {
  0%, 3.158% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.737% { stroke-dasharray: .1 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  49.474% { stroke-dasharray: .15 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  62.105%, 75.789% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.737%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-notebook-text-line-3-hide {
  0% { opacity: 1; }
  14.737% { opacity: 0; }
  49.474%, 100% { opacity: 1; }
}
@keyframes la-notebook-text-fx-cursor {
  0%, 42.105% { transform: none; animation-timing-function: steps(1, end); }
  42.211%, 84.211% { transform: translate(7.8px, 8.2px); animation-timing-function: steps(1, end); }
  84.316%, 100% { transform: none; }
}
@keyframes la-notebook-text-fx-cursor-show {
  0% { opacity: 0; }
  9.474% { opacity: 1; }
  23.158% { opacity: 0; }
  62.105% { opacity: 1; }
  83.158%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook-text .la-notebook-text__line-1, .la-notebook-text .la-notebook-text__line-2, .la-notebook-text .la-notebook-text__line-3, .la-notebook-text .la-notebook-text__fx-cursor { animation: none !important; } }
`

export function NotebookTextIcon({ size = 24, animate, className, ...props }: NotebookTextIconProps) {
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
      className={`la-notebook-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 6h4" />
      <path d="M2 10h4" />
      <path d="M2 14h4" />
      <path d="M2 18h4" />
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <path className="la-notebook-text__line-1" pathLength={1} d="M9.5 8h5" />
      <path className="la-notebook-text__line-2" pathLength={1} d="M9.5 12H16" />
      <path className="la-notebook-text__line-3" pathLength={1} d="M9.5 16H14" />
      <path className="la-notebook-text__fx-cursor" d="M9.5 6.8v2.4" />
    </svg>
  )
}

export default NotebookTextIcon
