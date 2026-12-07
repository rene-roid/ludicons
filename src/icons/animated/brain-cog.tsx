import type { SVGProps } from 'react'

export interface BrainCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The gears of thought: the brain clenches like brain, squeezing in around the cog, which swells as it is cranked
// round in four heavy ratchet clicks of half a tooth each (the teeth jump between diagonal and upright, so every
// click shows, and each click jolts the brain); then the brain lets go and the cog settles back.
const css = `
.la-brain-cog__clench { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-cog__cog { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-cog__shiver { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-cog:hover .la-brain-cog__clench, .la-brain-cog.la-on .la-brain-cog__clench { animation: la-brain-cog-clench 1.2s both; }
.la-brain-cog:hover .la-brain-cog__shiver, .la-brain-cog.la-on .la-brain-cog__shiver { animation: la-brain-cog-shiver 1.2s both; }
.la-brain-cog:hover .la-brain-cog__cog, .la-brain-cog.la-on .la-brain-cog__cog { animation: la-brain-cog-crank 1.2s both; }
@keyframes la-brain-cog-clench {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22%, 58% { transform: scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-brain-cog-shiver {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  29% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  62%, 100% { transform: none; }
}
@keyframes la-brain-cog-crank {
  0%, 12% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  20%, 25% { transform: rotate(22.5deg) scale(1.18); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  31%, 36% { transform: rotate(45deg) scale(1.18); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  42%, 47% { transform: rotate(67.5deg) scale(1.18); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  53% { transform: rotate(90deg) scale(1.18); stroke-width: 1.7px; animation-timing-function: steps(1, end); }
  53.5%, 58% { transform: scale(1.18); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-cog .la-brain-cog__clench, .la-brain-cog .la-brain-cog__shiver, .la-brain-cog .la-brain-cog__cog { animation: none !important; } }
`

export function BrainCogIcon({ size = 24, animate, className, ...props }: BrainCogIconProps) {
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
      className={`la-brain-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brain-cog__clench">
        <g className="la-brain-cog__shiver">
          <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
          <path d="M18 18a4 4 0 0 0 2-7.464" />
          <path d="M4.033 17.483A4 4 0 0 0 11.46 20c.184-.31.896-.31 1.076 0a4 4 0 0 0 7.43-2.517" />
          <path d="M6 18a4 4 0 0 1-2-7.464" />
          <path d="M6.002 5.125a4 4 0 0 0-2.525 5.77" />
          <path d="M6.293 6.294a3 3 0 0 1-.287-1.098l-.004-.07a3 3 0 0 1 5.968-.543c.05.02.057.01.059 0a3 3 0 0 1 5.968.542l-.004.071a3 3 0 0 1-.287 1.098" />
          <g className="la-brain-cog__cog">
            <path d="m10.852 14.772-.383.923" />
            <path d="m10.852 9.228-.383-.923" />
            <path d="m13.148 14.772.382.924" />
            <path d="m13.53 8.305-.382.923" />
            <path d="m14.772 10.852.923-.383" />
            <path d="m14.772 13.148.923.383" />
            <path d="m9.228 10.852-.923-.383" />
            <path d="m9.228 13.148-.923.383" />
            <circle cx="12" cy="12" r="3" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BrainCogIcon
