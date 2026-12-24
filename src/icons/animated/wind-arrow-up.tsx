import { type SVGProps, useId } from 'react'

export interface WindArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The wind gets up: the arrow has blown away and a kite lies low; the gusts come streaming in and up it goes, swooping round and
// climbing to the top of the sky, tail flying, until it is a speck and the arrow is back in its place.
const css = `
.la-wind-arrow-up .la-wind-arrow-up__fx-kite, .la-wind-arrow-up .la-wind-arrow-up__fx-tail, .la-wind-arrow-up .la-wind-arrow-up__fx-gap { opacity: 0; }
.la-wind-arrow-up .la-wind-arrow-up__fx-kite, .la-wind-arrow-up .la-wind-arrow-up__fx-tail, .la-wind-arrow-up .la-wind-arrow-up__fx-gap, .la-wind-arrow-up .la-wind-arrow-up__sail, .la-wind-arrow-up .la-wind-arrow-up__arrow { transform-box: view-box; transform-origin: 11px 6px; }
.la-wind-arrow-up:hover .la-wind-arrow-up__arrow, .la-wind-arrow-up.la-on .la-wind-arrow-up__arrow { animation: la-wind-arrow-up-arrow 1.3s both; }
.la-wind-arrow-up:hover .la-wind-arrow-up__mid, .la-wind-arrow-up.la-on .la-wind-arrow-up__mid { animation: la-wind-arrow-up-mid 1.3s both; }
.la-wind-arrow-up:hover .la-wind-arrow-up__low, .la-wind-arrow-up.la-on .la-wind-arrow-up__low { animation: la-wind-arrow-up-low 1.3s both; }
.la-wind-arrow-up:hover .la-wind-arrow-up__fx-kite, .la-wind-arrow-up.la-on .la-wind-arrow-up__fx-kite { animation: la-wind-arrow-up-kite 1.3s both; }
.la-wind-arrow-up:hover .la-wind-arrow-up__fx-tail, .la-wind-arrow-up.la-on .la-wind-arrow-up__fx-tail { animation: la-wind-arrow-up-kite 1.3s both; }
.la-wind-arrow-up:hover .la-wind-arrow-up__fx-gap, .la-wind-arrow-up.la-on .la-wind-arrow-up__fx-gap { animation: la-wind-arrow-up-kite 1.3s both; }
.la-wind-arrow-up:hover .la-wind-arrow-up__sail, .la-wind-arrow-up.la-on .la-wind-arrow-up__sail { animation: la-wind-arrow-up-sail 1.3s both; }
@keyframes la-wind-arrow-up-arrow {
  0% { opacity: 1;transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  6.2% { opacity: 1;transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.1% { opacity: 1;transform: translate(0px, -4px) scale(0.15); animation-timing-function: steps(1, end); }
  13.2% { opacity: 0;transform: translate(0px, 5px) scale(0.3); animation-timing-function: steps(1, end); }
  73.8% { opacity: 1;transform: translate(0px, 5px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.9% { opacity: 1;transform: none; }
  100% { opacity: 1;transform: none; }
}
@keyframes la-wind-arrow-up-mid {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  13.1% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  13.2% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25.4% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  49.2% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-wind-arrow-up-low {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  16.2% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  33.1% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  58.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-wind-arrow-up-kite {
  0% { opacity: 0; transform: translate(-1px, 12.4px) rotate(-92deg) scale(0.3); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(-1px, 12.4px) rotate(-92deg) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.5% { opacity: 1; transform: translate(-1px, 12.4px) rotate(-92deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25.4% { opacity: 1; transform: translate(-1px, 12px) rotate(-96deg) scale(0.95); animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  33.8% { opacity: 1; transform: translate(-4.2px, 6px) rotate(-20deg) scale(0.95); animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  49.2% { opacity: 1; transform: translate(1px, -1px) rotate(52deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.7% { opacity: 1; transform: translate(1.8px, 0.1px) rotate(64deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65.4% { opacity: 1; transform: translate(1.1px, -1px) rotate(50deg) scale(0.95); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8% { opacity: 1; transform: translate(5.5px, -4px) rotate(50deg) scale(0.12); animation-timing-function: steps(1, end); }
  76.9% { opacity: 0; transform: translate(5.5px, -4px) rotate(50deg) scale(0.12); }
  100% { opacity: 0; transform: translate(5.5px, -4px) rotate(50deg) scale(0.12); }
}
@keyframes la-wind-arrow-up-sail {
  0% { transform: translate(-1px, 12.4px) rotate(-92deg) scale(0.3); animation-timing-function: steps(1, end); }
  10% { transform: translate(-1px, 12.4px) rotate(-92deg) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.5% { transform: translate(-1px, 12.4px) rotate(-92deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25.4% { transform: translate(-1px, 12px) rotate(-96deg) scale(0.95); animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  33.8% { transform: translate(-4.2px, 6px) rotate(-20deg) scale(0.95); animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  49.2% { transform: translate(1px, -1px) rotate(52deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.7% { transform: translate(1.8px, 0.1px) rotate(64deg) scale(0.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65.4% { transform: translate(1.1px, -1px) rotate(50deg) scale(0.95); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8% { transform: translate(5.5px, -4px) rotate(50deg) scale(0.12); animation-timing-function: steps(1, end); }
  99.2% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wind-arrow-up .la-wind-arrow-up__arrow, .la-wind-arrow-up .la-wind-arrow-up__mid, .la-wind-arrow-up .la-wind-arrow-up__low, .la-wind-arrow-up .la-wind-arrow-up__fx-kite, .la-wind-arrow-up .la-wind-arrow-up__fx-tail, .la-wind-arrow-up .la-wind-arrow-up__fx-gap, .la-wind-arrow-up .la-wind-arrow-up__sail { animation: none !important; } }
`

export function WindArrowUpIcon({ size = 24, animate, className, ...props }: WindArrowUpIconProps) {
  const id = `la-wind-arrow-up-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wind-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-sticks`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <g className="la-wind-arrow-up__sail">
            <path d="M11 0V12M5 5H17" stroke="#000" strokeWidth={.9} />
          </g>
        </mask>
        <mask id={`${id}-air`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <g className="la-wind-arrow-up__fx-gap">
            <path className="la-wind-arrow-up__fx-gap-kite" d="M11 .4 15.8 5 11 11.6 6.2 5ZM11 11.5c-1.9 1-.3 2.3-1.3 3.3s-2 .7-2.2 2.2" fill="#000" stroke="#000" strokeWidth={4.4} strokeLinejoin="round" strokeLinecap="round" />
          </g>
        </mask>
      </defs>
      <g className="la-wind-arrow-up__arrow">
        <path d="M11 3v6" />
        <path d="m8 6 3-3 3 3" />
      </g>
      <g mask={`url(#${id}-air)`}>
        <path className="la-wind-arrow-up__low" pathLength={1} d="M12.8 20.6A2 2 0 1 0 14 17H2" />
        <path className="la-wind-arrow-up__mid" pathLength={1} d="M17.5 9a2.5 2.5 0 1 1 2 4H2" />
      </g>
      <g mask={`url(#${id}-sticks)`}>
        <path className="la-wind-arrow-up__fx-kite" fill="currentColor" stroke="none" d="M11 .4 15.8 5 11 11.6 6.2 5Z" />
      </g>
      <path className="la-wind-arrow-up__fx-tail" strokeWidth={1.8} d="M11 11.5c-1.9 1-.3 2.3-1.3 3.3s-2 .7-2.2 2.2" />
    </svg>
  )
}

export default WindArrowUpIcon
