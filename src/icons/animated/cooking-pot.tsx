import type { SVGProps } from 'react'

export interface CookingPotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the boil: the lid, tipped up off the rim, falls shut onto it with a clank (the pot jolts), and the steam
// blows it straight back open; then again. The lid turns about its low left end and only ever closes from its rest
// angle, so its knob never nears the top of the frame, and it shuts level a pixel above the rim so the two strokes
// don't fuse into one thick bar.
const css = `
.la-cooking-pot__lid { transform-box: view-box; transform-origin: 4px 8px; }
.la-cooking-pot:hover .la-cooking-pot__lid, .la-cooking-pot.la-on .la-cooking-pot__lid { animation: la-cooking-pot-clatter 1.1s both; }
.la-cooking-pot:hover .la-cooking-pot__pot, .la-cooking-pot.la-on .la-cooking-pot__pot { animation: la-cooking-pot-clank 1.1s both; }
@keyframes la-cooking-pot-clatter {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  13%, 17% { transform: translateY(1px) rotate(14deg); animation-timing-function: cubic-bezier(.15, .85, .3, 1); }
  29%, 37% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  50%, 54% { transform: translateY(1px) rotate(14deg); animation-timing-function: cubic-bezier(.15, .85, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-cooking-pot-clank {
  0%, 12% { transform: none; }
  13% { transform: translateY(.7px); animation-timing-function: ease-out; }
  21%, 49% { transform: none; }
  50% { transform: translateY(.7px); animation-timing-function: ease-out; }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cooking-pot .la-cooking-pot__lid, .la-cooking-pot .la-cooking-pot__pot { animation: none !important; } }
`

export function CookingPotIcon({ size = 24, animate, className, ...props }: CookingPotIconProps) {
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
      className={`la-cooking-pot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cooking-pot__pot">
        <path d="M2 12h20" />
        <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      </g>
      <g className="la-cooking-pot__lid">
        <path d="m4 8 16-4" />
        <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />
      </g>
    </svg>
  )
}

export default CookingPotIcon
