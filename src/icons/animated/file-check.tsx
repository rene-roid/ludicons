import { useId, type SVGProps } from 'react'

export interface FileCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the tick pulls back and is flicked out, and the approval floods the whole page from the tick outward: solid paper with
// the tick and the fold left white. It stands a beat, then the ink runs off the edges the same way it came.
// Tick and fold swap from ink to paper exactly where the wave has passed: two masks share the same two growing circles.
const css = `
.la-file-check__fx-wave, .la-file-check__fx-gone { transform-box: view-box; transform-origin: 11px 17px; transform: scale(0); }
.la-file-check__fx-ink { opacity: 0; }
.la-file-check:hover .la-file-check__mark, .la-file-check.la-on .la-file-check__mark { animation: la-file-check-flick 1.1s both; }
.la-file-check:hover .la-file-check__fx-ink, .la-file-check.la-on .la-file-check__fx-ink { animation: la-file-check-show 1.1s both; }
.la-file-check:hover .la-file-check__fx-wave, .la-file-check.la-on .la-file-check__fx-wave { animation: la-file-check-wave 1.1s both; }
.la-file-check:hover .la-file-check__fx-gone, .la-file-check.la-on .la-file-check__fx-gone { animation: la-file-check-gone 1.1s both; }
@keyframes la-file-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  18%, 24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-file-check-show {
  0%, 32% { opacity: 0; }
  32.1%, 90% { opacity: 1; }
  90.1%, 100% { opacity: 0; }
}
@keyframes la-file-check-wave {
  0%, 32% { transform: scale(0); animation-timing-function: steps(1, end); }
  32.1% { transform: scale(.34); animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  46%, 100% { transform: scale(1); }
}
@keyframes la-file-check-gone {
  0%, 68% { transform: scale(0); animation-timing-function: steps(1, end); }
  68.1% { transform: scale(.34); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  88%, 100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) { .la-file-check .la-file-check__mark, .la-file-check .la-file-check__fx-ink, .la-file-check .la-file-check__fx-wave, .la-file-check .la-file-check__fx-gone { animation: none !important; } }
`

export function FileCheckIcon({ size = 24, animate, className, ...props }: FileCheckIconProps) {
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
      className={`la-file-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-check-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-file-check__fx-wave" cx="11" cy="17" r="19" fill="#fff" stroke="none" />
          <circle className="la-file-check__fx-gone" cx="11" cy="17" r="19" fill="#000" stroke="none" />
          <path d="m9 15 2 2 4-4" stroke="#000" />
          <path d="M14 2v5a1 1 0 0 0 1 1h5" stroke="#000" />
        </mask>
        <mask id={`la-file-check-line-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-file-check__fx-wave" cx="11" cy="17" r="19" fill="#000" stroke="none" />
          <circle className="la-file-check__fx-gone" cx="11" cy="17" r="19" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-file-check-ink-${id})`}>
        <path className="la-file-check__fx-ink" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" fill="currentColor" stroke="none" />
      </g>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <g mask={`url(#la-file-check-line-${id})`}>
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-check__mark" pathLength={1} d="m9 15 2 2 4-4" />
      </g>
    </svg>
  )
}

export default FileCheckIcon
