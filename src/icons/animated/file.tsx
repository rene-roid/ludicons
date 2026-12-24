import { useId, type SVGProps } from 'react'

export interface FileIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A look at the page: its corner is peeled wide open, two lines of text run out across it, and they run off again as the corner
// folds back. The corner is a stand-in that grows from the page's own corner, with its stroke thinned to match.
const css = `
.la-file__fx-corner, .la-file__fx-cut { transform-box: view-box; transform-origin: 20px 2px; }
.la-file__fx-corner, .la-file__fx-cut, .la-file__fx-line-1, .la-file__fx-line-2 { opacity: 0; }
.la-file:hover .la-file__fold, .la-file.la-on .la-file__fold { animation: la-file-fold .95s steps(1, end) both; }
.la-file:hover .la-file__fx-corner, .la-file.la-on .la-file__fx-corner { animation: la-file-corner .95s both; }
.la-file:hover .la-file__fx-cut, .la-file.la-on .la-file__fx-cut { animation: la-file-cut .95s both; }
.la-file:hover .la-file__fx-line-1, .la-file.la-on .la-file__fx-line-1 { animation: la-file-line-1 .95s both; }
.la-file:hover .la-file__fx-line-2, .la-file.la-on .la-file__fx-line-2 { animation: la-file-line-2 .95s both; }
@keyframes la-file-fold {
  0% { opacity: 0; }
  96.95%, 100% { opacity: 1; }
}
@keyframes la-file-corner {
  0% { opacity: 1; stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  24.21%, 72.63% { opacity: 1; stroke-width: 1.23px; transform: scale(1.62); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { opacity: 1; stroke-width: 2px; transform: none; }
}
@keyframes la-file-cut {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  24.21%, 72.63% { opacity: 1; transform: scale(1.62); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { opacity: 1; transform: none; }
}
@keyframes la-file-line-1 {
  0%, 17.89% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  38.95%, 63.16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  79.05%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-file-line-2 {
  0%, 28.42% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  28.53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  49.47%, 69.47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  85.37%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-file .la-file__fold, .la-file .la-file__fx-corner, .la-file .la-file__fx-cut, .la-file .la-file__fx-line-1, .la-file .la-file__fx-line-2 { animation: none !important; } }
`

export function FileIcon({ size = 24, animate, className, ...props }: FileIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-file${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-file__fx-cut" fill="#000" stroke="none" d="M14 0h8v8h-2.500L14 2.500z" />
        </mask>
      </defs>
      <g mask={`url(#la-file-cut-${uid})`}>
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      </g>
      <path className="la-file__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file__fx-corner" d="M14 2v5a1 1 0 0 0 1 1h5M14 2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8" />
      <path className="la-file__fx-line-1" pathLength={1} d="M8 14h8" />
      <path className="la-file__fx-line-2" pathLength={1} d="M8 18h5" />
    </svg>
  )
}

export default FileIcon
