import { type SVGProps, useId } from 'react'

export interface HandshakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It is a deal: the clasped hands are pumped down hard twice, and as they meet the second time the warmth of the
// grip spreads through both hands until they are one solid shape with the fingers drawn in white; one more shake to
// seal it, and it lets go.
const css = `
.la-handshake .la-handshake__fx-warm { opacity: 0; transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-handshake:hover .la-handshake__hands, .la-handshake.la-on .la-handshake__hands { animation: la-handshake-pump 1.2s both; }
.la-handshake:hover .la-handshake__fx-warm, .la-handshake.la-on .la-handshake__fx-warm { animation: la-handshake-warm 1.2s both; }
@keyframes la-handshake-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.83% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.17% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67%, 100% { transform: none; }
}
@keyframes la-handshake-warm {
  0% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: scale(0.03); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  71.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  90.83% { opacity: 1; transform: scale(0.08); animation-timing-function: steps(1, end); }
  90.92%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-handshake .la-handshake__hands, .la-handshake .la-handshake__fx-warm { animation: none !important; } }
`

export function HandshakeIcon({ size = 24, animate, className, ...props }: HandshakeIconProps) {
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
      className={`la-handshake${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-handshake-warm-${uid}`}>
          <circle className="la-handshake__fx-warm" cx="12" cy="11" r="13.5" />
        </clipPath>
        <clipPath id={`la-handshake-hands-${uid}`}>
          <path d="M3 4H11A5.79 5.79 0 0 1 17.37 3.82l.47.28a2 2 0 0 0 1.42.25L21 4l1 10h-2l-.5-.5A2.12 2.12 0 0 1 16.5 16.5L16 16A2.12 2.12 0 0 1 13 19L11.5 17.5A2.12 2.12 0 0 1 8.5 20.5L2 14z" />
        </clipPath>
        <mask id={`la-handshake-lines-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g clipPath={`url(#la-handshake-warm-${uid})`}>
            <path stroke="#000" strokeWidth={1.8} d="M18.4 12.4 15.62 9.62a3 3 0 0 0-4.24 0l-.88.88a2.12 2.12 0 0 1-3-3l2.2-2.2M11 17l1.2 1.2M14 14l1.6 1.6" />
          </g>
        </mask>
      </defs>
      <g className="la-handshake__hands">
        <g mask={`url(#la-handshake-lines-${uid})`}>
          <g clipPath={`url(#la-handshake-hands-${uid})`}>
            <circle className="la-handshake__fx-warm" cx="12" cy="11" r="13.5" fill="currentColor" stroke="none" />
          </g>
          <path d="m11 17 2 2a1 1 0 1 0 3-3" />
          <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path d="m21 3 1 11h-2" />
          <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
          <path d="M3 4h8" />
        </g>
      </g>
    </svg>
  )
}

export default HandshakeIcon
