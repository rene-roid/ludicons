import { useId, type SVGProps } from 'react'

export interface RabbitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The magician's oldest trick: a top hat pops up around the rabbit, it ducks out of sight inside, the two ears peek over
// the brim, and it springs back out of the hat. Ta-da.
const css = `
.la-rabbit .la-rabbit__fx-hat { opacity: 0; transform-box: view-box; transform-origin: 12px 23px; }
.la-rabbit .la-rabbit__fx-cut { opacity: 0; }
.la-rabbit:hover .la-rabbit__rabbit, .la-rabbit.la-on .la-rabbit__rabbit { animation: la-rabbit-rabbit 1.25s both; }
.la-rabbit:hover .la-rabbit__fx-hat, .la-rabbit.la-on .la-rabbit__fx-hat { animation: la-rabbit-fx-hat 1.25s both; }
.la-rabbit:hover .la-rabbit__fx-cut, .la-rabbit.la-on .la-rabbit__fx-cut { animation: la-rabbit-fx-cut 1.25s both; }
@keyframes la-rabbit-rabbit {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29%, 40% { transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 59% { transform: translateY(6.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-rabbit-fx-hat {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 28% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { opacity: 1; transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rabbit-fx-cut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rabbit .la-rabbit__rabbit, .la-rabbit .la-rabbit__fx-hat, .la-rabbit .la-rabbit__fx-cut { animation: none !important; } }
`

export function RabbitIcon({ size = 24, animate, className, ...props }: RabbitIconProps) {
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
      className={`la-rabbit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-rabbit-hat-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <rect className="la-rabbit__fx-cut" x="-12" y="14" width="48" height="30" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-rabbit-band-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M4 17.6h16" stroke="#000" strokeWidth={1.2} strokeLinecap="butt" />
        </mask>
      </defs>
      <g mask={`url(#la-rabbit-hat-${id})`}>
        <g className="la-rabbit__rabbit">
          <path d="M13 16a3 3 0 0 1 2.24 5" />
          <path d="M18 12h.01" />
          <path d="M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3" />
          <path d="M20 8.54V4a2 2 0 1 0-4 0v3" />
          <path d="M7.612 12.524a3 3 0 1 0-1.6 4.3" />
        </g>
      </g>
      {/* the upturned top hat */}
      <g className="la-rabbit__fx-hat">
        <path className="la-rabbit__fx-hat-shape" fill="currentColor" mask={`url(#la-rabbit-band-${id})`} d="M2.5 14.2h19M5.6 14.2h12.8l-.7 7.8H6.3z" />
      </g>
    </svg>
  )
}

export default RabbitIcon
