import type { SVGProps } from 'react'

export interface FolderOutputPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Breaking out: the arrow backs up into the folder and two doors close in front of it; it takes a run at them and bursts out through the saloon doors, which are flung wide open, then strolls back to the doorstep.
const css = `
.la-folder-output-playful { overflow: visible; }
.la-folder-output-playful__fx-top, .la-folder-output-playful__fx-bottom { opacity: 0; }
.la-folder-output-playful__fx-top { transform-box: view-box; transform-origin: 2px 7.4px; }
.la-folder-output-playful__fx-bottom { transform-box: view-box; transform-origin: 2px 18.8px; }
.la-folder-output-playful:hover .la-folder-output-playful__arrow, .la-folder-output-playful.la-on .la-folder-output-playful__arrow { animation: la-folder-output-playful-burst 1.15s both; }
.la-folder-output-playful:hover .la-folder-output-playful__fx-top, .la-folder-output-playful.la-on .la-folder-output-playful__fx-top { animation: la-folder-output-playful-top 1.15s both; }
.la-folder-output-playful:hover .la-folder-output-playful__fx-bottom, .la-folder-output-playful.la-on .la-folder-output-playful__fx-bottom { animation: la-folder-output-playful-bottom 1.15s both; }
@keyframes la-folder-output-playful-burst {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  22%, 34% { transform: translateX(8.5px); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  48% { transform: translateX(-6px); animation-timing-function: ease-out; }
  54%, 62% { transform: translateX(-7.5px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-folder-output-playful-top {
  0% { transform: none; opacity: 0; stroke-dasharray: 0 20; animation-timing-function: steps(1, end); }
  12% { transform: none; opacity: 1; stroke-dasharray: 0 20; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  24%, 41% { transform: none; opacity: 1; stroke-dasharray: 5.7 20; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 64% { transform: rotate(105deg); opacity: 1; stroke-dasharray: 5.7 20; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  78% { transform: rotate(105deg); opacity: 1; stroke-dasharray: 0 20; animation-timing-function: steps(1, end); }
  78.1%, 100% { transform: rotate(105deg); opacity: 0; stroke-dasharray: 0 20; }
}
@keyframes la-folder-output-playful-bottom {
  0% { transform: none; opacity: 0; stroke-dasharray: 0 20; animation-timing-function: steps(1, end); }
  12% { transform: none; opacity: 1; stroke-dasharray: 0 20; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  24%, 41% { transform: none; opacity: 1; stroke-dasharray: 5.7 20; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 64% { transform: rotate(-105deg); opacity: 1; stroke-dasharray: 5.7 20; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  78% { transform: rotate(-105deg); opacity: 1; stroke-dasharray: 0 20; animation-timing-function: steps(1, end); }
  78.1%, 100% { transform: rotate(-105deg); opacity: 0; stroke-dasharray: 0 20; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-output-playful .la-folder-output-playful__arrow, .la-folder-output-playful .la-folder-output-playful__fx-top, .la-folder-output-playful .la-folder-output-playful__fx-bottom { animation: none !important; } }
`

export function FolderOutputPlayfulIcon({ size = 24, animate, className, ...props }: FolderOutputPlayfulIconProps) {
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
      className={`la-folder-output-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 7.37V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-1.796-1" />
      <path className="la-folder-output-playful__fx-top" d="M2 7.4v5.7" />
      <path className="la-folder-output-playful__fx-bottom" d="M2 18.8v-5.7" />
      <g className="la-folder-output-playful__arrow">
        <path d="M2 13h8" />
        <path d="m5 10-3 3 3 3" />
      </g>
    </svg>
  )
}

export default FolderOutputPlayfulIcon
