import { type SVGProps } from 'react'

export interface TagsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Labelled: two lines of text are written across the front tag, one after the other, stay a moment to be read,
// and run off again the way they were written. As in tag.
const css = `
.la-tags .la-tags__fx-line-1, .la-tags .la-tags__fx-line-2 { opacity: 0; }
.la-tags:hover .la-tags__fx-line-1, .la-tags.la-on .la-tags__fx-line-1 { animation: la-tags-fx-line-1 1s both; }
.la-tags:hover .la-tags__fx-line-2, .la-tags.la-on .la-tags__fx-line-2 { animation: la-tags-fx-line-2 1s both; }
@keyframes la-tags-fx-line-1 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  26%, 60% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  84% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; }
}
@keyframes la-tags-fx-line-2 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  42%, 68% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  88% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-tags .la-tags__fx-line-1, .la-tags .la-tags__fx-line-2 { animation: none !important; } }
`

export function TagsIcon({ size = 24, animate, className, ...props }: TagsIconProps) {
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
      className={`la-tags${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
      <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
      <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
      <path className="la-tags__fx-line-1" pathLength={1} d="m14.3 7.6 3.3 3.3" />
      <path className="la-tags__fx-line-2" pathLength={1} d="m11.5 10.4 3.3 3.3" />
    </svg>
  )
}

export default TagsIcon
