import { useId, type SVGProps } from 'react'

export interface FolderHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full of love: the heart thumps twice, turning solid on each beat, and every thump sends a little heart floating up out of the folder.
const css = `
.la-folder-heart { overflow: visible; }
.la-folder-heart__heart, .la-folder-heart__halo { transform-box: view-box; transform-origin: 20.5px 21px; }
.la-folder-heart__fx-1, .la-folder-heart__fx-2 { transform-box: view-box; transform-origin: 18px 18px; opacity: 0; }
.la-folder-heart:hover .la-folder-heart__heart, .la-folder-heart.la-on .la-folder-heart__heart { animation: la-folder-heart-beat 1.15s both; }
.la-folder-heart:hover .la-folder-heart__halo, .la-folder-heart.la-on .la-folder-heart__halo { animation: la-folder-heart-beat 1.15s both; }
.la-folder-heart:hover .la-folder-heart__fx-1, .la-folder-heart.la-on .la-folder-heart__fx-1 { animation: la-folder-heart-float-1 1.15s both; }
.la-folder-heart:hover .la-folder-heart__fx-2, .la-folder-heart.la-on .la-folder-heart__fx-2 { animation: la-folder-heart-float-2 1.15s both; }
@keyframes la-folder-heart-beat {
  0% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 18% { transform: scale(1.3); fill: currentColor; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  30% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 48% { transform: scale(1.3); fill: currentColor; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  64%, 100% { transform: none; fill: transparent; }
}
@keyframes la-folder-heart-float-1 {
  0%, 10% { transform: translate(-4px, -7px) scale(.55); opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  40% { transform: translate(-4px, -18.5px) scale(.55); opacity: 1; animation-timing-function: ease-in; }
  54% { transform: translate(-4px, -21px) scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  55%, 100% { transform: translate(-4px, -21px) scale(.2); opacity: 0; }
}
@keyframes la-folder-heart-float-2 {
  0%, 40% { transform: translate(0.6000000000000014px, -7px) scale(.55); opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  70% { transform: translate(0.6000000000000014px, -18.5px) scale(.55); opacity: 1; animation-timing-function: ease-in; }
  84% { transform: translate(0.6000000000000014px, -21px) scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  85%, 100% { transform: translate(0.6000000000000014px, -21px) scale(.2); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-heart .la-folder-heart__heart, .la-folder-heart .la-folder-heart__halo, .la-folder-heart .la-folder-heart__fx-1, .la-folder-heart .la-folder-heart__fx-2 { animation: none !important; } }
`

export function FolderHeartIcon({ size = 24, animate, className, ...props }: FolderHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-heart-slot-${uid}`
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
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
        <mask id={haloId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <path className="la-folder-heart__halo" stroke="black" strokeWidth={5} fill="black" d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </mask>
      </defs>
      <g mask={`url(#${slotId})`} fill="currentColor">
        <path className="la-folder-heart__fx-1" d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        <path className="la-folder-heart__fx-2" d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      </g>
      <g mask={`url(#${haloId})`}>
        <path d="M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417" />
      </g>
      <path className="la-folder-heart__heart" d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
    </svg>
  )
}

export default FolderHeartIcon
