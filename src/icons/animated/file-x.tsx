import type { SVGProps } from 'react'

export interface FileXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bin it: the X is wound up and slammed on the page, which buckles and is screwed up into a ball, and given one more squeeze; then
// it is smoothed out flat again with the X on it.
const css = `
.la-file-x__cross { transform-box: view-box; transform-origin: 12px 15px; }
.la-file-x__fx-ball { transform-box: view-box; transform-origin: 12px 13px; }
.la-file-x__fx-dent, .la-file-x__fx-ball { opacity: 0; }
.la-file-x:hover .la-file-x__page, .la-file-x.la-on .la-file-x__page { animation: la-file-x-page 1.15s both; }
.la-file-x:hover .la-file-x__cross, .la-file-x.la-on .la-file-x__cross { animation: la-file-x-cross 1.15s both; }
.la-file-x:hover .la-file-x__fx-dent, .la-file-x.la-on .la-file-x__fx-dent { animation: la-file-x-dent 1.15s both; }
.la-file-x:hover .la-file-x__fx-ball, .la-file-x.la-on .la-file-x__fx-ball { animation: la-file-x-ball 1.15s both; }
@keyframes la-file-x-page {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  79% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-x-cross {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  14%, 17% { opacity: 1; transform: rotate(-24deg) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 30.9% { opacity: 1; transform: scale(1.25); animation-timing-function: steps(1, end); }
  31%, 78% { opacity: 0; transform: scale(1.25); animation-timing-function: steps(1, end); }
  78.1% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; transform: none; }
}
@keyframes la-file-x-dent {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  72% { opacity: 1; animation-timing-function: steps(1, end); }
  79% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-x-ball {
  0%, 32% { opacity: 0; transform: scale(1.1); animation-timing-function: steps(1, end); }
  32.1% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { opacity: 1; transform: rotate(14deg) scale(.88); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  62%, 65% { opacity: 1; transform: rotate(14deg) scale(.96); animation-timing-function: ease-in-out; }
  71.9% { opacity: 1; transform: scale(1.1); animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; transform: scale(1.1); }
}
@media (prefers-reduced-motion: reduce) { .la-file-x .la-file-x__page, .la-file-x .la-file-x__cross, .la-file-x .la-file-x__fx-dent, .la-file-x .la-file-x__fx-ball { animation: none !important; } }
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
      <g className="la-file-x__page">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <path className="la-file-x__fx-dent" d="M5.8 21 4.2 16.6 6 12.4 4.2 7 6.4 3.2 10.4 4 14.2 2.6 18.8 7.4 17.8 12 19.6 16.4 17.8 21 12 20zM14.2 2.6 13.4 7.6 18.8 7.4" />
      <g className="la-file-x__fx-ball">
        <g transform="translate(0 0)">
          <path className="la-file-x__fx-ball-rim" d="M7.4 7.8 10.6 5.6 13.4 7 17.2 6 17.6 10 19.6 13.2 17 15.6 16.4 19.2 12.6 18.4 9 20.2 7.6 16.8 4.6 14.4 6.6 11.4z" />
          <path className="la-file-x__fx-ball-folds" strokeWidth={1.8} d="M13.4 7 11.8 10.8 17.6 10M11.8 10.8 9.6 13.4 6.6 11.4M17 15.6 13.4 14.6 12.6 18.4" />
        </g>
      </g>
      <g className="la-file-x__cross">
        <path d="m14.5 12.5-5 5" />
        <path d="m9.5 12.5 5 5" />
      </g>
    </svg>
  )
}

export default FileXIcon
