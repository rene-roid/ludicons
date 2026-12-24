import { useId, type SVGProps } from 'react'

export interface PocketKnifeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Folded and flicked open: the corkscrew and the blade swing round their rivets and disappear into the handle, it is
// shut for a moment, then the blade swings out again and the corkscrew follows.
const css = `
.la-pocket-knife__blade { transform-box: view-box; transform-origin: 18px 6px; }
.la-pocket-knife__screw { transform-box: view-box; transform-origin: 6px 18px; }
.la-pocket-knife:hover .la-pocket-knife__screw, .la-pocket-knife.la-on .la-pocket-knife__screw { animation: la-pocket-knife-screw 1s both; }
.la-pocket-knife:hover .la-pocket-knife__blade, .la-pocket-knife.la-on .la-pocket-knife__blade { animation: la-pocket-knife-blade 1s both; }
.la-pocket-knife:hover .la-pocket-knife__handle, .la-pocket-knife.la-on .la-pocket-knife__handle { animation: la-pocket-knife-handle 1s both; }
@keyframes la-pocket-knife-screw {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 58% { transform: rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-pocket-knife-blade {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26%, 40% { transform: rotate(45deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-pocket-knife-handle {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translate(-.7px, .7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pocket-knife .la-pocket-knife__screw, .la-pocket-knife .la-pocket-knife__blade, .la-pocket-knife .la-pocket-knife__handle { animation: none !important; } }
`

export function PocketKnifeIcon({ size = 24, animate, className, ...props }: PocketKnifeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outsideId = `la-pocket-knife-outside-${uid}`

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
      className={`la-pocket-knife${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outsideId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <path fill="black" d="M20.83 8.83a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z" />
        </mask>
      </defs>
      <g mask={`url(#${outsideId})`}>
        <path className="la-pocket-knife__screw" d="M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2-2 1-2 2 2 1 2 2" />
        <path className="la-pocket-knife__blade" d="M18 11.66V22a4 4 0 0 0 4-4V6" />
      </g>
      <g className="la-pocket-knife__handle">
        <path d="M18 6h.01" />
        <path d="M6 18h.01" />
        <path d="M20.83 8.83a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z" />
      </g>
    </svg>
  )
}

export default PocketKnifeIcon
