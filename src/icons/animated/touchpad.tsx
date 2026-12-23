import type { SVGProps } from 'react'

export interface TouchpadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Used: a fingertip lands on the pad, swipes across it, stretching into a streak that catches up with it, and lifts;
// then the left button is clicked, turning solid as the pad dips. The fingertip is a very short dash with fat round
// caps running along its track.
const css = `
.la-touchpad .la-touchpad__fx-finger, .la-touchpad .la-touchpad__fx-button { opacity: 0; }
.la-touchpad:hover .la-touchpad__pad, .la-touchpad.la-on .la-touchpad__pad { animation: la-touchpad-dip 1.15s steps(1, end) both; }
.la-touchpad:hover .la-touchpad__fx-finger, .la-touchpad.la-on .la-touchpad__fx-finger { animation: la-touchpad-touch 1.15s steps(1, end) both, la-touchpad-swipe 1.15s both; }
.la-touchpad:hover .la-touchpad__fx-button, .la-touchpad.la-on .la-touchpad__fx-button { animation: la-touchpad-click 1.15s steps(1, end) both; }
@keyframes la-touchpad-dip {
  0% { transform: none; }
  66% { transform: translateY(1px); }
  82%, 100% { transform: none; }
}
@keyframes la-touchpad-touch {
  0% { opacity: 0; }
  6% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@keyframes la-touchpad-swipe {
  0%, 14% { stroke-dasharray: .01 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  28% { stroke-dasharray: 7 30; stroke-dashoffset: -1.5; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  46%, 100% { stroke-dasharray: .01 30; stroke-dashoffset: -10.35; }
}
@keyframes la-touchpad-click {
  0% { opacity: 0; }
  66% { opacity: 1; }
  82%, 100% { opacity: 0; }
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
        <path className="la-touchpad__fx-button" fill="currentColor" d="M3 15h8v4H4a1 1 0 0 1-1-1z" />
        <path className="la-touchpad__fx-finger" strokeWidth={5} d="M6.8 9h10.4" />
      </g>
    </svg>
  )
}

export default TouchpadIcon
