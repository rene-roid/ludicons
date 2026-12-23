import { useId, type SVGProps } from 'react'

export interface FileIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peeking under the page: the folded corner is peeled right down across the sheet until the fold is twice as big, held
// a beat, and laid back. The crease slides down-left while both edges of the page shorten to meet it.
// The peel is exact: a mask square rides with the fold and cuts the old crease and the page edges back, and the moving
// crease is Lucide's own two corner arcs plus a middle run, all driven by one easing.
const css = `
.la-file__fx-cut, .la-file__fx-peel { opacity: 0; }
.la-file:hover .la-file__fold, .la-file.la-on .la-file__fold { animation: la-file-away 1s both; }
.la-file:hover .la-file__fx-cut, .la-file.la-on .la-file__fx-cut { animation: la-file-peel 1s both, la-file-show 1s both; }
.la-file:hover .la-file__fx-peel, .la-file.la-on .la-file__fx-peel { animation: la-file-show 1s both; }
.la-file:hover .la-file__fx-peel-flap, .la-file.la-on .la-file__fx-peel-flap { animation: la-file-peel 1s both; }
.la-file:hover .la-file__fx-peel-top, .la-file.la-on .la-file__fx-peel-top { animation: la-file-top 1s both; }
.la-file:hover .la-file__fx-peel-side, .la-file.la-on .la-file__fx-peel-side { animation: la-file-side 1s both; }
.la-file:hover .la-file__fx-peel-mid, .la-file.la-on .la-file__fx-peel-mid { animation: la-file-mid 1s both; }
@keyframes la-file-show {
  0% { opacity: 0; }
  .1%, 84% { opacity: 1; }
  84.1%, 100% { opacity: 0; }
}
@keyframes la-file-away {
  0% { opacity: 1; }
  .1%, 84% { opacity: 0; }
  84.1%, 100% { opacity: 1; }
}
@keyframes la-file-peel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 52% { transform: translate(-6px, 6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-file-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 52% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-file-side {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 52% { transform: translateY(6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-file-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 52% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file .la-file__fold, .la-file .la-file__fx-cut, .la-file .la-file__fx-peel, .la-file .la-file__fx-peel-flap, .la-file .la-file__fx-peel-top, .la-file .la-file__fx-peel-side, .la-file .la-file__fx-peel-mid { animation: none !important; } }
`

export function FileIcon({ size = 24, animate, className, ...props }: FileIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
        <mask id={`la-file-page-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-file__fx-cut" x="14" y="-8" width="16" height="16" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`la-file-inside-${id}`}>
          <path d="M0 2h20v22H0z" />
        </clipPath>
      </defs>
      <path mask={`url(#la-file-page-${id})`} d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path className="la-file__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file__fx-peel">
        <g clipPath={`url(#la-file-inside-${id})`}>
          <path className="la-file__fx-peel-flap" d="M14-6v13a1 1 0 0 0 1 1h13" />
        </g>
        <path className="la-file__fx-peel-top" d="M14 2a2.4 2.4 0 0 1 1.704.706l3.588 3.588" />
        <path className="la-file__fx-peel-mid" d="m15.704 2.706 3.588 3.588" />
        <path className="la-file__fx-peel-side" d="m15.704 2.706 3.588 3.588A2.4 2.4 0 0 1 20 8" />
      </g>
    </svg>
  )
}

export default FileIcon
