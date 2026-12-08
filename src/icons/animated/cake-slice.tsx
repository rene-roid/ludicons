import type { SVGProps } from 'react'

export interface CakeSliceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cherry on top: the cherry is plucked up off the slice (the cream top closes up whole under it), hangs a
// beat, and is dropped back on; the soft sponge squishes under it, the cherry sinking with it, and both ease
// back up.
const css = `
.la-cake-slice__slice { transform-box: view-box; transform-origin: 12px 21px; }
.la-cake-slice__fx-top { opacity: 0; }
.la-cake-slice:hover .la-cake-slice__slice, .la-cake-slice.la-on .la-cake-slice__slice { animation: la-cake-slice-squish 1.1s both; }
.la-cake-slice:hover .la-cake-slice__cherry, .la-cake-slice.la-on .la-cake-slice__cherry { animation: la-cake-slice-drop 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-top, .la-cake-slice.la-on .la-cake-slice__fx-top { animation: la-cake-slice-top 1.1s steps(1, end) both; }
@keyframes la-cake-slice-drop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { transform: translate(-2px, -2.8px); animation-timing-function: ease-in-out; }
  34% { transform: translate(-2.1px, -2.95px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-cake-slice-squish {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: scale(1.05, .9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-cake-slice-top {
  0% { opacity: 0; }
  6% { opacity: 1; }
  46%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cake-slice .la-cake-slice__slice, .la-cake-slice .la-cake-slice__cherry, .la-cake-slice .la-cake-slice__fx-top { animation: none !important; } }
`

export function CakeSliceIcon({ size = 24, animate, className, ...props }: CakeSliceIconProps) {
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
      className={`la-cake-slice${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cake-slice__slice">
        <path d="M16 13H3" />
        <path d="M16 17H3" />
        <path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" />
        {/* the cream top where the cherry sits, closed up while the cherry is off */}
        <path className="la-cake-slice__fx-top" d="M7.2 7.9 10.4 5.6" />
      </g>
      <circle className="la-cake-slice__cherry" cx="9" cy="7" r="2" />
    </svg>
  )
}

export default CakeSliceIcon
