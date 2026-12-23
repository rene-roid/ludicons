import type { SVGProps } from 'react'

export interface UserRoundStethoscopeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A heartbeat is heard: a chest piece swells at the end of the hanging tube and a solid heart pops up by the ear,
// and the two thump together, lub-dub, lub-dub, while the doctor listens with closed eyes; then the eyes open with
// a smile: all healthy.
const css = `
.la-user-round-stethoscope .la-user-round-stethoscope__fx-heart { transform-box: view-box; transform-origin: 20px 5px; transform: scale(0); opacity: 0; }
.la-user-round-stethoscope .la-user-round-stethoscope__fx-disc { transform-box: view-box; transform-origin: 8px 18.8px; transform: scale(0); opacity: 0; }
.la-user-round-stethoscope .la-user-round-stethoscope__fx-smile { transform-box: fill-box; transform-origin: 50% 0; }
.la-user-round-stethoscope .la-user-round-stethoscope__fx-shut, .la-user-round-stethoscope .la-user-round-stethoscope__fx-open, .la-user-round-stethoscope .la-user-round-stethoscope__fx-smile { opacity: 0; }
.la-user-round-stethoscope:hover .la-user-round-stethoscope__fx-heart, .la-user-round-stethoscope.la-on .la-user-round-stethoscope__fx-heart { animation: la-user-round-stethoscope-beat 1.25s both; }
.la-user-round-stethoscope:hover .la-user-round-stethoscope__fx-disc, .la-user-round-stethoscope.la-on .la-user-round-stethoscope__fx-disc { animation: la-user-round-stethoscope-thump 1.25s both; }
.la-user-round-stethoscope:hover .la-user-round-stethoscope__fx-shut, .la-user-round-stethoscope.la-on .la-user-round-stethoscope__fx-shut { animation: la-user-round-stethoscope-shut 1.25s both; }
.la-user-round-stethoscope:hover .la-user-round-stethoscope__fx-open, .la-user-round-stethoscope.la-on .la-user-round-stethoscope__fx-open { animation: la-user-round-stethoscope-open 1.25s both; }
.la-user-round-stethoscope:hover .la-user-round-stethoscope__fx-smile, .la-user-round-stethoscope.la-on .la-user-round-stethoscope__fx-smile { animation: la-user-round-stethoscope-smile 1.25s both; }
@keyframes la-user-round-stethoscope-thump {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  .1% { transform: scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: scale(0.85); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  18% { transform: scale(0.85); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23% { transform: scale(1.25); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  32% { transform: scale(0.85); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37% { transform: scale(1.25); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  54% { transform: scale(0.85); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59% { transform: scale(1.25); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  68% { transform: scale(0.85); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.25); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  82% { transform: scale(0.85); opacity: 1; animation-timing-function: ease-in; }
  96% { transform: scale(0); opacity: 1; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-user-round-stethoscope-shut {
  0%, 6% { opacity: 0; animation-timing-function: steps(1, end); }
  6.1%, 74% { opacity: 1; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; }
}
@keyframes la-user-round-stethoscope-open {
  0%, 74% { opacity: 0; animation-timing-function: steps(1, end); }
  74.1%, 94% { opacity: 1; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; }
}
@keyframes la-user-round-stethoscope-smile {
  0%, 74% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  74.1% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82%, 94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-user-round-stethoscope-beat {
  0%, 4% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  4.1% { transform: scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: scale(0.75); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  18% { transform: scale(0.75); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23% { transform: scale(1.16); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  32% { transform: scale(0.75); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37% { transform: scale(1.16); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  54% { transform: scale(0.75); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59% { transform: scale(1.16); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  68% { transform: scale(0.75); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.16); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  82% { transform: scale(0.75); opacity: 1; animation-timing-function: ease-in; }
  96% { transform: scale(0); opacity: 1; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-stethoscope .la-user-round-stethoscope__fx-heart, .la-user-round-stethoscope .la-user-round-stethoscope__fx-disc, .la-user-round-stethoscope .la-user-round-stethoscope__fx-shut, .la-user-round-stethoscope .la-user-round-stethoscope__fx-open, .la-user-round-stethoscope .la-user-round-stethoscope__fx-smile { animation: none !important; } }
`

export function UserRoundStethoscopeIcon({ size = 24, animate, className, ...props }: UserRoundStethoscopeIconProps) {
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
      className={`la-user-round-stethoscope${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="8" r="5" />
      <path className="la-user-round-stethoscope__fx-shut" strokeWidth={1.6} d="M9.4 7.8h1.2M13.4 7.8h1.2" />
      <path className="la-user-round-stethoscope__fx-open" d="M10 7v.01M14 7v.01" />
      <path className="la-user-round-stethoscope__fx-smile" strokeWidth={1.6} d="M10 9.6q2 1.9 4 0" />
      <path d="M20 21a8 8 0 0 0-16 0" />
      <path d="M14 13.258V18.5" />
      <path d="M12 21a2 2.5 0 0 1 4 0" />
      <path d="M8 14.08V19" />
      <circle className="la-user-round-stethoscope__fx-disc" cx="8" cy="18.8" r="2" fill="currentColor" stroke="none" />
      <path className="la-user-round-stethoscope__fx-heart" fill="currentColor" stroke="none" d="M20.2 7.6c-2-1.4-3.2-2.6-3.2-4.2A1.65 1.65 0 0 1 20.2 2.7a1.65 1.65 0 0 1 3.2.7c0 1.6-1.2 2.8-3.2 4.2z" />
    </svg>
  )
}

export default UserRoundStethoscopeIcon
