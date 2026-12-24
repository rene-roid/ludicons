import { type SVGProps, useId } from 'react'

export interface FolderPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Renamed: the pen is lifted onto the folder, writes a bold name across its front in one stroke and goes back to its
// corner, and the name runs out after it.
const css = `
.la-folder-pen__pen, .la-folder-pen__fx-around { transform-box: view-box; transform-origin: 2.2px 19.8px; }
.la-folder-pen__fx-around, .la-folder-pen__fx-corner, .la-folder-pen__fx-name { opacity: 0; }
.la-folder-pen:hover .la-folder-pen__pen, .la-folder-pen.la-on .la-folder-pen__pen { animation: la-folder-pen-pen 1s both; }
.la-folder-pen:hover .la-folder-pen__fx-around, .la-folder-pen.la-on .la-folder-pen__fx-around { animation: la-folder-pen-fx-around 1s both, la-folder-pen-fx-around-show 1s steps(1, end) both; }
.la-folder-pen:hover .la-folder-pen__fx-corner, .la-folder-pen.la-on .la-folder-pen__fx-corner { animation: la-folder-pen-fx-corner 1s both, la-folder-pen-fx-corner-show 1s steps(1, end) both; }
.la-folder-pen:hover .la-folder-pen__fx-name, .la-folder-pen.la-on .la-folder-pen__fx-name { animation: la-folder-pen-fx-name 1s both, la-folder-pen-fx-name-show 1s steps(1, end) both; }
@keyframes la-folder-pen-pen {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { transform: translate(4.3px, -4.6px) rotate(-26deg) scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50%, 56% { transform: translate(13.4px, -4.6px) rotate(-26deg) scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-folder-pen-fx-around {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { transform: translate(4.3px, -4.6px) rotate(-26deg) scale(.8); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50%, 56% { transform: translate(13.4px, -4.6px) rotate(-26deg) scale(.8); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-folder-pen-fx-around-show {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-folder-pen-fx-corner {
  0%, 6% { stroke-dasharray: .01 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  21%, 64% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84%, 100% { stroke-dasharray: .01 3; stroke-dashoffset: 0; }
}
@keyframes la-folder-pen-fx-corner-show {
  0% { opacity: 0; }
  6% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-folder-pen-fx-name {
  0%, 20% { stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50%, 70% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  90%, 100% { stroke-dasharray: .08 3; stroke-dashoffset: -.97; }
}
@keyframes la-folder-pen-fx-name-show {
  0% { opacity: 0; }
  20% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-pen .la-folder-pen__pen, .la-folder-pen .la-folder-pen__fx-around, .la-folder-pen .la-folder-pen__fx-corner, .la-folder-pen .la-folder-pen__fx-name { animation: none !important; } }
`

export function FolderPenIcon({ size = 24, animate, className, ...props }: FolderPenIconProps) {
  const id = `la-folder-pen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-folder-pen__fx-around" d="M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" fill="#000" stroke="#000" strokeWidth="4.8" />
        </mask>
      </defs>
      <g mask={`url(#${id}-front)`}>
        <path className="la-folder-pen__fx-corner" pathLength={1} d="M2 11.5V18a2 2 0 0 0 2 2h6.5" />
        <path className="la-folder-pen__fx-name" pathLength={1} d="M6.5 15.2h9.1" strokeWidth="2.8" />
        <path d="M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5" />
      </g>
      <path className="la-folder-pen__pen" d="M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default FolderPenIcon
