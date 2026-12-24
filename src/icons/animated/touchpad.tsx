import { type SVGProps } from 'react'

export interface TouchpadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Used: a fingertip comes down on the pad, glides across it and lifts off; then the left button is pressed, turning
// solid as the pad gives a little, and is let go.
const css = `
.la-touchpad .la-touchpad__fx-finger { opacity: 0; }
.la-touchpad .la-touchpad__fx-button { transform-box: view-box; transform-origin: 7px 17px; transform: scale(0); }
.la-touchpad:hover .la-touchpad__pad, .la-touchpad.la-on .la-touchpad__pad { animation: la-touchpad-pad 1.1s both; }
.la-touchpad:hover .la-touchpad__fx-finger, .la-touchpad.la-on .la-touchpad__fx-finger { animation: la-touchpad-finger 1.1s both; }
.la-touchpad:hover .la-touchpad__fx-button, .la-touchpad.la-on .la-touchpad__fx-button { animation: la-touchpad-button 1.1s both; }
@keyframes la-touchpad-pad {
  0%, 55.45% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.55%, 71.82% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-touchpad-finger {
  0%, 0% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  10% { opacity: 1; stroke-width: 5px; stroke-dasharray: .01 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.55% { opacity: 1; stroke-width: 5px; stroke-dasharray: 6 30; stroke-dashoffset: -2.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.09%, 41.82% { opacity: 1; stroke-width: 5px; stroke-dasharray: .01 30; stroke-dashoffset: -10.35; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.64% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 30; stroke-dashoffset: -10.35; animation-timing-function: steps(1, end); }
  53.73%, 100% { opacity: 0; stroke-width: 0px; }
}
@keyframes la-touchpad-button {
  0%, 55.45% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.36%, 71.82% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-touchpad .la-touchpad__pad, .la-touchpad .la-touchpad__fx-finger, .la-touchpad .la-touchpad__fx-button { animation: none !important; } }
`

export function TouchpadIcon({ size = 24, animate, className, ...props }: TouchpadIconProps) {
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
      className={`la-touchpad${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-touchpad__pad">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="M2 14h20" />
        <path d="M12 20v-6" />
        <path className="la-touchpad__fx-button" fill="currentColor" stroke="none" d="M2 14h10v6H4a2 2 0 0 1-2-2z" />
        <path className="la-touchpad__fx-finger" strokeWidth={5} d="M6.8 9h10.4" />
      </g>
    </svg>
  )
}

export default TouchpadIcon
