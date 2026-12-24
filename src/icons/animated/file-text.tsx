import { useId } from 'react'
import type { SVGProps } from 'react'

export interface FileTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A quick read: the text runs up the page in two smooth flicks, past a second paragraph, and the same three lines
// come round again.
const css = `
.la-file-text .la-file-text__fx-more { opacity: 0; }
.la-file-text:hover .la-file-text__scroll, .la-file-text.la-on .la-file-text__scroll { animation: la-file-text-scroll 1s both; }
.la-file-text:hover .la-file-text__fx-more, .la-file-text.la-on .la-file-text__fx-more { animation: la-file-text-fx-more 1s both; }
@keyframes la-file-text-scroll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  38%, 50% { transform: translate(0px, -13.5px); animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  96% { transform: translate(0px, -29.5px); animation-timing-function: steps(1, end); }
  96.1%, 100% { transform: none; }
}
@keyframes la-file-text-fx-more {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; animation-timing-function: steps(1, end); }
  96.1% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-text .la-file-text__scroll, .la-file-text .la-file-text__fx-more { animation: none !important; } }
`

export function FileTextIcon({ size = 24, animate, className, ...props }: FileTextIconProps) {
  const id = `la-file-text-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-file-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-page`}>
          <path d="M5 3h7.6v6.4H19V21H5z" />
        </clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#${id}-page)`}>
        <g className="la-file-text__scroll">
          <path d="M10 9H8" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
          <path className="la-file-text__fx-more" d="M16 22.5H8M14 26.5H8M12 30.5H8M10 38.5H8M16 42.5H8M16 46.5H8" />
        </g>
      </g>
    </svg>
  )
}

export default FileTextIcon
