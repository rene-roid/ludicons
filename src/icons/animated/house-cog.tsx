import type { SVGProps } from 'react'
import { useId } from 'react'

export interface HouseCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Smart home: the cog is geared to the front door. It winds back, cranks the door half shut, then shut with a slam
// that rocks the whole house up onto its corner, and turns back to let the door open again.
const css = `
.la-house-cog .la-house-cog__fx-door { opacity: 0; transform-box: view-box; transform-origin: 9.4px 12px; transform: scaleX(0) skewY(-28deg); }
.la-house-cog .la-house-cog__house { transform-box: view-box; transform-origin: 20px 22px; }
.la-house-cog .la-house-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-house-cog:hover .la-house-cog__house, .la-house-cog.la-on .la-house-cog__house { animation: la-house-cog-rock 1.2s both; }
.la-house-cog:hover .la-house-cog__fx-door, .la-house-cog.la-on .la-house-cog__fx-door { animation: la-house-cog-door 1.2s both; }
.la-house-cog:hover .la-house-cog__cog, .la-house-cog.la-on .la-house-cog__cog { animation: la-house-cog-crank 1.2s both; }
@keyframes la-house-cog-rock {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: rotate(4.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65%, 100% { transform: none; }
}
@keyframes la-house-cog-crank {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  18%, 26% { transform: rotate(67.5deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44%, 60% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-house-cog-door {
  0% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  18%, 26% { opacity: 1; transform: scaleX(.5) skewY(-22deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44%, 60% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92%, 100% { opacity: 1; transform: scaleX(0) skewY(-28deg); }
}
@media (prefers-reduced-motion: reduce) { .la-house-cog .la-house-cog__house, .la-house-cog .la-house-cog__fx-door, .la-house-cog .la-house-cog__cog { animation: none !important; } }
`

export function HouseCogIcon({ size = 24, animate, className, ...props }: HouseCogIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-house-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-house-cog-doorway`}>
          <path d="M9.2 12.2h5.6v9.8H9.2z" />
        </clipPath>
        <mask id={`${id}-house-cog-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="5.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-house-cog__house">
        <g clipPath={`url(#${id}-house-cog-doorway)`} fill="currentColor" stroke="none">
          <g mask={`url(#${id}-house-cog-clear)`}>
            <path className="la-house-cog__fx-door" fillRule="evenodd" d="M9.4 12h5.2v10H9.4zM12.9 16a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" />
          </g>
        </g>
        <path d="M10.584 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.527l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10.001v.583" />
        <path d="M14 12h-4a1 1 0 0 0-1 1v8" />
        <g className="la-house-cog__cog">
          <path d="m14.305 19.53.923-.382" />
          <path d="m15.229 16.852-.924-.383" />
          <path d="m16.852 15.228-.383-.923" />
          <path d="m16.852 20.773-.383.924" />
          <path d="m19.148 15.228.383-.923" />
          <path d="m19.53 21.697-.382-.924" />
          <path d="m20.773 16.852.922-.383" />
          <path d="m20.773 19.148.922.383" />
          <circle cx="18" cy="18" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default HouseCogIcon
