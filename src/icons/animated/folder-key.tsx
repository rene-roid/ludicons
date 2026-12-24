import type { SVGProps } from 'react'

export interface FolderKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked: the key is wound back and turned hard over, and with the click the front of the folder drops wide open; it stays open a
// beat, then the folder shuts and the key turns home again.
const css = `
.la-folder-key__key { transform-box: view-box; transform-origin: 19px 20px; }
.la-folder-key__fx-front { transform-box: view-box; transform-origin: 4px 19px; opacity: 0; }
.la-folder-key:hover .la-folder-key__key, .la-folder-key.la-on .la-folder-key__key { animation: la-folder-key-key .95s both; }
.la-folder-key:hover .la-folder-key__folder, .la-folder-key.la-on .la-folder-key__folder { animation: la-folder-key-folder .95s both; }
.la-folder-key:hover .la-folder-key__fx-front, .la-folder-key.la-on .la-folder-key__fx-front { animation: la-folder-key-front .95s both; }
@keyframes la-folder-key-key {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10.53% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.32%, 70.53% { transform: rotate(-62deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-folder-key-folder {
  0%, 26.32% { transform: none; animation-timing-function: steps(1, end); }
  26.42% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26%, 100% { transform: none; }
}
@keyframes la-folder-key-front {
  0%, 26.32% { opacity: 0; transform: translate(-1.5px, -4px) skewX(16deg); animation-timing-function: steps(1, end); }
  26.42% { opacity: 1; transform: translate(-1.5px, -4px) skewX(16deg); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  45.26%, 67.37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.21% { opacity: 1; transform: translate(-1.5px, -4px) skewX(16deg); animation-timing-function: steps(1, end); }
  84.32%, 100% { opacity: 0; transform: translate(-1.5px, -4px) skewX(16deg); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-key .la-folder-key__key, .la-folder-key .la-folder-key__folder, .la-folder-key .la-folder-key__fx-front { animation: none !important; } }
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
      <path className="la-folder-key__folder" d="M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36" />
      <path className="la-folder-key__fx-front" d="M4 19l3-7.7A2 2 0 0 1 8.9 10H19" />
      <g className="la-folder-key__key">
        <path d="M19 12v6" />
        <path d="M19 14h2" />
        <circle cx="19" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default FolderKeyIcon
