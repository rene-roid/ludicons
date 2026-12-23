import { useId, type SVGProps } from 'react'

export interface FolderHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Loved: the heart thumps twice, swelling up over the folder out of its corner (a halo mask keeps the outlines apart).
const css = `
.la-folder-heart__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-heart__heart, .la-folder-heart__halo { transform-box: view-box; transform-origin: 22.3px 22px; }
.la-folder-heart:hover .la-folder-heart__folder, .la-folder-heart.la-on .la-folder-heart__folder { animation: la-folder-heart-hop .42s both; }
.la-folder-heart:hover .la-folder-heart__heart, .la-folder-heart.la-on .la-folder-heart__heart { animation: la-folder-heart-beat 1.1s both; }
.la-folder-heart:hover .la-folder-heart__halo, .la-folder-heart.la-on .la-folder-heart__halo { animation: la-folder-heart-beat-halo 1.1s both; }
@keyframes la-folder-heart-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-heart-beat {
  0%, 18% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  31% { transform: scale(1.38); stroke-width: 1.45px; animation-timing-function: ease-in-out; }
  45% { transform: scale(1.04); stroke-width: 1.92px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57% { transform: scale(1.38); stroke-width: 1.45px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-folder-heart-beat-halo {
  0%, 18% { transform: none; stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  31% { transform: scale(1.38); stroke-width: 2.90px; animation-timing-function: ease-in-out; }
  45% { transform: scale(1.04); stroke-width: 3.85px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57% { transform: scale(1.38); stroke-width: 2.90px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  86%, 100% { transform: none; stroke-width: 4px; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-heart .la-folder-heart__folder, .la-folder-heart .la-folder-heart__heart, .la-folder-heart .la-folder-heart__halo { animation: none !important; } }
`

export function FolderHeartIcon({ size = 24, animate, className, ...props }: FolderHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-folder-heart-halo-${uid}`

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
      className={`la-folder-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <path className="la-folder-heart__halo" fill="black" stroke="black" strokeWidth={4} d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </mask>
      </defs>
      <g className="la-folder-heart__folder">
        <g mask={`url(#${haloId})`}>
          <path d="M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417" />
        </g>
        <path className="la-folder-heart__heart" d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      </g>
    </svg>
  )
}

export default FolderHeartIcon
