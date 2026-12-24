import type { SVGProps } from 'react'

export interface JacketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tried on: the slider runs down the zip, the front falls open on the dark lining, and then it is closed and zipped up again.
// The front edge is drawn twice while it is open, one for each side, hinged at the lapels.
const css = `
.la-jacket .la-jacket__fx-lining, .la-jacket .la-jacket__fx-side-l, .la-jacket .la-jacket__fx-side-r, .la-jacket .la-jacket__fx-slider { opacity: 0; }
.la-jacket .la-jacket__fx-side-l, .la-jacket .la-jacket__fx-side-r, .la-jacket .la-jacket__fx-lining { transform-box: view-box; transform-origin: 12px 12px; }
.la-jacket:hover .la-jacket__front, .la-jacket.la-on .la-jacket__front { animation: la-jacket-front 1s both; }
.la-jacket:hover .la-jacket__fx-lining, .la-jacket.la-on .la-jacket__fx-lining { animation: la-jacket-lining 1s both; }
.la-jacket:hover .la-jacket__fx-side-l, .la-jacket.la-on .la-jacket__fx-side-l { animation: la-jacket-side-l 1s both; }
.la-jacket:hover .la-jacket__fx-side-r, .la-jacket.la-on .la-jacket__fx-side-r { animation: la-jacket-side-r 1s both; }
.la-jacket:hover .la-jacket__pocket, .la-jacket.la-on .la-jacket__pocket { animation: la-jacket-pocket 1s both; }
.la-jacket:hover .la-jacket__fx-slider, .la-jacket.la-on .la-jacket__fx-slider { animation: la-jacket-slider 1s both; }
@keyframes la-jacket-front {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  23% { opacity: 0; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 1; }
}
@keyframes la-jacket-lining {
  0% { opacity: 0; transform: scaleX(0); animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 54% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { opacity: 1; transform: scaleX(0); animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; transform: scaleX(0); }
}
@keyframes la-jacket-side-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 54% { opacity: 1; transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-jacket-side-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 54% { opacity: 1; transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-jacket-pocket {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 1; }
}
@keyframes la-jacket-slider {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23% { opacity: 1; transform: translateY(5.5px); animation-timing-function: steps(1, end); }
  23.1% { opacity: 0; transform: translateY(5.5px); animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: translateY(5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-jacket .la-jacket__front, .la-jacket .la-jacket__fx-lining, .la-jacket .la-jacket__fx-side-l, .la-jacket .la-jacket__fx-side-r, .la-jacket .la-jacket__pocket, .la-jacket .la-jacket__fx-slider { animation: none !important; } }
`

export function JacketIcon({ size = 24, animate, className, ...props }: JacketIconProps) {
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
      className={`la-jacket${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-jacket__fx-lining" fill="currentColor" stroke="none" d="m12 12 4.45 10h-8.9z" />
      <path d="M11 2a3 3 0 0 0-3 3c0 2.6 4 4.4 4 7 0-2.6 4-4.4 4-7a3 3 0 0 0-3-3" />
      <path className="la-jacket__front" d="M12 12v10" />
      <path className="la-jacket__fx-side-l" d="M12 12v10" />
      <path className="la-jacket__fx-side-r" d="M12 12v10" />
      <rect className="la-jacket__fx-slider" width="3.6" height="4.5" x="10.2" y="12.5" rx="1" fill="currentColor" stroke="none" />
      <path d="M18 10v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10" />
      <path className="la-jacket__pocket" d="M18 17h-2" />
      <path d="M18 20h3a1 1 0 0 0 1-1V9a7 7 0 0 0-7-7H9a7 7 0 0 0-7 7v10a1 1 0 0 0 1 1h3" />
      <path className="la-jacket__pocket" d="M6 17h2" />
    </svg>
  )
}

export default JacketIcon
