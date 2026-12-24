import { type SVGProps, useId } from 'react'

export interface FolderDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The current folder: the dot presses in, and from it ink spreads over the whole folder, leaving the dot white in the
// middle: active; then the ink draws back into the dot.
const css = `
.la-folder-dot .la-folder-dot__fx-ink { opacity: 0; transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-dot .la-folder-dot__fx-hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-dot .la-folder-dot__dot { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-dot:hover .la-folder-dot__dot, .la-folder-dot.la-on .la-folder-dot__dot { animation: la-folder-dot-dot 0.95s both; }
.la-folder-dot:hover .la-folder-dot__fx-ink, .la-folder-dot.la-on .la-folder-dot__fx-ink { animation: la-folder-dot-ink 0.95s both; }
.la-folder-dot:hover .la-folder-dot__fx-hole, .la-folder-dot.la-on .la-folder-dot__fx-hole { animation: la-folder-dot-hole 0.95s both; }
@keyframes la-folder-dot-dot {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.63% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  23.16% { opacity: 1; transform: scale(1.3); animation-timing-function: steps(1, end); }
  23.26% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  93.68%, 100% { opacity: 1; transform: none; }
}
@keyframes la-folder-dot-ink {
  0% { opacity: 0; transform: scale(.13); animation-timing-function: steps(1, end); }
  19.05% { opacity: 1; transform: scale(.13); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  45.26%, 67.37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  93.68% { opacity: 1; transform: scale(.13); animation-timing-function: steps(1, end); }
  93.89%, 100% { opacity: 0; transform: scale(.13); }
}
@keyframes la-folder-dot-hole {
  0%, 23.16% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11%, 73.68% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.47%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-dot .la-folder-dot__dot, .la-folder-dot .la-folder-dot__fx-ink, .la-folder-dot .la-folder-dot__fx-hole { animation: none !important; } }
`

export function FolderDotIcon({ size = 24, animate, className, ...props }: FolderDotIconProps) {
  const id = `la-folder-dot-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-front`}>
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-folder-dot__fx-hole" cx="12" cy="13" r="2.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
      <circle className="la-folder-dot__dot" cx="12" cy="13" r="1" />
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-front)`}>
          <circle className="la-folder-dot__fx-ink" cx="12" cy="13" r="15" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default FolderDotIcon
