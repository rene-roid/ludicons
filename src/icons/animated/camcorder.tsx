import { useId, type SVGProps } from 'react'

export interface CamcorderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tape in, roll: a cassette (its two reel holes showing) pops up out of the slot in the top of the body, hangs there a
// moment and slides back down into it; the moment it is all the way in, the record light comes on in the body and
// blinks: on, off, on, while it films.
const css = `
.la-camcorder .la-camcorder__fx-tape, .la-camcorder .la-camcorder__fx-rec { opacity: 0; }
.la-camcorder:hover .la-camcorder__fx-tape, .la-camcorder.la-on .la-camcorder__fx-tape { animation: la-camcorder-tape 1s both, la-camcorder-tape-on 1s steps(1, end) both; }
.la-camcorder:hover .la-camcorder__fx-rec, .la-camcorder.la-on .la-camcorder__fx-rec { animation: la-camcorder-rec 1s steps(1, end) both; }
@keyframes la-camcorder-tape {
  0%, 3% { transform: translateY(6.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 20% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .8, .6); }
  32%, 100% { transform: translateY(6.2px); }
}
@keyframes la-camcorder-tape-on {
  0% { opacity: 0; }
  3% { opacity: 1; }
  32.5%, 100% { opacity: 0; }
}
@keyframes la-camcorder-rec {
  0% { opacity: 0; }
  32% { opacity: 1; }
  50% { opacity: 0; }
  64% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-camcorder .la-camcorder__fx-tape, .la-camcorder .la-camcorder__fx-rec { animation: none !important; } }
`

export function CamcorderIcon({ size = 24, animate, className, ...props }: CamcorderIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-camcorder-slot-${uid}`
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
      className={`la-camcorder${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the tape is hidden behind the body, so it rises out of the slot in its top edge */}
        <mask id={slotId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7z" fill="#000" stroke="#000" strokeWidth={2} />
        </mask>
      </defs>
      <g>
        <path d="M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606" />
        <path d="M12 16h8a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-6.341" />
        <circle cx="8" cy="10" r="2" />
        <circle cx="8" cy="10" r="6" />
        {/* the cassette, with its two reel holes */}
        <g mask={`url(#${slotId})`}>
          <path className="la-camcorder__fx-tape" fill="currentColor" stroke="none" fillRule="evenodd" d="M15.9 2h5.5a1 1 0 0 1 1 1v6h-7.5V3a1 1 0 0 1 1-1zM17.05 3.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 1 0 0-2.2zM20.25 3.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 1 0 0-2.2z" />
        </g>
        {/* the record light, in the body */}
        <circle className="la-camcorder__fx-rec" cx="17.8" cy="12" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CamcorderIcon
