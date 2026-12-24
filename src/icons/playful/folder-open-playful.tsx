import { useId, type SVGProps } from 'react'

export interface FolderOpenPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something in there wants out: a page folded into a paper plane shoots up out of the open folder, flies a loop above it and dives nose first back in behind the front, which gives a thud.
const css = `
.la-folder-open-playful { overflow: visible; }
.la-folder-open-playful__fx-plane { offset-path: path("M10.5 15C11 8 13.5 3 17.5 0C22 -3.5 20 -9 14.5 -8.3C8 -7.5 9 0 12.5 15"); offset-rotate: auto; offset-anchor: 0 0; offset-distance: 0%; opacity: 0; }
.la-folder-open-playful:hover .la-folder-open-playful__fx-plane, .la-folder-open-playful.la-on .la-folder-open-playful__fx-plane { animation: la-folder-open-playful-fly 1.2s both; }
.la-folder-open-playful:hover .la-folder-open-playful__folder, .la-folder-open-playful.la-on .la-folder-open-playful__folder { animation: la-folder-open-playful-kick 1.2s both; }
@keyframes la-folder-open-playful-fly {
  0% { offset-distance: 0%; opacity: 0; animation-timing-function: steps(1, end); }
  7% { offset-distance: 0%; opacity: 1; animation-timing-function: cubic-bezier(.2, .5, .5, .8); }
  44% { offset-distance: 58%; opacity: 1; animation-timing-function: cubic-bezier(.4, .3, .8, .7); }
  74% { offset-distance: 100%; opacity: 1; animation-timing-function: steps(1, end); }
  74.1%, 100% { offset-distance: 100%; opacity: 0; }
}
@keyframes la-folder-open-playful-kick {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  26%, 70.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-open-playful .la-folder-open-playful__fx-plane, .la-folder-open-playful .la-folder-open-playful__folder { animation: none !important; } }
`

export function FolderOpenPlayfulIcon({ size = 24, animate, className, ...props }: FolderOpenPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-open-playful-behind-${uid}`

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
      className={`la-folder-open-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-18" width="52" height="42">
          <rect x="-14" y="-18" width="52" height="27" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <g className="la-folder-open-playful__fx-plane" fill="currentColor" stroke="none">
          <path className="la-folder-open-playful__fx-plane-l" d="M6-.5-4.4-4.9q-.9-.4-.6.6L-3.6-.5z" />
          <path className="la-folder-open-playful__fx-plane-r" d="M6 .5-4.4 4.9q-.9.4-.6-.6L-3.6.5z" />
        </g>
      </g>
      <path className="la-folder-open-playful__folder" d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
    </svg>
  )
}

export default FolderOpenPlayfulIcon
