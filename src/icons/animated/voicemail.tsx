import { useId, type SVGProps } from 'react'

export interface VoicemailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leave a message after the beep: the two reels turn out to be a cassette from the answering machine, which snaps in
// around them; they start to turn, the message is recorded on it, and they run down and stop.
const css = `
.la-voicemail .la-voicemail__fx-tape { opacity: 0; }
.la-voicemail .la-voicemail__fx-tape-in { transform-box: view-box; transform-origin: 12px 12.4px; }
.la-voicemail .la-voicemail__reel1 { transform-box: view-box; transform-origin: 6px 12px; }
.la-voicemail .la-voicemail__reel2 { transform-box: view-box; transform-origin: 18px 12px; }
.la-voicemail:hover .la-voicemail__reels, .la-voicemail.la-on .la-voicemail__reels { animation: la-voicemail-reels 1.2s steps(1, end) both; }
.la-voicemail:hover .la-voicemail__fx-tape, .la-voicemail.la-on .la-voicemail__fx-tape { animation: la-voicemail-fx-tape 1.2s steps(1, end) both; }
.la-voicemail:hover .la-voicemail__fx-tape-in, .la-voicemail.la-on .la-voicemail__fx-tape-in { animation: la-voicemail-fx-tape-in 1.2s both; }
.la-voicemail:hover .la-voicemail__reel1, .la-voicemail.la-on .la-voicemail__reel1, .la-voicemail:hover .la-voicemail__reel2, .la-voicemail.la-on .la-voicemail__reel2 { animation: la-voicemail-reel1 1.2s both; }
@keyframes la-voicemail-reels {
  0% { opacity: 1; }
  5% { opacity: 0; }
  90.83%, 100% { opacity: 1; }
}
@keyframes la-voicemail-fx-tape {
  0% { opacity: 0; }
  5% { opacity: 1; }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-voicemail-fx-tape-in {
  0% { transform: scale(.8); animation-timing-function: steps(1, end); }
  5% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: none; animation-timing-function: steps(1, end); }
  84.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83%, 100% { transform: scale(.8); }
}
@keyframes la-voicemail-reel1 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  25% { transform: rotate(80deg); animation-timing-function: linear; }
  71.67% { transform: rotate(440deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  86.67% { transform: rotate(480deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-voicemail .la-voicemail__reels, .la-voicemail .la-voicemail__fx-tape, .la-voicemail .la-voicemail__fx-tape-in, .la-voicemail .la-voicemail__reel1, .la-voicemail .la-voicemail__reel2 { animation: none !important; } }
`

export function VoicemailIcon({ size = 24, animate, className, ...props }: VoicemailIconProps) {
  const id = `la-voicemail-${useId().replace(/\W/g, '')}`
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
      className={`la-voicemail${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-tape`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle cx="6" cy="12" r="3.6" fill="#000" stroke="none" />
          <circle cx="18" cy="12" r="3.6" fill="#000" stroke="none" />
          <path stroke="#000" strokeWidth={1.8} d="M8 18.2h8" />
        </mask>
      </defs>
      <g className="la-voicemail__reels">
        <circle cx="6" cy="12" r="4" />
        <circle cx="18" cy="12" r="4" />
        <line x1="6" x2="18" y1="16" y2="16" />
      </g>
      <g className="la-voicemail__fx-tape">
        <g className="la-voicemail__fx-tape-in">
          <rect className="la-voicemail__fx-tape-in-art" mask={`url(#${id}-tape)`} x=".8" y="4.4" width="22.4" height="16.6" rx="2.4" fill="currentColor" stroke="none" />
          <path className="la-voicemail__fx-tape-in-art la-voicemail__reel1" strokeWidth={1.8} d="M6 12L6.00 9.60M6 12L8.08 13.20M6 12L3.92 13.20" />
          <path className="la-voicemail__fx-tape-in-art la-voicemail__reel2" strokeWidth={1.8} d="M18 12L18.00 9.60M18 12L20.08 13.20M18 12L15.92 13.20" />
        </g>
      </g>
    </svg>
  )
}

export default VoicemailIcon
