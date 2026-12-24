import { type SVGProps } from 'react'

export interface FileTypeCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing a letter: the arms of the T draw in until it is a text cursor at the corner of the page, the cursor blinks
// once, and the T is typed as its arms run back out.
const css = `
.la-file-type-corner:hover .la-file-type-corner__arms, .la-file-type-corner.la-on .la-file-type-corner__arms { animation: la-file-type-corner-arms 0.95s both; }
.la-file-type-corner:hover .la-file-type-corner__stem, .la-file-type-corner.la-on .la-file-type-corner__stem { animation: la-file-type-corner-stem 0.95s both; }
@keyframes la-file-type-corner-arms {
  0%, 4.21% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.74% { stroke-dasharray: 0.2 2.1; stroke-dashoffset: -0.4; opacity: 1; animation-timing-function: steps(1, end); }
  42.11% { stroke-dasharray: 0.2 2.1; stroke-dashoffset: -0.4; opacity: 0; animation-timing-function: steps(1, end); }
  53.68% { stroke-dasharray: 0.2 2.1; stroke-dashoffset: -0.4; opacity: 1; animation-timing-function: steps(1, end); }
  63.16% { stroke-dasharray: 0.2 2.1; stroke-dashoffset: -0.4; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-file-type-corner-stem {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  42.11% { opacity: 0; animation-timing-function: steps(1, end); }
  53.68%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-type-corner .la-file-type-corner__arms, .la-file-type-corner .la-file-type-corner__stem { animation: none !important; } }
`

export function FileTypeCornerIcon({ size = 24, animate, className, ...props }: FileTypeCornerIconProps) {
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
      className={`la-file-type-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 22h6a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-type-corner__arms" pathLength={1} d="M3 16v-1.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5V16" />
      <g className="la-file-type-corner__stem">
        <path d="M6 22h2" />
        <path d="M7 14v8" />
      </g>
    </svg>
  )
}

export default FileTypeCornerIcon
