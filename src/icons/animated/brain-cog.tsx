import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BrainCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Working it out: the cog in the middle turns, and the work spreads out from it to both sides until the whole brain
// around it is lit; as the cog runs down it draws in again. The cog has eight teeth, so half a turn lands on
// itself.
const css = `
.la-brain-cog .la-brain-cog__fx-ink { opacity: 0; }
.la-brain-cog .la-brain-cog__fx-reach { transform: scale(0); }
.la-brain-cog .la-brain-cog__cog, .la-brain-cog .la-brain-cog__fx-reach { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-cog:hover .la-brain-cog__cog, .la-brain-cog.la-on .la-brain-cog__cog { animation: la-brain-cog-cog 1.15s both; }
.la-brain-cog:hover .la-brain-cog__fx-reach, .la-brain-cog.la-on .la-brain-cog__fx-reach { animation: la-brain-cog-reach 1.15s both; }
.la-brain-cog:hover .la-brain-cog__fx-ink, .la-brain-cog.la-on .la-brain-cog__fx-ink { animation: la-brain-cog-ink 1.15s both; }
@keyframes la-brain-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  93.91% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  94.35%, 100% { transform: none; }
}
@keyframes la-brain-cog-reach {
  0%, 5.22% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  34.78%, 57.39% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.91%, 100% { transform: scaleX(0); }
}
@keyframes la-brain-cog-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.35% { opacity: 1; animation-timing-function: steps(1, end); }
  94.35%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-cog .la-brain-cog__cog, .la-brain-cog .la-brain-cog__fx-reach, .la-brain-cog .la-brain-cog__fx-ink { animation: none !important; } }
`

export function BrainCogIcon({ size = 24, animate, className, ...props }: BrainCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const litId = `la-brain-cog-lit-${uid}`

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
      <defs>
        <mask id={litId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-brain-cog__fx-reach" fill="#fff" stroke="none" d="M1 0h22v24H1z" />
          <circle cx="12" cy="12" r="5.85" fill="#000" stroke="none" />
        </mask>
      </defs>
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
      <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
      <path d="M18 18a4 4 0 0 0 2-7.464" />
      <path d="M4.033 17.483A4 4 0 0 0 11.46 20c.184-.31.896-.31 1.076 0a4 4 0 0 0 7.43-2.517" />
      <path d="M6 18a4 4 0 0 1-2-7.464" />
      <path d="M6.002 5.125a4 4 0 0 0-2.525 5.77" />
      <path d="M6.293 6.294a3 3 0 0 1-.287-1.098l-.004-.07a3 3 0 0 1 5.968-.543c.05.02.057.01.059 0a3 3 0 0 1 5.968.542l-.004.071a3 3 0 0 1-.287 1.098" />
      <g mask={`url(#${litId})`}>
        <path className="la-brain-cog__fx-ink" fill="currentColor" stroke="none" d="M6 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0zM3 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM9 5 7 12h5V5zM12 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0zM13 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 5v7h5l-2-7zM14 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 12v6h5v-6zM2 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM4 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM7 12v6h5v-6z" />
      </g>
    </svg>
  )
}

export default BrainCogIcon
