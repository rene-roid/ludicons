import { type SVGProps } from 'react'

export interface CamcorderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Recording: the lens zooms in and the record light comes on in the body, pulses once while it films and goes out as
// the lens zooms back.
const css = `
.la-camcorder .la-camcorder__lens { transform-box: view-box; transform-origin: 8px 10px; }
.la-camcorder .la-camcorder__fx-rec { opacity: 0; transform-box: view-box; transform-origin: 17.5px 12px; }
.la-camcorder:hover .la-camcorder__lens, .la-camcorder.la-on .la-camcorder__lens { animation: la-camcorder-lens 1s both; }
.la-camcorder:hover .la-camcorder__fx-rec, .la-camcorder.la-on .la-camcorder__fx-rec { animation: la-camcorder-fx-rec 1s both; }
@keyframes la-camcorder-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 64% { transform: scale(1.6); stroke-width: 1.25px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-camcorder-fx-rec {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  85.1%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-camcorder .la-camcorder__lens, .la-camcorder .la-camcorder__fx-rec { animation: none !important; } }
`

export function CamcorderIcon({ size = 24, animate, className, ...props }: CamcorderIconProps) {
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
      className={`la-camcorder${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606" />
      <path d="M12 16h8a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-6.341" />
      <circle className="la-camcorder__lens" cx="8" cy="10" r="2" />
      <circle cx="8" cy="10" r="6" />
      <circle className="la-camcorder__fx-rec" cx="17.5" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default CamcorderIcon
