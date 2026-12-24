import { type SVGProps, useId } from 'react'

export interface CrosshairIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking aim: a target comes up off centre and the four marks slide along the ring after it; they bring it to the
// middle, close in on it, and open up again as it is gone.
const css = `
.la-crosshair .la-crosshair__fx-target { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-crosshair:hover .la-crosshair__n, .la-crosshair.la-on .la-crosshair__n { animation: la-crosshair-n 1.15s both; }
.la-crosshair:hover .la-crosshair__s, .la-crosshair.la-on .la-crosshair__s { animation: la-crosshair-s 1.15s both; }
.la-crosshair:hover .la-crosshair__w, .la-crosshair.la-on .la-crosshair__w { animation: la-crosshair-w 1.15s both; }
.la-crosshair:hover .la-crosshair__e, .la-crosshair.la-on .la-crosshair__e { animation: la-crosshair-e 1.15s both; }
.la-crosshair:hover .la-crosshair__fx-target, .la-crosshair.la-on .la-crosshair__fx-target { animation: la-crosshair-fx-target 1.15s both; }
@keyframes la-crosshair-n {
  0%, 7.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.7%, 34.78% { transform: translate(3.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35%, 74.78% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91%, 100% { transform: none; }
}
@keyframes la-crosshair-s {
  0%, 7.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.7%, 34.78% { transform: translate(3.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35%, 74.78% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91%, 100% { transform: none; }
}
@keyframes la-crosshair-w {
  0%, 7.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.7%, 34.78% { transform: translate(0px, -2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35%, 74.78% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91%, 100% { transform: none; }
}
@keyframes la-crosshair-e {
  0%, 7.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.7%, 34.78% { transform: translate(0px, -2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35%, 74.78% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91%, 100% { transform: none; }
}
@keyframes la-crosshair-fx-target {
  0% { transform: translate(3.2px, -2.6px) scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  15.65%, 34.78% { transform: translate(3.2px, -2.6px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65%, 64.35% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.91% { transform: scale(1.3); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90.43%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-crosshair .la-crosshair__n, .la-crosshair .la-crosshair__s, .la-crosshair .la-crosshair__w, .la-crosshair .la-crosshair__e, .la-crosshair .la-crosshair__fx-target { animation: none !important; } }
`

export function CrosshairIcon({ size = 24, animate, className, ...props }: CrosshairIconProps) {
  const id = `la-crosshair-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-crosshair${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sight`}><circle cx="12" cy="12" r="11" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-sight)`}>
        <line className="la-crosshair__e" x1="22" x2="18" y1="12" y2="12" />
        <line className="la-crosshair__w" x1="6" x2="2" y1="12" y2="12" />
        <line className="la-crosshair__n" x1="12" x2="12" y1="6" y2="2" />
        <line className="la-crosshair__s" x1="12" x2="12" y1="22" y2="18" />
      </g>
      <circle cx="12" cy="12" r="10" />
      <circle className="la-crosshair__fx-target" cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default CrosshairIcon
