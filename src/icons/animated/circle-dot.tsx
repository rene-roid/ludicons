import { type SVGProps, useId } from 'react'

export interface CircleDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This one: a radio button. The dot goes out, a pointer glides in and clicks, and at the click the dot bursts in big
// and solid, nearly filling the ring; the pointer leaves and it settles to its size: selected.
const css = `
.la-circle-dot .la-circle-dot__fx-pick, .la-circle-dot .la-circle-dot__fx-pointer, .la-circle-dot .la-circle-dot__fx-hole { opacity: 0; }
.la-circle-dot .la-circle-dot__fx-pointer, .la-circle-dot .la-circle-dot__fx-hole { transform-box: view-box; transform-origin: 12.6px 12.6px; }
.la-circle-dot .la-circle-dot__dot, .la-circle-dot .la-circle-dot__fx-pick { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-dot:hover .la-circle-dot__dot, .la-circle-dot.la-on .la-circle-dot__dot { animation: la-circle-dot-dot 1.15s both; }
.la-circle-dot:hover .la-circle-dot__fx-pick, .la-circle-dot.la-on .la-circle-dot__fx-pick { animation: la-circle-dot-show-pick 1.15s both; }
.la-circle-dot:hover .la-circle-dot__fx-pointer, .la-circle-dot.la-on .la-circle-dot__fx-pointer, .la-circle-dot:hover .la-circle-dot__fx-hole, .la-circle-dot.la-on .la-circle-dot__fx-hole { animation: la-circle-dot-show-pointer 1.15s both; }
@keyframes la-circle-dot-dot {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.57% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  9.65% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 1; transform: none; }
}
@keyframes la-circle-dot-show-pick {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  33.91% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96%, 66.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96% { opacity: 1; transform: scale(.3077); animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; transform: scale(.3077); }
}
@keyframes la-circle-dot-show-pointer {
  0% { opacity: 0; transform: translate(4px, 4px) scale(.3); animation-timing-function: steps(1, end); }
  6.09% { opacity: 1; transform: translate(4px, 4px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22%, 28.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91%, 37.39% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.09%, 62.61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.78% { opacity: 1; transform: translate(4px, 4px) scale(.3); animation-timing-function: steps(1, end); }
  74.87%, 100% { opacity: 0; transform: translate(4px, 4px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dot .la-circle-dot__dot, .la-circle-dot .la-circle-dot__fx-pick, .la-circle-dot .la-circle-dot__fx-pointer, .la-circle-dot .la-circle-dot__fx-hole { animation: none !important; } }
`

export function CircleDotIcon({ size = 24, animate, className, ...props }: CircleDotIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-circle-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36" id={`la-circle-dot-under-${uid}`}>
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path className="la-circle-dot__fx-hole" fill="#000" stroke="#000" strokeWidth={3} d="M12.6 12.6v9.6l2.6-2.3 1.7 3.4 2.2-1.1-1.7-3.3h3.5z" />
        </mask>
      </defs>
      <g mask={`url(#la-circle-dot-under-${uid})`}>
        <circle cx="12" cy="12" r="10" />
        <circle className="la-circle-dot__dot" cx="12" cy="12" r="1" />
        <circle className="la-circle-dot__fx-pick" cx="12" cy="12" r="6.5" fill="currentColor" stroke="none" />
      </g>
      <path className="la-circle-dot__fx-pointer" fill="currentColor" stroke="none" d="M12.6 12.6v9.6l2.6-2.3 1.7 3.4 2.2-1.1-1.7-3.3h3.5z" />
    </svg>
  )
}

export default CircleDotIcon
