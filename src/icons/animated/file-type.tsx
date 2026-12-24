import { type SVGProps } from 'react'

export interface FileTypeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing a letter: the arms of the T draw in until it is a text cursor standing on the page, the cursor blinks once,
// and the T is typed as its arms run back out.
const css = `
.la-file-type:hover .la-file-type__arms, .la-file-type.la-on .la-file-type__arms { animation: la-file-type-arms 0.95s both; }
.la-file-type:hover .la-file-type__stem, .la-file-type.la-on .la-file-type__stem { animation: la-file-type-stem 0.95s both; }
@keyframes la-file-type-arms {
  0%, 4.21% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.74% { stroke-dasharray: 0.24 2.1; stroke-dashoffset: -0.38; opacity: 1; animation-timing-function: steps(1, end); }
  42.11% { stroke-dasharray: 0.24 2.1; stroke-dashoffset: -0.38; opacity: 0; animation-timing-function: steps(1, end); }
  53.68% { stroke-dasharray: 0.24 2.1; stroke-dashoffset: -0.38; opacity: 1; animation-timing-function: steps(1, end); }
  63.16% { stroke-dasharray: 0.24 2.1; stroke-dashoffset: -0.38; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-file-type-stem {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  42.11% { opacity: 0; animation-timing-function: steps(1, end); }
  53.68%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-type .la-file-type__arms, .la-file-type .la-file-type__stem { animation: none !important; } }
`

export function FileTypeIcon({ size = 24, animate, className, ...props }: FileTypeIconProps) {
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
      className={`la-file-type${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file-type__stem">
        <path d="M11 18h2" />
        <path d="M12 12v6" />
      </g>
      <path className="la-file-type__arms" pathLength={1} d="M9 13v-.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v.5" />
    </svg>
  )
}

export default FileTypeIcon
