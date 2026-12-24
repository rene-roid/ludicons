import { type SVGProps, useId } from 'react'

export interface UserRoundClockPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Kept waiting: the hands of the clock race round and round while the person blinks and grows a beard, longer and
// longer, right down to the chest; the clock stops and the beard is whisked off, good as new. Lucide draws both hands
// as one path, so it is hidden while two __fx stand-ins do the turning.
const css = `
.la-user-round-clock-playful .la-user-round-clock-playful__fx-hands { opacity: 0; }
.la-user-round-clock-playful .la-user-round-clock-playful__fx-hands-long { transform-box: view-box; transform-origin: 17px 17.2px; }
.la-user-round-clock-playful .la-user-round-clock-playful__fx-hands-short { transform-box: view-box; transform-origin: 17px 17.2px; }
.la-user-round-clock-playful .la-user-round-clock-playful__beard { transform: scale(0); transform-box: view-box; transform-origin: 10px 7.5px; }
.la-user-round-clock-playful .la-user-round-clock-playful__fx-beard { transform: scale(0); transform-box: view-box; transform-origin: 10px 7.5px; }
.la-user-round-clock-playful .la-user-round-clock-playful__fx-eyes { opacity: 0; }
.la-user-round-clock-playful:hover .la-user-round-clock-playful__hands, .la-user-round-clock-playful.la-on .la-user-round-clock-playful__hands { animation: la-user-round-clock-playful-real 1.25s steps(1, end) both; }
.la-user-round-clock-playful:hover .la-user-round-clock-playful__fx-hands, .la-user-round-clock-playful.la-on .la-user-round-clock-playful__fx-hands { animation: la-user-round-clock-playful-hands 1.25s steps(1, end) both; }
.la-user-round-clock-playful:hover .la-user-round-clock-playful__fx-hands-long, .la-user-round-clock-playful.la-on .la-user-round-clock-playful__fx-hands-long { animation: la-user-round-clock-playful-long 1.25s both; }
.la-user-round-clock-playful:hover .la-user-round-clock-playful__fx-hands-short, .la-user-round-clock-playful.la-on .la-user-round-clock-playful__fx-hands-short { animation: la-user-round-clock-playful-short 1.25s both; }
.la-user-round-clock-playful:hover .la-user-round-clock-playful__fx-beard, .la-user-round-clock-playful.la-on .la-user-round-clock-playful__fx-beard { animation: la-user-round-clock-playful-beard 1.25s both; }
.la-user-round-clock-playful:hover .la-user-round-clock-playful__beard, .la-user-round-clock-playful.la-on .la-user-round-clock-playful__beard { animation: la-user-round-clock-playful-beard 1.25s both; }
.la-user-round-clock-playful:hover .la-user-round-clock-playful__fx-eyes, .la-user-round-clock-playful.la-on .la-user-round-clock-playful__fx-eyes { animation: la-user-round-clock-playful-eyes 1.25s steps(1, end) both; }
@keyframes la-user-round-clock-playful-hands {
  0% { opacity: 0; }
  3.2% { opacity: 1; }
  70.4% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-user-round-clock-playful-eyes {
  0% { opacity: 0; }
  4.8% { opacity: 1; }
  41.6% { opacity: 0; }
  48.8% { opacity: 1; }
  90.4% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-user-round-clock-playful-real {
  0% { opacity: 1; }
  3.2% { opacity: 0; }
  70.4% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-user-round-clock-playful-long {
  0% { transform: none; }
  3.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  70.4% { transform: rotate(1080deg); }
  100% { transform: rotate(1080deg); }
}
@keyframes la-user-round-clock-playful-short {
  0% { transform: none; }
  3.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  70.4% { transform: rotate(360deg); }
  100% { transform: rotate(360deg); }
}
@keyframes la-user-round-clock-playful-beard {
  0% { transform: scale(0); }
  11.12% { transform: scale(0); }
  11.2% { transform: scale(1, .15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: scale(1, .4); animation-timing-function: linear; }
  65.6% { transform: none; }
  78.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.4% { transform: scale(1, .15); }
  86.48% { transform: scale(0); }
  100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-clock-playful .la-user-round-clock-playful__hands, .la-user-round-clock-playful .la-user-round-clock-playful__fx-hands, .la-user-round-clock-playful .la-user-round-clock-playful__fx-hands-long, .la-user-round-clock-playful .la-user-round-clock-playful__fx-hands-short, .la-user-round-clock-playful .la-user-round-clock-playful__fx-beard, .la-user-round-clock-playful .la-user-round-clock-playful__beard, .la-user-round-clock-playful .la-user-round-clock-playful__fx-eyes { animation: none !important; } }
`

export function UserRoundClockPlayfulIcon({ size = 24, animate, className, ...props }: UserRoundClockPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clockId = `la-user-round-clock-playful-clock-${uid}`
  const shoulderId = `la-user-round-clock-playful-shoulder-${uid}`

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
      className={`la-user-round-clock-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clockId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle cx="17" cy="17" r="7" fill="black" stroke="none" />
        </mask>
        <mask id={shoulderId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-user-round-clock-playful__beard" fill="black" stroke="black" strokeWidth={2.500} d="M4 7.500h2.800c0 3 1.200 3.700 3.200 3.700s3.200-.700 3.200-3.700H16v2q0 7-3 10.200-1 1.300-2.700 2.300-5.800-4-6.300-12.500z" />
        </mask>
      </defs>
      <path className="la-user-round-clock-playful__hands" d="M17 15.5v1.7l1 .625" />
      <g className="la-user-round-clock-playful__fx-hands">
        <path className="la-user-round-clock-playful__fx-hands-long" d="M17 17.2v-1.7" />
        <path className="la-user-round-clock-playful__fx-hands-short" d="m17 17.2 1 .625" />
      </g>
      <g mask={`url(#${shoulderId})`}>
        <path d="M2 21a8 8 0 0 1 6.898-7.924" />
      </g>
      <path d="M8.987 12.897a5 5 0 1 1 6.008-4.673" />
      <circle cx="17" cy="17" r="5" />
      <path className="la-user-round-clock-playful__fx-eyes" strokeWidth={1.8} d="M8.3 7.3h.01M11.7 7.3h.01" />
      <g mask={`url(#${clockId})`}>
        <path className="la-user-round-clock-playful__fx-beard" fill="currentColor" stroke="none" d="M4 7.5h2.8c0 3 1.2 3.7 3.2 3.7s3.2-.7 3.2-3.7H16v2q0 7-3 10.2-1 1.3-2.7 2.3-5.8-4-6.3-12.5z" />
      </g>
    </svg>
  )
}

export default UserRoundClockPlayfulIcon
