import type { SVGProps } from 'react'

export interface FolderInputIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Taken in: the arrow draws back into the opening and shoots deep into the folder, knocking its far wall, then eases back.
const css = `
.la-folder-input__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-input__fx-shaft { opacity: 0; }
.la-folder-input:hover .la-folder-input__folder, .la-folder-input.la-on .la-folder-input__folder { animation: la-folder-input-hop .42s both; }
.la-folder-input:hover .la-folder-input__head, .la-folder-input.la-on .la-folder-input__head { animation: la-folder-input-shoot 1.05s both; }
.la-folder-input:hover .la-folder-input__fx-shaft, .la-folder-input.la-on .la-folder-input__fx-shaft { animation: la-folder-input-shaft 1.05s both, la-folder-input-show 1.05s steps(1, end) both; }
.la-folder-input:hover .la-folder-input__shaft, .la-folder-input.la-on .la-folder-input__shaft { animation: la-folder-input-swap 1.05s steps(1, end) both; }
.la-folder-input:hover .la-folder-input__jolt, .la-folder-input.la-on .la-folder-input__jolt { animation: la-folder-input-jolt 1.05s both; }
@keyframes la-folder-input-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-input-shoot {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  30% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 53% { transform: translateX(8.5px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-folder-input-shaft {
  0%, 12% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.5794; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.7559; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 53% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.0794; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.5794; }
}
@keyframes la-folder-input-show {
  0% { opacity: 0; }
  12% { opacity: 1; }
  85%, 100% { opacity: 0; }
}
@keyframes la-folder-input-swap {
  0% { opacity: 1; }
  12% { opacity: 0; }
  85%, 100% { opacity: 1; }
}
@keyframes la-folder-input-jolt {
  0%, 44% { transform: none; animation-timing-function: steps(1, end); }
  45% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-input .la-folder-input__folder, .la-folder-input .la-folder-input__head, .la-folder-input .la-folder-input__fx-shaft, .la-folder-input .la-folder-input__shaft, .la-folder-input .la-folder-input__jolt { animation: none !important; } }
`

export function FolderInputIcon({ size = 24, animate, className, ...props }: FolderInputIconProps) {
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
      className={`la-folder-input${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-input__folder">
        <g className="la-folder-input__jolt">
          <path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" />
          <path className="la-folder-input__shaft" d="M2 13h8" />
          <path className="la-folder-input__fx-shaft" pathLength={1} d="M2 13h17" />
          <path className="la-folder-input__head" d="m7 16 3-3-3-3" />
        </g>
      </g>
    </svg>
  )
}

export default FolderInputIcon
