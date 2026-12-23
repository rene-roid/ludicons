import type { SVGProps } from 'react'

export interface FolderInputIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Checked in: the arrow backs out through the gap in the wall, charges right inside, and the gate drops shut behind it; the gate opens again and the arrow comes back to the door.
const css = `
.la-folder-input { overflow: visible; }
.la-folder-input__fx-gate { opacity: 0; }
.la-folder-input:hover .la-folder-input__arrow, .la-folder-input.la-on .la-folder-input__arrow { animation: la-folder-input-charge 1.1s both; }
.la-folder-input:hover .la-folder-input__fx-gate, .la-folder-input.la-on .la-folder-input__fx-gate { animation: la-folder-input-gate 1.1s both; }
.la-folder-input:hover .la-folder-input__folder, .la-folder-input.la-on .la-folder-input__folder { animation: la-folder-input-thud 1.1s both; }
@keyframes la-folder-input-charge {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20%, 24% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  44%, 66% { transform: translateX(6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-folder-input-gate {
  0%, 40% { opacity: 0; stroke-dasharray: 0 20; animation-timing-function: steps(1, end); }
  40.1% { opacity: 1; stroke-dasharray: 0 20; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 60% { opacity: 1; stroke-dasharray: 8 20; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { opacity: 1; stroke-dasharray: 0 20; animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; stroke-dasharray: 0 20; }
}
@keyframes la-folder-input-thud {
  0%, 47% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-input .la-folder-input__arrow, .la-folder-input .la-folder-input__fx-gate, .la-folder-input .la-folder-input__folder { animation: none !important; } }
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
        <path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" />
        <path className="la-folder-input__fx-gate" d="M2 9v8" />
        <g className="la-folder-input__arrow">
          <path d="M2 13h8" />
          <path d="m7 16 3-3-3-3" />
        </g>
      </g>
    </svg>
  )
}

export default FolderInputIcon
