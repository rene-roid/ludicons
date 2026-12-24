import { useId, type SVGProps } from 'react'

export interface FolderOpenDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The current folder: the dot presses in, and from it ink spreads over the whole front of the folder, leaving the dot white in the
// middle: active; then the ink draws back into the dot.
const css = `
.la-folder-open-dot__fx-ink { opacity: 0; transform-box: view-box; transform-origin: 14px 15px; }
.la-folder-open-dot__fx-hole { transform-box: view-box; transform-origin: 14px 15px; transform: scale(0); }
.la-folder-open-dot__dot { transform-box: view-box; transform-origin: 14px 15px; }
.la-folder-open-dot:hover .la-folder-open-dot__dot, .la-folder-open-dot.la-on .la-folder-open-dot__dot { animation: la-folder-open-dot-dot .95s both; }
.la-folder-open-dot:hover .la-folder-open-dot__fx-ink, .la-folder-open-dot.la-on .la-folder-open-dot__fx-ink { animation: la-folder-open-dot-ink .95s both; }
.la-folder-open-dot:hover .la-folder-open-dot__fx-hole, .la-folder-open-dot.la-on .la-folder-open-dot__fx-hole { animation: la-folder-open-dot-hole .95s both; }
@keyframes la-folder-open-dot-dot {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.63% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  23.16% { opacity: 1; transform: scale(1.3); animation-timing-function: steps(1, end); }
  23.26% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  90.53%, 100% { opacity: 1; transform: none; }
}
@keyframes la-folder-open-dot-ink {
  0%, 18.95% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  19.05% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  45.26%, 67.37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  92.74%, 100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-folder-open-dot-hole {
  0%, 23.16% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11%, 73.68% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.53%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-open-dot .la-folder-open-dot__dot, .la-folder-open-dot .la-folder-open-dot__fx-ink, .la-folder-open-dot .la-folder-open-dot__fx-hole { animation: none !important; } }
`

export function FolderOpenDotIcon({ size = 24, animate, className, ...props }: FolderOpenDotIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-folder-open-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-folder-open-dot-front-${uid}`}>
          <path d="M6 14l1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-1-.3z" />
        </clipPath>
        <mask id={`la-folder-open-dot-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-folder-open-dot__fx-hole" cx="14" cy="15" r="2.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle className="la-folder-open-dot__dot" cx="14" cy="15" r="1" />
      <g mask={`url(#la-folder-open-dot-ink-${uid})`}>
        <g clipPath={`url(#la-folder-open-dot-front-${uid})`}>
          <circle className="la-folder-open-dot__fx-ink" cx="14" cy="15" r="12" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" />
    </svg>
  )
}

export default FolderOpenDotIcon
