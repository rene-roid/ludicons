import type { SVGProps } from 'react'

export interface FileArchiveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unzipped and zipped: the zip pull runs up the page, swallowing each tooth it passes so the seam is open behind it, holds at
// the top, then is yanked back down, closing the teeth one by one, and the page is tugged down when it hits the bottom.
// It leans 1.2u right on the way up, so the ring clears the page's left edge.
const css = `
.la-file-archive__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-archive:hover .la-file-archive__page, .la-file-archive.la-on .la-file-archive__page { animation: la-file-archive-handle 1s both; }
.la-file-archive:hover .la-file-archive__pull, .la-file-archive.la-on .la-file-archive__pull { animation: la-file-archive-pull 1s both; }
.la-file-archive:hover .la-file-archive__tooth-a, .la-file-archive.la-on .la-file-archive__tooth-a { animation: la-file-archive-tooth-a 1s both; }
.la-file-archive:hover .la-file-archive__tooth-b, .la-file-archive.la-on .la-file-archive__tooth-b { animation: la-file-archive-tooth-b 1s both; }
@keyframes la-file-archive-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 70% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-file-archive-pull {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 46% { transform: translate(1.2px, -10px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  71%, 100% { transform: none; }
}
@keyframes la-file-archive-tooth-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  22.1% { opacity: 0; animation-timing-function: steps(1, end); }
  61.0%, 100% { opacity: 1; }
}
@keyframes la-file-archive-tooth-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11.7% { opacity: 0; animation-timing-function: steps(1, end); }
  68.8%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-archive .la-file-archive__page, .la-file-archive .la-file-archive__pull, .la-file-archive .la-file-archive__tooth-a, .la-file-archive .la-file-archive__tooth-b { animation: none !important; } }
`

export function FileArchiveIcon({ size = 24, animate, className, ...props }: FileArchiveIconProps) {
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
      className={`la-file-archive${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-file-archive__page">
        <path d="M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-archive__tooth-b" d="M8 12v-1" />
        <path className="la-file-archive__tooth-a" d="M8 7V6" />
        <g className="la-file-archive__pull">
          <path d="M8 18v-2" />
          <circle cx="8" cy="20" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default FileArchiveIcon
