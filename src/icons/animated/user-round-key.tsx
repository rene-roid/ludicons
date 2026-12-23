import { type SVGProps, useId } from 'react'

export interface UserRoundKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Let in: a door slams shut on the person, the key swings up level, drives into its keyhole and turns, and the door
// opens on its hinge with the person standing there again.
const css = `
.la-user-round-key .la-user-round-key__key, .la-user-round-key .la-user-round-key__keycut { transform-box: view-box; transform-origin: 19px 19px; }
.la-user-round-key .la-user-round-key__shade { transform: scale(0); transform-box: view-box; transform-origin: 1px 12px; }
.la-user-round-key .la-user-round-key__fx-door { opacity: 0; transform-box: view-box; transform-origin: 1px 12px; }
.la-user-round-key:hover .la-user-round-key__fx-door, .la-user-round-key.la-on .la-user-round-key__fx-door { animation: la-user-round-key-door 1.2s both; }
.la-user-round-key:hover .la-user-round-key__shade, .la-user-round-key.la-on .la-user-round-key__shade { animation: la-user-round-key-shade 1.2s both; }
.la-user-round-key:hover .la-user-round-key__key, .la-user-round-key.la-on .la-user-round-key__key { animation: la-user-round-key-key 1.2s both; }
.la-user-round-key:hover .la-user-round-key__keycut, .la-user-round-key.la-on .la-user-round-key__keycut { animation: la-user-round-key-key 1.2s both; }
@keyframes la-user-round-key-door {
  0% { opacity: 0; transform: scaleX(.1); }
  3.25% { opacity: 0; transform: scaleX(.1); }
  3.33% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { opacity: 1; transform: none; }
  63.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17% { opacity: 1; transform: scaleX(.1); }
  79.25% { opacity: 0; transform: scaleX(.1); }
  100% { opacity: 0; transform: scaleX(.1); }
}
@keyframes la-user-round-key-shade {
  0% { transform: scale(0); }
  3.25% { transform: scale(0); }
  3.33% { transform: scaleX(.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { transform: none; }
  63.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17% { transform: scaleX(.1); }
  79.25% { transform: scale(0); }
  100% { transform: scale(0); }
}
@keyframes la-user-round-key-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translate(2px, -7.5px) rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { transform: translate(0px, -7.5px) rotate(-90deg); }
  39.17% { transform: translate(0px, -7.5px) rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  46.67% { transform: translate(-.75px, -4.12px) rotate(-65deg); animation-timing-function: cubic-bezier(0, 0, .4, 1); }
  54.17% { transform: translate(-2.9px, -1.4px) rotate(-40deg); }
  63.33% { transform: translate(-2.9px, -1.4px) rotate(-40deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-key .la-user-round-key__fx-door, .la-user-round-key .la-user-round-key__shade, .la-user-round-key .la-user-round-key__key, .la-user-round-key .la-user-round-key__keycut { animation: none !important; } }
`

export function UserRoundKeyIcon({ size = 24, animate, className, ...props }: UserRoundKeyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-user-round-key-cut-${uid}`
  const behindId = `la-user-round-key-behind-${uid}`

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
      className={`la-user-round-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-user-round-key__keycut" stroke="black">
            <path d="M19 11v6" />
          <path d="M19 13h2" />
          <circle cx="19" cy="19" r="2" />
          </g>
        </mask>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-user-round-key__shade" x="1" y="2" width="15" height="20" fill="black" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <path d="M2 21a8 8 0 0 1 12.868-6.349" />
        <circle cx="10" cy="8" r="5" />
      </g>
      <g mask={`url(#${cutId})`}>
        <g className="la-user-round-key__fx-door">
          <path className="la-user-round-key__fx-door-leaf" fill="currentColor" fillRule="evenodd" stroke="none" d="M1 22V3a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v19zM10.5 10a1.5 1.5 0 0 0-.8 2.77V14.5h1.6v-1.73a1.5 1.5 0 0 0-.8-2.77z" />
        </g>
      </g>
      <g mask={`url(#${behindId})`}>
        <g className="la-user-round-key__key">
          <path d="M19 11v6" />
        <path d="M19 13h2" />
        <circle cx="19" cy="19" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default UserRoundKeyIcon
