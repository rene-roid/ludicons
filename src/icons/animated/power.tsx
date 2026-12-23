import { useId, type SVGProps } from 'react'

export interface PowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Booting up: the upright is pushed down into the ring, which spins like a loader; when the gap comes round again the
// upright springs back up through it and the whole button lights up solid, then the light opens out into the ring.
const css = `
.la-power .la-power__fx-light { opacity: 0; }
.la-power .la-power__stem, .la-power .la-power__ring, .la-power .la-power__fx-light { transform-box: view-box; transform-origin: 12px 13px; }
.la-power .la-power__hole { transform-box: view-box; transform-origin: 12px 13px; transform: scale(0); }
.la-power:hover .la-power__stem, .la-power.la-on .la-power__stem { animation: la-power-stem 1.2s both; }
.la-power:hover .la-power__ring, .la-power.la-on .la-power__ring { animation: la-power-ring 1.2s both; }
.la-power:hover .la-power__fx-light, .la-power.la-on .la-power__fx-light { animation: la-power-fx-light 1.2s both; }
.la-power:hover .la-power__hole, .la-power.la-on .la-power__hole { animation: la-power-hole 1.2s both; }
@keyframes la-power-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10%, 50% { transform: translateY(6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-power-ring {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  54% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  54.1%, 100% { transform: none; }
}
@keyframes la-power-fx-light {
  0% { opacity: 0; transform: scale(.45); animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 80% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; transform: none; }
}
@keyframes la-power-hole {
  0%, 78% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-power .la-power__stem, .la-power .la-power__ring, .la-power .la-power__fx-light, .la-power .la-power__hole { animation: none !important; } }
`

export function PowerIcon({ size = 24, animate, className, ...props }: PowerIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-power-cut-${uid}`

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
      className={`la-power${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M12 0v12" stroke="black" strokeWidth={5.6} />
          <circle className="la-power__hole" cx="12" cy="13" r="10.5" fill="black" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${cutId})`}>
        <circle className="la-power__fx-light" cx="12" cy="13" r="9.5" fill="currentColor" stroke="none" />
      </g>
      <path className="la-power__stem" d="M12 2v10" />
      <path className="la-power__ring" d="M18.4 6.6a9 9 0 1 1-12.77.04" />
    </svg>
  )
}

export default PowerIcon
