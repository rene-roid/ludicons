import { type SVGProps } from 'react'

export interface TagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Labelled: two lines of text are written across the tag, one after the other, stay a moment to be read, and
// run off again the way they were written.
const css = `
.la-tag .la-tag__fx-line-1, .la-tag .la-tag__fx-line-2 { opacity: 0; }
.la-tag:hover .la-tag__fx-line-1, .la-tag.la-on .la-tag__fx-line-1 { animation: la-tag-fx-line-1 1s both; }
.la-tag:hover .la-tag__fx-line-2, .la-tag.la-on .la-tag__fx-line-2 { animation: la-tag-fx-line-2 1s both; }
@keyframes la-tag-fx-line-1 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  26%, 60% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  84% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; }
}
@keyframes la-tag-fx-line-2 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  42%, 68% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  88% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-tag .la-tag__fx-line-1, .la-tag .la-tag__fx-line-2 { animation: none !important; } }
`

export function TagIcon({ size = 24, animate, className, ...props }: TagIconProps) {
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
      className={`la-tag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <path className="la-tag__fx-line-1" pathLength={1} d="m12.3 8.7 4.8 4.8" />
      <path className="la-tag__fx-line-2" pathLength={1} d="m8.9 12.1 4.6 4.6" />
    </svg>
  )
}

export default TagIcon
