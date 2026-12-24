import { type SVGProps, useId } from 'react'

export interface WindArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The wind drops: a kite is up in the breeze, then the gusts blow themselves out one after the other and it stalls, noses over and
// comes fluttering down to lie flat on the ground; the wind picks up again and the arrow is back.
const css = `
.la-wind-arrow-down .la-wind-arrow-down__fx-kite, .la-wind-arrow-down .la-wind-arrow-down__fx-tail, .la-wind-arrow-down .la-wind-arrow-down__fx-gap { opacity: 0; }
.la-wind-arrow-down .la-wind-arrow-down__fx-kite, .la-wind-arrow-down .la-wind-arrow-down__fx-tail, .la-wind-arrow-down .la-wind-arrow-down__fx-gap, .la-wind-arrow-down .la-wind-arrow-down__sail, .la-wind-arrow-down .la-wind-arrow-down__arrow { transform-box: view-box; transform-origin: 11px 6px; }
.la-wind-arrow-down:hover .la-wind-arrow-down__arrow, .la-wind-arrow-down.la-on .la-wind-arrow-down__arrow { animation: la-wind-arrow-down-arrow 1.3s both; }
.la-wind-arrow-down:hover .la-wind-arrow-down__mid, .la-wind-arrow-down.la-on .la-wind-arrow-down__mid { animation: la-wind-arrow-down-mid 1.3s both; }
.la-wind-arrow-down:hover .la-wind-arrow-down__low, .la-wind-arrow-down.la-on .la-wind-arrow-down__low { animation: la-wind-arrow-down-low 1.3s both; }
.la-wind-arrow-down:hover .la-wind-arrow-down__fx-kite, .la-wind-arrow-down.la-on .la-wind-arrow-down__fx-kite { animation: la-wind-arrow-down-kite 1.3s both; }
.la-wind-arrow-down:hover .la-wind-arrow-down__fx-tail, .la-wind-arrow-down.la-on .la-wind-arrow-down__fx-tail { animation: la-wind-arrow-down-kite 1.3s both; }
.la-wind-arrow-down:hover .la-wind-arrow-down__fx-gap, .la-wind-arrow-down.la-on .la-wind-arrow-down__fx-gap { animation: la-wind-arrow-down-kite 1.3s both; }
.la-wind-arrow-down:hover .la-wind-arrow-down__sail, .la-wind-arrow-down.la-on .la-wind-arrow-down__sail { animation: la-wind-arrow-down-sail 1.3s both; }
@keyframes la-wind-arrow-down-arrow {
  0% { opacity: 1;transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  4.6% { opacity: 1;transform: translate(0px, -0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.8% { opacity: 0;transform: translate(0px, -3.6px) scale(0.3); animation-timing-function: steps(1, end); }
  71.5% { opacity: 1;transform: translate(0px, -3.6px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.4% { opacity: 1;transform: none; }
  100% { opacity: 1;transform: none; }
}
@keyframes la-wind-arrow-down-mid {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  36.2% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66.2% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  86.2% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-wind-arrow-down-low {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  13.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  29.2% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29.3% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  71.5% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  91.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-wind-arrow-down-kite {
  0% { opacity: 0; transform: translate(1px, -1px) rotate(46deg) scale(0.3); animation-timing-function: steps(1, end); }
  9.2% { opacity: 1; transform: translate(1px, -1px) rotate(46deg) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.5% { opacity: 1; transform: translate(1px, -1px) rotate(52deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.5% { opacity: 1; transform: translate(1.8px, 0.1px) rotate(64deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.7% { opacity: 1; transform: translate(2.2px, 0.6px) rotate(84deg) scale(0.95); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  46.2% { opacity: 1; transform: translate(3.8px, 6.5px) rotate(130deg) scale(0.95); animation-timing-function: cubic-bezier(.4, .3, .6, .8); }
  56.9% { opacity: 1; transform: translate(-1px, 12.4px) rotate(268deg) scale(0.95); animation-timing-function: steps(1, end); }
  66.9% { opacity: 1; transform: translate(-1px, 12.4px) rotate(268deg) scale(0.95); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.8% { opacity: 0; transform: translate(-1px, 14.5px) rotate(268deg) scale(0.2); }
  100% { opacity: 0; transform: translate(-1px, 14.5px) rotate(268deg) scale(0.2); }
}
@keyframes la-wind-arrow-down-sail {
  0% { transform: translate(1px, -1px) rotate(46deg) scale(0.3); animation-timing-function: steps(1, end); }
  9.2% { transform: translate(1px, -1px) rotate(46deg) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.5% { transform: translate(1px, -1px) rotate(52deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.5% { transform: translate(1.8px, 0.1px) rotate(64deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.7% { transform: translate(2.2px, 0.6px) rotate(84deg) scale(0.95); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  46.2% { transform: translate(3.8px, 6.5px) rotate(130deg) scale(0.95); animation-timing-function: cubic-bezier(.4, .3, .6, .8); }
  56.9% { transform: translate(-1px, 12.4px) rotate(268deg) scale(0.95); animation-timing-function: steps(1, end); }
  66.9% { transform: translate(-1px, 12.4px) rotate(268deg) scale(0.95); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.8% { transform: translate(-1px, 14.5px) rotate(268deg) scale(0.2); animation-timing-function: steps(1, end); }
  99.2% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wind-arrow-down .la-wind-arrow-down__arrow, .la-wind-arrow-down .la-wind-arrow-down__mid, .la-wind-arrow-down .la-wind-arrow-down__low, .la-wind-arrow-down .la-wind-arrow-down__fx-kite, .la-wind-arrow-down .la-wind-arrow-down__fx-tail, .la-wind-arrow-down .la-wind-arrow-down__fx-gap, .la-wind-arrow-down .la-wind-arrow-down__sail { animation: none !important; } }
`

export function WindArrowDownIcon({ size = 24, animate, className, ...props }: WindArrowDownIconProps) {
  const id = `la-wind-arrow-down-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wind-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-sticks`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <g className="la-wind-arrow-down__sail">
            <path d="M11 0V12M5 5H17" stroke="#000" strokeWidth={.9} />
          </g>
        </mask>
        <mask id={`${id}-air`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <g className="la-wind-arrow-down__fx-gap">
            <path className="la-wind-arrow-down__fx-gap-kite" d="M11 .4 15.8 5 11 11.6 6.2 5ZM11 11.5c-1.9 1-.3 2.3-1.3 3.3s-2 .7-2.2 2.2" fill="#000" stroke="#000" strokeWidth={4.4} strokeLinejoin="round" strokeLinecap="round" />
          </g>
        </mask>
      </defs>
      <g className="la-wind-arrow-down__arrow">
        <path d="M11 3v6" />
        <path d="m8 6 3 3 3-3" />
      </g>
      <g mask={`url(#${id}-air)`}>
        <path className="la-wind-arrow-down__low" pathLength={1} d="M12.8 20.6A2 2 0 1 0 14 17H2" />
        <path className="la-wind-arrow-down__mid" pathLength={1} d="M17.5 9a2.5 2.5 0 1 1 2 4H2" />
      </g>
      <g mask={`url(#${id}-sticks)`}>
        <path className="la-wind-arrow-down__fx-kite" fill="currentColor" stroke="none" d="M11 .4 15.8 5 11 11.6 6.2 5Z" />
      </g>
      <path className="la-wind-arrow-down__fx-tail" strokeWidth={1.8} d="M11 11.5c-1.9 1-.3 2.3-1.3 3.3s-2 .7-2.2 2.2" />
    </svg>
  )
}

export default WindArrowDownIcon
