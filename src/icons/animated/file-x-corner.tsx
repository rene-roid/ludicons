import { type SVGProps } from 'react'

export interface FileXCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the X is struck again, one stroke after the other, and on the second the outline of the page breaks up
// into dashes, an empty place; after a beat it closes up whole again.
const css = `
.la-file-x-corner:hover .la-file-x-corner__one, .la-file-x-corner.la-on .la-file-x-corner__one { animation: la-file-x-corner-one 1s both; }
.la-file-x-corner:hover .la-file-x-corner__two, .la-file-x-corner.la-on .la-file-x-corner__two { animation: la-file-x-corner-two 1s both; }
.la-file-x-corner:hover .la-file-x-corner__page, .la-file-x-corner.la-on .la-file-x-corner__page { animation: la-file-x-corner-page 1s both; }
.la-file-x-corner:hover .la-file-x-corner__fold, .la-file-x-corner.la-on .la-file-x-corner__fold { animation: la-file-x-corner-fold 1s both; }
@keyframes la-file-x-corner-one {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  9.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; opacity: 1; animation-timing-function: steps(1, end); }
  9.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-file-x-corner-two {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  9.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; opacity: 1; animation-timing-function: steps(1, end); }
  9.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-file-x-corner-page {
  0% { stroke-width: 2px; stroke-dasharray: none; animation-timing-function: steps(1, end); }
  35% { stroke-width: 2px; stroke-dasharray: 4.468 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 64% { stroke-width: 1.5px; stroke-dasharray: 1.8 2.668; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2px; stroke-dasharray: 4.468 0; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2px; stroke-dasharray: none; }
}
@keyframes la-file-x-corner-fold {
  0% { stroke-width: 2px; stroke-dasharray: none; animation-timing-function: steps(1, end); }
  35% { stroke-width: 2px; stroke-dasharray: 3.857 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 64% { stroke-width: 1.5px; stroke-dasharray: 1.6 2.257; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2px; stroke-dasharray: 3.857 0; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2px; stroke-dasharray: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-x-corner .la-file-x-corner__one, .la-file-x-corner .la-file-x-corner__two, .la-file-x-corner .la-file-x-corner__page, .la-file-x-corner .la-file-x-corner__fold { animation: none !important; } }
`

export function FileXCornerIcon({ size = 24, animate, className, ...props }: FileXCornerIconProps) {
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
      className={`la-file-x-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-file-x-corner__page" d="M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
      <path className="la-file-x-corner__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-x-corner__one" pathLength={1} d="m20 17-5 5" />
      <path className="la-file-x-corner__two" pathLength={1} d="m15 17 5 5" />
    </svg>
  )
}

export default FileXCornerIcon
