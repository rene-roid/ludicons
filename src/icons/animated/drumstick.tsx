import { useId, type SVGProps } from 'react'

export interface DrumstickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Roasted over the fire: a flame catches under the drumstick and licks up at it, the meat browns from the bottom up until
// it is done through, and the fire goes out.
const css = `
.la-drumstick .la-drumstick__fx-flame { opacity: 0; transform-box: view-box; transform-origin: 18.5px 23px; }
.la-drumstick .la-drumstick__fx-brown { opacity: 0; }
.la-drumstick:hover .la-drumstick__fx-flame, .la-drumstick.la-on .la-drumstick__fx-flame { animation: la-drumstick-fx-flame 1.15s both; }
.la-drumstick:hover .la-drumstick__fx-brown, .la-drumstick.la-on .la-drumstick__fx-brown { animation: la-drumstick-fx-brown 1.15s both; }
@keyframes la-drumstick-fx-flame {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.35% { opacity: 1; transform: scale(.86, .78); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.22% { opacity: 1; transform: scale(.86, .78); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.78% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  74.87% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-drumstick-fx-brown {
  0% { opacity: 0; transform: translateY(17px); animation-timing-function: steps(1, end); }
  11.3% { opacity: 1; transform: translateY(17px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  57.39% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  85.22% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-drumstick .la-drumstick__fx-flame, .la-drumstick .la-drumstick__fx-brown { animation: none !important; } }
`

export function DrumstickIcon({ size = 24, animate, className, ...props }: DrumstickIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-drumstick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-drumstick-meat-${id}`}><path d="M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23" /></clipPath>
      </defs>
      <g clipPath={`url(#la-drumstick-meat-${id})`}>
        <rect className="la-drumstick__fx-brown" x="0" y="0" width="24" height="17" fill="currentColor" stroke="none" />
      </g>
      <path d="M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23" />
      <path d="m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59" />
      <path className="la-drumstick__fx-flame" fill="currentColor" strokeWidth={1.2} d="M18.6 14.2q.45 1.9 1.9 3.05t1.45 2.6a3.35 3.35 0 0 1-6.7 0 2.4 2.4 0 0 1 .5-1.45.5.5 0 0 0 2.4 0c0-.95-.7-1.45-.7-2.4q0-.95 1.15-1.8" />
    </svg>
  )
}

export default DrumstickIcon
