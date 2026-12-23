import type { SVGProps } from 'react'

export interface RadioReceiverIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned on: the aerial (__fx, lying along the top edge) swings up, and the radio boogies to the music, rocking from
// one foot to the other with its light flashing on every beat; then the aerial folds back down.
const css = `
.la-radio-receiver .la-radio-receiver__rock-r { transform-box: view-box; transform-origin: 19px 19px; }
.la-radio-receiver .la-radio-receiver__rock-l { transform-box: view-box; transform-origin: 5px 19px; }
.la-radio-receiver .la-radio-receiver__fx-aerial { opacity: 0; transform-box: view-box; transform-origin: 5px 8px; }
.la-radio-receiver:hover .la-radio-receiver__rock-r, .la-radio-receiver.la-on .la-radio-receiver__rock-r { animation: la-radio-receiver-rock-r 1.2s both; }
.la-radio-receiver:hover .la-radio-receiver__rock-l, .la-radio-receiver.la-on .la-radio-receiver__rock-l { animation: la-radio-receiver-rock-l 1.2s both; }
.la-radio-receiver:hover .la-radio-receiver__fx-aerial, .la-radio-receiver.la-on .la-radio-receiver__fx-aerial { animation: la-radio-receiver-aerial 1.2s both; }
.la-radio-receiver:hover .la-radio-receiver__light, .la-radio-receiver.la-on .la-radio-receiver__light { animation: la-radio-receiver-light 1.2s steps(1, end) both; }
@keyframes la-radio-receiver-rock-r {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  28% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  35%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  58% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  65%, 100% { transform: none; }
}
@keyframes la-radio-receiver-rock-l {
  0%, 35% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  43% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  50%, 65% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  73% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  80%, 100% { transform: none; }
}
@keyframes la-radio-receiver-aerial {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 76% { opacity: 1; transform: rotate(-52deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  92% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-radio-receiver-light {
  0% { opacity: 1; }
  20% { opacity: 0; }
  28% { opacity: 1; }
  35% { opacity: 0; }
  43% { opacity: 1; }
  50% { opacity: 0; }
  58% { opacity: 1; }
  65% { opacity: 0; }
  73%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-radio-receiver .la-radio-receiver__rock-r, .la-radio-receiver .la-radio-receiver__rock-l, .la-radio-receiver .la-radio-receiver__fx-aerial, .la-radio-receiver .la-radio-receiver__light { animation: none !important; } }
`

export function RadioReceiverIcon({ size = 24, animate, className, ...props }: RadioReceiverIconProps) {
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
      className={`la-radio-receiver${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-radio-receiver__rock-r">
        <g className="la-radio-receiver__rock-l">
          <path className="la-radio-receiver__fx-aerial" d="M5 8h7.5" />
          <path d="M5 16v2" />
          <path d="M19 16v2" />
          <rect width="20" height="8" x="2" y="8" rx="2" />
          <path className="la-radio-receiver__light" d="M18 12h.01" />
        </g>
      </g>
    </svg>
  )
}

export default RadioReceiverIcon
