import type { SVGProps } from 'react'

export interface FolderOutputIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent out: the arrow draws back into the folder and the wall drops shut behind it; the wall lifts and the arrow
// shoots out through the gap with a long shaft streaming behind, then the shaft is reeled in and it eases home.
const css = `
.la-folder-output { overflow: visible; }
.la-folder-output__fx-wall, .la-folder-output__fx-shaft { opacity: 0; }
.la-folder-output:hover .la-folder-output__arrow, .la-folder-output.la-on .la-folder-output__arrow { animation: la-folder-output-arrow .93s both; }
.la-folder-output:hover .la-folder-output__fx-shaft, .la-folder-output.la-on .la-folder-output__fx-shaft { animation: la-folder-output-fx-shaft .93s both, la-folder-output-fx-shaft-show .93s steps(1, end) both; }
.la-folder-output:hover .la-folder-output__fx-wall, .la-folder-output.la-on .la-folder-output__fx-wall { animation: la-folder-output-fx-wall .93s both, la-folder-output-fx-wall-show .93s steps(1, end) both; }
@keyframes la-folder-output-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  21.505%, 43.011% { transform: translateX(8px); animation-timing-function: cubic-bezier(.6, 0, .7, .7); }
  56.989% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.441%, 68.817% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.624%, 100% { transform: none; }
}
@keyframes la-folder-output-fx-shaft {
  0%, 43.011% { stroke-dasharray: .001 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .7, .7); }
  56.989% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  64.516% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  92.473%, 100% { stroke-dasharray: .001 3; stroke-dashoffset: 0; }
}
@keyframes la-folder-output-fx-shaft-show {
  0% { opacity: 0; }
  43.118% { opacity: 1; }
  92.473%, 100% { opacity: 0; }
}
@keyframes la-folder-output-fx-wall {
  0%, 18.28% { stroke-dasharray: .001 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.032%, 40.86% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  49.462%, 100% { stroke-dasharray: .001 3; stroke-dashoffset: 0; }
}
@keyframes la-folder-output-fx-wall-show {
  0% { opacity: 0; }
  18.28% { opacity: 1; }
  49.462%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-output .la-folder-output__arrow, .la-folder-output .la-folder-output__fx-shaft, .la-folder-output .la-folder-output__fx-wall { animation: none !important; } }
`

export function FolderOutputIcon({ size = 24, animate, className, ...props }: FolderOutputIconProps) {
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
      className={`la-folder-output${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 7.37V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-1.796-1" />
      <path className="la-folder-output__fx-wall" pathLength={1} d="M2 7.4v11.4" />
      <g className="la-folder-output__arrow">
        <path d="M2 13h8" />
        <path className="la-folder-output__fx-shaft" pathLength={1} d="M10 13h8" />
        <path d="m5 10-3 3 3 3" />
      </g>
    </svg>
  )
}

export default FolderOutputIcon
