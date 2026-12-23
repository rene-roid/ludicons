import { useId, type SVGProps } from 'react'

export interface RadioReceiverIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned on and playing: the aerial (__fx, lying along the top edge) swings up, and on each beat the light swells, the set thumps
// and a music note jumps out of its top and floats away; then the aerial folds back down.
const css = `
.la-radio-receiver { overflow: visible; }
.la-radio-receiver .la-radio-receiver__fx-aerial { opacity: 0; transform-box: view-box; transform-origin: 19px 8px; }
.la-radio-receiver .la-radio-receiver__fx-note-a, .la-radio-receiver .la-radio-receiver__fx-note-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-radio-receiver .la-radio-receiver__light { transform-box: view-box; transform-origin: 18px 12px; }
.la-radio-receiver:hover .la-radio-receiver__set, .la-radio-receiver.la-on .la-radio-receiver__set { animation: la-radio-receiver-thump 1.2s both; }
.la-radio-receiver:hover .la-radio-receiver__fx-aerial, .la-radio-receiver.la-on .la-radio-receiver__fx-aerial { animation: la-radio-receiver-aerial 1.2s both; }
.la-radio-receiver:hover .la-radio-receiver__light, .la-radio-receiver.la-on .la-radio-receiver__light { animation: la-radio-receiver-light 1.2s both; }
.la-radio-receiver:hover .la-radio-receiver__fx-note-a, .la-radio-receiver.la-on .la-radio-receiver__fx-note-a { animation: la-radio-receiver-note-a 1.2s both; }
.la-radio-receiver:hover .la-radio-receiver__fx-note-b, .la-radio-receiver.la-on .la-radio-receiver__fx-note-b { animation: la-radio-receiver-note-b 1.2s both; }
@keyframes la-radio-receiver-thump {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { transform: translateY(1.5px); animation-timing-function: ease-out; }
  32%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateY(1.5px); animation-timing-function: ease-out; }
  55%, 100% { transform: none; }
}
@keyframes la-radio-receiver-aerial {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15%, 76% { opacity: 1; transform: rotate(68deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-radio-receiver-light {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { transform: scale(2.2); animation-timing-function: ease-in-out; }
  35%, 37% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: scale(2.2); animation-timing-function: ease-in-out; }
  62%, 100% { transform: none; }
}
@keyframes la-radio-receiver-note-a {
  0%, 16% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  52% { opacity: 1; transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  66%, 100% { opacity: 0; transform: translateY(-5px) scale(.5); }
}
@keyframes la-radio-receiver-note-b {
  0%, 39% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  72% { opacity: 1; transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  86%, 100% { opacity: 0; transform: translateY(-5px) scale(.5); }
}
@media (prefers-reduced-motion: reduce) { .la-radio-receiver .la-radio-receiver__set, .la-radio-receiver .la-radio-receiver__fx-aerial, .la-radio-receiver .la-radio-receiver__light, .la-radio-receiver .la-radio-receiver__fx-note-a, .la-radio-receiver .la-radio-receiver__fx-note-b { animation: none !important; } }
`

export function RadioReceiverIcon({ size = 24, animate, className, ...props }: RadioReceiverIconProps) {
  const id = `la-radio-receiver-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      <defs>
        {/* the notes come out from behind the top of the set */}
        <clipPath id={id}>
          <path d="M-6-12h36V6H-6z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <path className="la-radio-receiver__fx-note-a" d="M4.7 3.4a.9.9 0 1 1-1.8 0 .9.9 0 1 1 1.8 0v-6q.4 2 2.6 2.6" />
        <path className="la-radio-receiver__fx-note-b" d="M10.5 3.4a.9.9 0 1 1-1.8 0 .9.9 0 1 1 1.8 0v-6q.4 2 2.6 2.6" />
      </g>
      <g className="la-radio-receiver__set">
        <path className="la-radio-receiver__fx-aerial" d="M19 8h-6.5" />
        <path d="M5 16v2" />
        <path d="M19 16v2" />
        <rect width="20" height="8" x="2" y="8" rx="2" />
        <path className="la-radio-receiver__light" d="M18 12h.01" />
      </g>
    </svg>
  )
}

export default RadioReceiverIcon
