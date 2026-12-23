import { type SVGProps, useId } from 'react'

export interface UserRoundKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Let me out: a door slams shut on the person, whose eyes peer out through the peephole slot; they spot the key as it
// swings up, drives into the keyhole and turns, and the door opens on its hinge with the person standing there again.
const css = `
.la-user-round-key .la-user-round-key__fx-eyes { opacity: 0; }
.la-user-round-key .la-user-round-key__key, .la-user-round-key .la-user-round-key__keycut { transform-box: view-box; transform-origin: 19px 19px; }
.la-user-round-key .la-user-round-key__shade, .la-user-round-key .la-user-round-key__keyshade { transform: scale(0); transform-box: view-box; transform-origin: 1px 12px; }
.la-user-round-key .la-user-round-key__fx-door { opacity: 0; transform-box: view-box; transform-origin: 1px 12px; }
.la-user-round-key:hover .la-user-round-key__fx-door, .la-user-round-key.la-on .la-user-round-key__fx-door { animation: la-user-round-key-door 1.3s both; }
.la-user-round-key:hover .la-user-round-key__shade, .la-user-round-key.la-on .la-user-round-key__shade { animation: la-user-round-key-shade 1.3s both; }
.la-user-round-key:hover .la-user-round-key__keyshade, .la-user-round-key.la-on .la-user-round-key__keyshade { animation: la-user-round-key-shade 1.3s both; }
.la-user-round-key:hover .la-user-round-key__key, .la-user-round-key.la-on .la-user-round-key__key { animation: la-user-round-key-key 1.3s both; }
.la-user-round-key:hover .la-user-round-key__keycut, .la-user-round-key.la-on .la-user-round-key__keycut { animation: la-user-round-key-key 1.3s both; }
.la-user-round-key:hover .la-user-round-key__bit, .la-user-round-key.la-on .la-user-round-key__bit { animation: la-user-round-key-bit 1.3s steps(1, end) both; }
.la-user-round-key:hover .la-user-round-key__fx-eyes, .la-user-round-key.la-on .la-user-round-key__fx-eyes { animation: la-user-round-key-eyes 1.3s both; }
@keyframes la-user-round-key-door {
  0%, 3.25% { opacity: 0; transform: scaleX(.1); animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: scaleX(.1); animation-timing-function: steps(1, start); }
  80.08%, 100% { opacity: 0; transform: scaleX(.1); }
}
@keyframes la-user-round-key-shade {
  0%, 3.25% { transform: scale(0); animation-timing-function: steps(1, end); }
  3.33% { transform: scaleX(.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: scaleX(.1); animation-timing-function: steps(1, start); }
  80.08%, 100% { transform: scale(0); }
}
@keyframes la-user-round-key-key {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: translate(2px, -4.5px) rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37%, 44% { transform: translate(-1.50px, -4.50px) rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  49% { transform: translate(-1.69px, -2.93px) rotate(-76deg); animation-timing-function: cubic-bezier(0, 0, .4, 1); }
  54%, 66% { transform: translate(-2.26px, -1.45px) rotate(-62deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91%, 100% { transform: none; }
}
@keyframes la-user-round-key-bit {
  0% { opacity: 1; }
  36.5% { opacity: 0; }
  70%, 100% { opacity: 1; }
}
@keyframes la-user-round-key-eyes {
  0%, 20% { opacity: 1; transform: translateX(-1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 44% { opacity: 1; transform: translateX(1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 100% { opacity: 1; transform: translate(1.1px, .5px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-key .la-user-round-key__fx-door, .la-user-round-key .la-user-round-key__shade, .la-user-round-key .la-user-round-key__keyshade, .la-user-round-key .la-user-round-key__key, .la-user-round-key .la-user-round-key__keycut, .la-user-round-key .la-user-round-key__bit, .la-user-round-key .la-user-round-key__fx-eyes { animation: none !important; } }
`

export function UserRoundKeyIcon({ size = 24, animate, className, ...props }: UserRoundKeyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-user-round-key-cut-${uid}`
  const behindId = `la-user-round-key-behind-${uid}`
  const outsideId = `la-user-round-key-outside-${uid}`
  const inlockId = `la-user-round-key-inlock-${uid}`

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
        <clipPath id={inlockId}>
          <rect x="12.5" y="0" width="11.5" height="24" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g clipPath={`url(#${inlockId})`}>
            <g className="la-user-round-key__keycut" stroke="black">
              <path d="M19 11v6" />
              <path className="la-user-round-key__bit" d="M19 13h2" />
              <circle cx="19" cy="19" r="2" />
            </g>
          </g>
        </mask>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-user-round-key__shade" x="1" y="2" width="15.2" height="20" fill="black" stroke="none" />
        </mask>
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-user-round-key__keyshade" x="1" y="2" width="13.5" height="20" fill="black" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <path d="M2 21a8 8 0 0 1 12.868-6.349" />
        <circle cx="10" cy="8" r="5" />
      </g>
      <g mask={`url(#${cutId})`}>
        <g className="la-user-round-key__fx-door">
          <path className="la-user-round-key__fx-door-leaf" fill="currentColor" fillRule="evenodd" stroke="none" d="M1 22V3a1 1 0 0 1 1-1h11.5a1 1 0 0 1 1 1v19zM4.5 4.6a1 1 0 0 0-1 1v2.6a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V5.6a1 1 0 0 0-1-1zM11 12.8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4z" />
          <path className="la-user-round-key__fx-eyes" d="M6.5 6.8v.2M9.5 6.8v.2" />
        </g>
      </g>
      <g mask={`url(#${outsideId})`}>
        <g className="la-user-round-key__key">
          <path d="M19 11v6" />
          <path className="la-user-round-key__bit" d="M19 13h2" />
          <circle cx="19" cy="19" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default UserRoundKeyIcon
