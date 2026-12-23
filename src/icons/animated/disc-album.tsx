import { type SVGProps, useId } from 'react'

export interface DiscAlbumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put a record on: the sleeve moves over and the black vinyl slides out of it, spins with the light running round its
// grooves, and slips back in.
const css = `
.la-disc-album { overflow: visible; }
.la-disc-album .la-disc-album__fx-vinyl { opacity: 0; }
.la-disc-album .la-disc-album__grooves { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc-album:hover .la-disc-album__sleeve, .la-disc-album.la-on .la-disc-album__sleeve { animation: la-disc-album-sleeve 1.25s both; }
.la-disc-album:hover .la-disc-album__fx-vinyl, .la-disc-album.la-on .la-disc-album__fx-vinyl { animation: la-disc-album-vinyl 1.25s both; }
.la-disc-album:hover .la-disc-album__grooves, .la-disc-album.la-on .la-disc-album__grooves { animation: la-disc-album-spin 1.25s both; }
.la-disc-album:hover .la-disc-album__edge, .la-disc-album.la-on .la-disc-album__edge { animation: la-disc-album-edge 1.25s both; }
@keyframes la-disc-album-sleeve {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: translate(-2px, 0px); }
  80% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { transform: none; }
  100% { transform: none; }
}
@keyframes la-disc-album-vinyl {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30.4% { opacity: 1; transform: translate(10.5px, 0px); }
  67.2% { opacity: 1; transform: translate(10.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  88.08% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-disc-album-spin {
  0% { transform: rotate(0deg); }
  16% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80% { transform: rotate(540deg); }
  99.68% { transform: rotate(540deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-disc-album-edge {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: translate(-2px, 0px); }
  80% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-disc-album .la-disc-album__sleeve, .la-disc-album .la-disc-album__fx-vinyl, .la-disc-album .la-disc-album__grooves, .la-disc-album .la-disc-album__edge { animation: none !important; } }
`

export function DiscAlbumIcon({ size = 24, animate, className, ...props }: DiscAlbumIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outId = `la-disc-album-out-${uid}`
  const grooveId = `la-disc-album-groove-${uid}`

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
      className={`la-disc-album${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the record shows only past the sleeve's edge; the light on its grooves and its hole are cut out of the black */}
        <clipPath id={outId}>
          <rect className="la-disc-album__edge" x="23.200" y="-6" width="30" height="36" />
        </clipPath>
        <mask id={grooveId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="12" r="1.500" fill="#000" stroke="none" />
          <path className="la-disc-album__grooves" stroke="#000" strokeWidth={1.4} d="M12 6.800a5.200 5.200 0 0 1 5.200 5.200M12 17.200a5.200 5.200 0 0 1-5.200-5.200" />
        </mask>
      </defs>
      <g clipPath={`url(#${outId})`}>
        <g className="la-disc-album__fx-vinyl">
          <circle className="la-disc-album__fx-vinyl-disc" cx="12" cy="12" r="8.2" fill="currentColor" stroke="none" mask={`url(#${grooveId})`} />
        </g>
      </g>
      <g className="la-disc-album__sleeve">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <circle cx="12" cy="12" r="5" />
        <path d="M12 12h.01" />
      </g>
    </svg>
  )
}

export default DiscAlbumIcon
