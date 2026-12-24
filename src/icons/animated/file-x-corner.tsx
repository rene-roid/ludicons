import type { SVGProps } from 'react'

export interface FileXCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bin it, as in file-x: the X is wound up in its corner and lunges at the page, which buckles and is screwed up into a ball, and given
// one more squeeze; then it is smoothed out flat again.
const css = `
.la-file-x-corner__cross { transform-box: view-box; transform-origin: 17.5px 19.5px; }
.la-file-x-corner__fx-ball { transform-box: view-box; transform-origin: 10px 10px; }
.la-file-x-corner__fx-dent, .la-file-x-corner__fx-ball { opacity: 0; }
.la-file-x-corner:hover .la-file-x-corner__page, .la-file-x-corner.la-on .la-file-x-corner__page { animation: la-file-x-corner-page 1.15s both; }
.la-file-x-corner:hover .la-file-x-corner__cross, .la-file-x-corner.la-on .la-file-x-corner__cross { animation: la-file-x-corner-cross 1.15s both; }
.la-file-x-corner:hover .la-file-x-corner__fx-dent, .la-file-x-corner.la-on .la-file-x-corner__fx-dent { animation: la-file-x-corner-dent 1.15s both; }
.la-file-x-corner:hover .la-file-x-corner__fx-ball, .la-file-x-corner.la-on .la-file-x-corner__fx-ball { animation: la-file-x-corner-ball 1.15s both; }
@keyframes la-file-x-corner-page {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  79% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-x-corner-cross {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 17% { transform: translate(-.6px, -.6px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: translate(-2.6px, -2.6px) scale(1.3); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44%, 100% { transform: none; }
}
@keyframes la-file-x-corner-dent {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  72% { opacity: 1; animation-timing-function: steps(1, end); }
  79% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-x-corner-ball {
  0%, 32% { opacity: 0; transform: scale(1.1); animation-timing-function: steps(1, end); }
  32.1% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { opacity: 1; transform: rotate(14deg) scale(.88); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  62%, 65% { opacity: 1; transform: rotate(14deg) scale(.96); animation-timing-function: ease-in-out; }
  71.9% { opacity: 1; transform: scale(1.1); animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; transform: scale(1.1); }
}
@media (prefers-reduced-motion: reduce) { .la-file-x-corner .la-file-x-corner__page, .la-file-x-corner .la-file-x-corner__cross, .la-file-x-corner .la-file-x-corner__fx-dent, .la-file-x-corner .la-file-x-corner__fx-ball { animation: none !important; } }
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
      <g className="la-file-x-corner__page">
        <path d="M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <path className="la-file-x-corner__fx-dent" d="M9.6 20.4 5.6 21 4.2 16.6 6 12.4 4.2 7 6.4 3.2 10.4 4 14.2 2.6 18.8 7.4 17.2 10.6 18.6 13.2M14.2 2.6 13.4 7.6 18.8 7.4" />
      <g className="la-file-x-corner__fx-ball">
        <g transform="translate(-2 -3)">
          <path className="la-file-x-corner__fx-ball-rim" d="M7.4 7.8 10.6 5.6 13.4 7 17.2 6 17.6 10 19.6 13.2 17 15.6 16.4 19.2 12.6 18.4 9 20.2 7.6 16.8 4.6 14.4 6.6 11.4z" />
          <path className="la-file-x-corner__fx-ball-folds" strokeWidth={1.8} d="M13.4 7 11.8 10.8 17.6 10M11.8 10.8 9.6 13.4 6.6 11.4M17 15.6 13.4 14.6 12.6 18.4" />
        </g>
      </g>
      <g className="la-file-x-corner__cross">
        <path d="m15 17 5 5" />
        <path d="m20 17-5 5" />
      </g>
    </svg>
  )
}

export default FileXCornerIcon
