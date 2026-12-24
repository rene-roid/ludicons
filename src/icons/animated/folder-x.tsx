import { useId, type SVGProps } from 'react'

export interface FolderXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not in here: a page tries to slip into the folder while the X is lifted, but the X slams down, bold, the folder jolts, and the page is spat back out, tumbling away.
const css = `
.la-folder-x { overflow: visible; }
.la-folder-x__x { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-x__fx-page { transform-box: view-box; transform-origin: 16.2px 11px; opacity: 0; }
.la-folder-x:hover .la-folder-x__fx-page, .la-folder-x.la-on .la-folder-x__fx-page { animation: la-folder-x-spat 1.05s both; }
.la-folder-x:hover .la-folder-x__x, .la-folder-x.la-on .la-folder-x__x { animation: la-folder-x-slam 1.05s both; }
.la-folder-x:hover .la-folder-x__folder, .la-folder-x.la-on .la-folder-x__folder { animation: la-folder-x-thud 1.05s both; }
@keyframes la-folder-x-spat {
  0% { transform: translateY(-18px) scale(.3); opacity: 0; animation-timing-function: steps(1, end); }
  2% { transform: translateY(-18px) scale(.3); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translateY(-15px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  40%, 45% { transform: translateY(-5px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translate(3px, -20px) rotate(80deg); opacity: 1; animation-timing-function: ease-in; }
  78% { transform: translate(6px, -23px) rotate(170deg) scale(.1); opacity: 1; animation-timing-function: steps(1, end); }
  78.1%, 100% { transform: translate(6px, -23px) rotate(170deg) scale(.1); opacity: 0; }
}
@keyframes la-folder-x-slam {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  28%, 38% { transform: translateY(-1.6px) rotate(-18deg); stroke-width: 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 60% { transform: scale(1.35); stroke-width: 2.6; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-folder-x-thud {
  0%, 44% { transform: none; animation-timing-function: steps(1, end); }
  45% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-x .la-folder-x__fx-page, .la-folder-x .la-folder-x__x, .la-folder-x .la-folder-x__folder { animation: none !important; } }
`

export function FolderXIcon({ size = 24, animate, className, ...props }: FolderXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-x-slot-${uid}`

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
      className={`la-folder-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
      </defs>
      <g className="la-folder-x__folder">
        <g mask={`url(#${slotId})`}>
          <path className="la-folder-x__fx-page" d="M13 7h4.4l2 2v6h-6.4z" />
        </g>
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        <g className="la-folder-x__x">
          <path d="m9.5 10.5 5 5" />
          <path d="m14.5 10.5-5 5" />
        </g>
      </g>
    </svg>
  )
}

export default FolderXIcon
