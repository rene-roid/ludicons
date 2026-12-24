import { type SVGProps, useId } from 'react'

export interface FilePenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Edited: the pen writes one bold line across the page, swinging over from the wrist, and goes back to its
// corner as the line runs off behind it. The page is whole while the pen is away.
const css = `
.la-file-pen .la-file-pen__fx-corner, .la-file-pen .la-file-pen__fx-line { opacity: 0; }
.la-file-pen .la-file-pen__pen { transform-box: view-box; transform-origin: 4.3px 21.7px; }
.la-file-pen:hover .la-file-pen__pen, .la-file-pen.la-on .la-file-pen__pen { animation: la-file-pen-pen 0.96s both; }
.la-file-pen:hover .la-file-pen__fx-corner, .la-file-pen.la-on .la-file-pen__fx-corner { animation: la-file-pen-corner 0.96s both; }
.la-file-pen:hover .la-file-pen__fx-line, .la-file-pen.la-on .la-file-pen__fx-line { animation: la-file-pen-line 0.96s both; }
@keyframes la-file-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.71% { transform: translate(3.7px, -4.2px) rotate(-32deg) scale(.92); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  48.96%, 61.46% { transform: translate(10.3px, -4.2px) rotate(-66deg) scale(.92); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: none; }
}
@keyframes la-file-pen-corner {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.25% { opacity: 1; animation-timing-function: steps(1, end); }
  86.46%, 100% { opacity: 0; }
}
@keyframes la-file-pen-line {
  0% { opacity: 0; stroke-dasharray: 0.05 3; animation-timing-function: steps(1, end); }
  17.71% { opacity: 1; stroke-dasharray: 0.05 3; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  48.96%, 61.46% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.29% { opacity: 1; stroke-dasharray: 0.05 3; animation-timing-function: steps(1, end); }
  82.4%, 100% { opacity: 0; stroke-dasharray: 0.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-file-pen .la-file-pen__pen, .la-file-pen .la-file-pen__fx-corner, .la-file-pen .la-file-pen__fx-line { animation: none !important; } }
`

export function FilePenIcon({ size = 24, animate, className, ...props }: FilePenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-file-pen-clear-${uid}`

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
      className={`la-file-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={clearId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-file-pen__pen" fill="#000" stroke="#000" strokeWidth={5} d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <path className="la-file-pen__fx-corner" d="M4 11V20a2 2 0 0 0 2 2h7" />
      </g>
      <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-pen__fx-line" pathLength={1} d="M8 18.4h7" />
      <path className="la-file-pen__pen" d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
    </svg>
  )
}

export default FilePenIcon
