import { useId, type SVGProps } from 'react'

export interface BaggageClaimIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loading the trolley: the suitcase is hoisted up onto one corner, hangs there a beat, and is dropped
// flat with a thud. It squashes, the frame sinks onto the squashed wheels, and the telescoping handle keeps
// going, plunges into the case and springs back up.
const css = `
.la-baggage-claim .la-baggage-claim__case { transform-box: view-box; transform-origin: 8px 14px; }
.la-baggage-claim .la-baggage-claim__frame { transform-box: view-box; transform-origin: 12px 18px; }
.la-baggage-claim .la-baggage-claim__wheel { transform-box: fill-box; transform-origin: 50% 100%; }
.la-baggage-claim:hover .la-baggage-claim__case, .la-baggage-claim.la-on .la-baggage-claim__case { animation: la-baggage-claim-drop 1s both; }
.la-baggage-claim:hover .la-baggage-claim__handle, .la-baggage-claim.la-on .la-baggage-claim__handle { animation: la-baggage-claim-plunge 1s both; }
.la-baggage-claim:hover .la-baggage-claim__frame, .la-baggage-claim.la-on .la-baggage-claim__frame { animation: la-baggage-claim-sink 1s both; }
.la-baggage-claim:hover .la-baggage-claim__wheel, .la-baggage-claim.la-on .la-baggage-claim__wheel { animation: la-baggage-claim-squash 1s both; }
@keyframes la-baggage-claim-drop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: scale(1.05, .86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: scale(.98, 1.05); animation-timing-function: ease-in-out; }
  49% { transform: rotate(-1.5deg); animation-timing-function: ease-in; }
  56% { transform: scale(1.01, .98); animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; }
}
@keyframes la-baggage-claim-plunge {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: translateY(2.2px); animation-timing-function: ease-in-out; }
  51% { transform: translateY(-.5px); animation-timing-function: ease-in-out; }
  60% { transform: translateY(.4px); animation-timing-function: ease-in-out; }
  68% { transform: translateY(-.1px); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@keyframes la-baggage-claim-sink {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(.7px); animation-timing-function: ease-in-out; }
  46% { transform: translateY(-.3px); animation-timing-function: ease-in-out; }
  54% { transform: translateY(.1px); animation-timing-function: ease-in-out; }
  61%, 100% { transform: none; }
}
@keyframes la-baggage-claim-squash {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: scale(1.14, .82); animation-timing-function: ease-in-out; }
  46% { transform: scale(.95, 1.04); animation-timing-function: ease-in-out; }
  54% { transform: scale(1.02, .98); animation-timing-function: ease-in-out; }
  61%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-baggage-claim .la-baggage-claim__case, .la-baggage-claim .la-baggage-claim__handle, .la-baggage-claim .la-baggage-claim__frame, .la-baggage-claim .la-baggage-claim__wheel { animation: none !important; } }
`

export function BaggageClaimIcon({ size = 24, animate, className, ...props }: BaggageClaimIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const handleId = `la-baggage-claim-handle-${uid}`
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
      className={`la-baggage-claim${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={handleId} maskUnits="userSpaceOnUse" x="0" y="-4" width="24" height="18">
          <rect x="0" y="-4" width="24" height="18" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path className="la-baggage-claim__frame" d="M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2" />
      <circle className="la-baggage-claim__wheel" cx="18" cy="20" r="2" />
      <circle className="la-baggage-claim__wheel" cx="9" cy="20" r="2" />
      <g className="la-baggage-claim__case">
        <g mask={`url(#${handleId})`}>
          <path className="la-baggage-claim__handle" d="M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10" />
        </g>
        <rect width="13" height="8" x="8" y="6" rx="1" />
      </g>
    </svg>
  )
}

export default BaggageClaimIcon
