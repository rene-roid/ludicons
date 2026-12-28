import { type SVGProps } from 'react'

export interface StethoscopeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Listening: the chest piece closes into a heart, the heart beats once, and it closes back into the ring.
const css = `
.la-stethoscope .la-stethoscope__fx-dot, .la-stethoscope .la-stethoscope__fx-heart { transform-box: view-box; transform-origin: 20px 10px; transform: scale(0); }
.la-stethoscope:hover .la-stethoscope__fx-dot, .la-stethoscope.la-on .la-stethoscope__fx-dot { animation: la-stethoscope-fx-dot 1s both; }
.la-stethoscope:hover .la-stethoscope__disc, .la-stethoscope.la-on .la-stethoscope__disc { animation: la-stethoscope-disc 1s both; }
.la-stethoscope:hover .la-stethoscope__fx-heart, .la-stethoscope.la-on .la-stethoscope__fx-heart { animation: la-stethoscope-fx-heart 1s both; }
@keyframes la-stethoscope-fx-dot {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13%, 17% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 66% { transform: scale(.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 82% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  98%, 100% { transform: scale(0); }
}
@keyframes la-stethoscope-disc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 1; }
}
@keyframes la-stethoscope-fx-heart {
  0%, 12% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 36% { transform: scale(.74); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  46% { transform: scale(.94); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 65% { transform: scale(.74); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-stethoscope .la-stethoscope__fx-dot, .la-stethoscope .la-stethoscope__disc, .la-stethoscope .la-stethoscope__fx-heart { animation: none !important; } }
`

export function StethoscopeIcon({ size = 24, animate, className, ...props }: StethoscopeIconProps) {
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
      className={`la-stethoscope${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 2v2" />
      <path d="M5 2v2" />
      <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
      <path d="M8 15a6 6 0 0 0 12 0v-3" />
      <circle className="la-stethoscope__disc" cx="20" cy="10" r="2" />
      <circle className="la-stethoscope__fx-dot" cx="20" cy="10" r="3" fill="currentColor" stroke="none" />
      <path className="la-stethoscope__fx-heart" fill="currentColor" stroke="none" d="M20 13.2C17.4 11 15.8 9.5 15.8 7.6A2.3 2.3 0 0 1 20 6.3 2.3 2.3 0 0 1 24.2 7.6C24.2 9.5 22.6 11 20 13.2z" />
    </svg>
  )
}

export default StethoscopeIcon
