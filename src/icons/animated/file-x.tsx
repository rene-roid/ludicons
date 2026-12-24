import { type SVGProps } from 'react'

export interface FileXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the X is struck again, one stroke after the other, and on the second the outline of the page breaks up
// into dashes, an empty place; after a beat it closes up whole again.
const css = `
.la-file-x:hover .la-file-x__one, .la-file-x.la-on .la-file-x__one { animation: la-file-x-one 1s both; }
.la-file-x:hover .la-file-x__two, .la-file-x.la-on .la-file-x__two { animation: la-file-x-two 1s both; }
.la-file-x:hover .la-file-x__page, .la-file-x.la-on .la-file-x__page { animation: la-file-x-page 1s both; }
.la-file-x:hover .la-file-x__fold, .la-file-x.la-on .la-file-x__fold { animation: la-file-x-fold 1s both; }
@keyframes la-file-x-one {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  9.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; opacity: 1; animation-timing-function: steps(1, end); }
  9.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-file-x-two {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  9.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; opacity: 1; animation-timing-function: steps(1, end); }
  9.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-file-x-page {
  0% { stroke-width: 2px; stroke-dasharray: none; animation-timing-function: steps(1, end); }
  35% { stroke-width: 2px; stroke-dasharray: 4.419 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 64% { stroke-width: 1.5px; stroke-dasharray: 1.8 2.619; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2px; stroke-dasharray: 4.419 0; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2px; stroke-dasharray: none; }
}
@keyframes la-file-x-fold {
  0% { stroke-width: 2px; stroke-dasharray: none; animation-timing-function: steps(1, end); }
  35% { stroke-width: 2px; stroke-dasharray: 3.857 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 64% { stroke-width: 1.5px; stroke-dasharray: 1.6 2.257; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2px; stroke-dasharray: 3.857 0; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2px; stroke-dasharray: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-x .la-file-x__one, .la-file-x .la-file-x__two, .la-file-x .la-file-x__page, .la-file-x .la-file-x__fold { animation: none !important; } }
`

export function FileXIcon({ size = 24, animate, className, ...props }: FileXIconProps) {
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
      className={`la-file-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-file-x__page" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path className="la-file-x__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-x__one" pathLength={1} d="m14.5 12.5-5 5" />
      <path className="la-file-x__two" pathLength={1} d="m9.5 12.5 5 5" />
    </svg>
  )
}

export default FileXIcon
