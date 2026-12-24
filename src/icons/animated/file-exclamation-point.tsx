import { type SVGProps, useId } from 'react'

export interface FileExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Attention: ink closes in from the edges until the page is solid, the stem of the exclamation mark shoots down it in
// white and its dot lands under it, and after a beat the page opens up again from the middle.
const css = `
.la-file-exclamation-point .la-file-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-file-exclamation-point .la-file-exclamation-point__fx-ink { opacity: 0; }
.la-file-exclamation-point .la-file-exclamation-point__fx-stem, .la-file-exclamation-point .la-file-exclamation-point__fx-dot { opacity: 0; }
.la-file-exclamation-point:hover .la-file-exclamation-point__hole, .la-file-exclamation-point.la-on .la-file-exclamation-point__hole { animation: la-file-exclamation-point-hole 1.05s both; }
.la-file-exclamation-point:hover .la-file-exclamation-point__fx-ink, .la-file-exclamation-point.la-on .la-file-exclamation-point__fx-ink { animation: la-file-exclamation-point-fx-ink 1.05s both; }
.la-file-exclamation-point:hover .la-file-exclamation-point__fx-stem, .la-file-exclamation-point.la-on .la-file-exclamation-point__fx-stem { animation: la-file-exclamation-point-fx-stem 1.05s both; }
.la-file-exclamation-point:hover .la-file-exclamation-point__fx-dot, .la-file-exclamation-point.la-on .la-file-exclamation-point__fx-dot { animation: la-file-exclamation-point-fx-dot 1.05s both; }
@keyframes la-file-exclamation-point-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  20%, 69.52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-file-exclamation-point-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.57%, 100% { opacity: 0; }
}
@keyframes la-file-exclamation-point-fx-stem {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; stroke-width: 2.8px; opacity: 0; animation-timing-function: steps(1, end); }
  21.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; stroke-width: 2.8px; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  36.19%, 68.57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.8px; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; opacity: 1; }
}
@keyframes la-file-exclamation-point-fx-dot {
  0% { stroke-width: 0; opacity: 0; animation-timing-function: steps(1, end); }
  34.29% { stroke-width: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.86% { stroke-width: 4px; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33%, 68.57% { stroke-width: 2.8px; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48%, 100% { stroke-width: 2px; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-exclamation-point .la-file-exclamation-point__hole, .la-file-exclamation-point .la-file-exclamation-point__fx-ink, .la-file-exclamation-point .la-file-exclamation-point__fx-stem, .la-file-exclamation-point .la-file-exclamation-point__fx-dot { animation: none !important; } }
`

export function FileExclamationPointIcon({ size = 24, animate, className, ...props }: FileExclamationPointIconProps) {
  const id = `la-file-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-file-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-file-exclamation-point__fx-stem" pathLength={1} d="M12 5.5V13" />
            <path className="la-file-exclamation-point__fx-dot" d="M12 17h.01" />
            <path className="la-file-exclamation-point__hole" fill="#000" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-file-exclamation-point__hole" fill="#fff" stroke="#fff" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        </mask>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-file-exclamation-point__fx-ink" fill="currentColor" stroke="none" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      </g>
    </svg>
  )
}

export default FileExclamationPointIcon
