import type { SVGProps } from 'react'

export interface BrainCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The gears of thought: the cog is cranked round in four hard ratchet clicks of half a tooth each (wound back a
// little, then snapped on, the teeth jumping between upright and diagonal), and every click kicks the whole brain
// back on its base the other way (the recoil of the turn); after the last click the brain settles upright.
const css = `
.la-brain-cog__jolt { transform-box: view-box; transform-origin: 12px 22px; }
.la-brain-cog__cog { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-cog:hover .la-brain-cog__jolt, .la-brain-cog.la-on .la-brain-cog__jolt { animation: la-brain-cog-jolt 1.1s both; }
.la-brain-cog:hover .la-brain-cog__cog, .la-brain-cog.la-on .la-brain-cog__cog { animation: la-brain-cog-crank 1.1s both; }
@keyframes la-brain-cog-crank {
  0%, 5% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  14%, 21% { transform: rotate(22.5deg); animation-timing-function: ease-in-out; }
  26% { transform: rotate(14.5deg); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  31%, 38% { transform: rotate(45deg); animation-timing-function: ease-in-out; }
  43% { transform: rotate(37deg); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  48%, 55% { transform: rotate(67.5deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(59.5deg); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  65% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  65.5%, 100% { transform: none; }
}
@keyframes la-brain-cog-jolt {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-cog .la-brain-cog__jolt, .la-brain-cog .la-brain-cog__cog { animation: none !important; } }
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
      <g className="la-brain-cog__jolt">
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
    </svg>
  )
}

export default BrainCogIcon
