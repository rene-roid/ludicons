import { type SVGProps } from 'react'

export interface FolderKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked: the key is wound back and turned hard over, and the front of the folder comes loose and leans open; it
// stays open for a beat, then it leans shut into the outline while the key turns home.
const css = `
.la-folder-key .la-folder-key__key { transform-box: view-box; transform-origin: 19px 20px; }
.la-folder-key .la-folder-key__fx-front { opacity: 0; transform-box: view-box; transform-origin: 0px 20px; }
.la-folder-key:hover .la-folder-key__key, .la-folder-key.la-on .la-folder-key__key { animation: la-folder-key-key 0.95s both; }
.la-folder-key:hover .la-folder-key__fx-front, .la-folder-key.la-on .la-folder-key__fx-front { animation: la-folder-key-front 0.95s both; }
@keyframes la-folder-key-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  10.53% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  27.37%, 62.11% { transform: rotate(-62deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.68%, 100% { transform: none; }
}
@keyframes la-folder-key-front {
  0% { opacity: 0; x: 2px; y: 6px; width: 20px; height: 14px; transform: skewX(0deg); stroke-dasharray: 0.1 0.9; stroke-dashoffset: -0.14; animation-timing-function: steps(1, end); }
  23.16% { opacity: 1; x: 2px; y: 6px; width: 20px; height: 14px; transform: skewX(0deg); stroke-dasharray: 0.1 0.9; stroke-dashoffset: -0.14; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.26%, 62.11% { opacity: 1; x: 5px; y: 10.4px; width: 14.5px; height: 9.6px; transform: skewX(-15deg); stroke-dasharray: 0.39 0.61; stroke-dashoffset: 0.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.47% { opacity: 1; x: 2px; y: 6px; width: 20px; height: 14px; transform: skewX(0deg); stroke-dasharray: 0.1 0.9; stroke-dashoffset: -0.14; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; x: 2px; y: 6px; width: 20px; height: 14px; transform: skewX(0deg); stroke-dasharray: 0.1 0.9; stroke-dashoffset: -0.14; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-key .la-folder-key__key, .la-folder-key .la-folder-key__fx-front { animation: none !important; } }
`

export function FolderKeyIcon({ size = 24, animate, className, ...props }: FolderKeyIconProps) {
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
      className={`la-folder-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36" />
      <rect className="la-folder-key__fx-front" pathLength={1} x="2" y="6" width="20" height="14" rx="2" />
      <g className="la-folder-key__key">
        <path d="M19 12v6" />
        <path d="M19 14h2" />
        <circle cx="19" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default FolderKeyIcon
