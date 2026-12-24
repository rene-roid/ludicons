import type { SVGProps } from 'react'

export interface CamcorderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolling: the lens irises down to a pinhole, then snaps wide open as it focuses; the record button is hit (the
// camcorder dips a pixel) and a solid record light blinks on in the body, twice, while it films; the light goes out
// and the lens eases back.
const css = `
.la-camcorder .la-camcorder__fx-rec { opacity: 0; }
.la-camcorder .la-camcorder__lens { transform-box: view-box; transform-origin: 8px 10px; }
.la-camcorder:hover .la-camcorder__cam, .la-camcorder.la-on .la-camcorder__cam { animation: la-camcorder-dip 1.2s both; }
.la-camcorder:hover .la-camcorder__lens, .la-camcorder.la-on .la-camcorder__lens { animation: la-camcorder-lens 1.2s both; }
.la-camcorder:hover .la-camcorder__fx-rec, .la-camcorder.la-on .la-camcorder__fx-rec { animation: la-camcorder-rec 1.2s steps(1, end) both; }
@keyframes la-camcorder-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { transform: scale(.5); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 74% { transform: scale(1.45); stroke-width: .9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-camcorder-dip {
  0%, 26% { transform: none; animation-timing-function: steps(1, end); }
  26.1%, 31% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 100% { transform: none; }
}
@keyframes la-camcorder-rec {
  0% { opacity: 0; }
  27% { opacity: 1; }
  46% { opacity: 0; }
  54% { opacity: 1; }
  74%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-camcorder .la-camcorder__cam, .la-camcorder .la-camcorder__lens, .la-camcorder .la-camcorder__fx-rec { animation: none !important; } }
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
      <g className="la-camcorder__cam">
        <path d="M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606" />
        <path d="M12 16h8a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-6.341" />
        <circle className="la-camcorder__lens" cx="8" cy="10" r="2" />
        <circle cx="8" cy="10" r="6" />
        {/* the record light, in the body */}
        <circle className="la-camcorder__fx-rec" cx="17.8" cy="12" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CamcorderIcon
