import type { SVGProps } from 'react'

export interface FileArchiveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unzipped: the zip pull is run up to the top of the page, then yanked down, and the page falls open behind it in a deep dark V
// like a jacket; it hangs open a beat, then the seam closes from the pull up, tooth by tooth.
// The V is solid and grows out of the point where the pull starts, on the pull's own easing, so its tip never leaves the pull.
const css = `
.la-file-archive__fx-open { transform-box: view-box; transform-origin: 9.2px 2.5px; transform: scale(0); }
.la-file-archive:hover .la-file-archive__pull, .la-file-archive.la-on .la-file-archive__pull { animation: la-file-archive-pull 1.2s both; }
.la-file-archive:hover .la-file-archive__tooth-a, .la-file-archive.la-on .la-file-archive__tooth-a { animation: la-file-archive-tooth-a 1.2s both; }
.la-file-archive:hover .la-file-archive__tooth-b, .la-file-archive.la-on .la-file-archive__tooth-b { animation: la-file-archive-tooth-b 1.2s both; }
.la-file-archive:hover .la-file-archive__fx-open, .la-file-archive.la-on .la-file-archive__fx-open { animation: la-file-archive-open 1.2s both; }
@keyframes la-file-archive-pull {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  26%, 30% { transform: translate(1.2px, -13.5px); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-file-archive-open {
  0%, 30% { transform: scale(0); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  54%, 66% { transform: scale(1); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  92%, 100% { transform: scale(0); }
}
@keyframes la-file-archive-tooth-a {
  0%, 41% { opacity: 1; }
  41.1%, 80% { opacity: 0; }
  80.1%, 100% { opacity: 1; }
}
@keyframes la-file-archive-tooth-b {
  0%, 44% { opacity: 1; }
  44.1%, 75% { opacity: 0; }
  75.1%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-archive .la-file-archive__pull, .la-file-archive .la-file-archive__tooth-a, .la-file-archive .la-file-archive__tooth-b, .la-file-archive .la-file-archive__fx-open { animation: none !important; } }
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
      <path className="la-file-archive__fx-open" fill="currentColor" stroke="none" d="M4.8 2.5h6.9L8.7 16.3H7.3z" />
      <path d="M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-archive__tooth-b" d="M8 12v-1" />
      <path className="la-file-archive__tooth-a" d="M8 7V6" />
      <g className="la-file-archive__pull">
        <path d="M8 18v-2" />
        <circle cx="8" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default FileArchiveIcon
