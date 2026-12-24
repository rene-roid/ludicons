import { type SVGProps, useId } from 'react'

export interface MirrorRectangularIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The light runs over it: the two glints slide down across the glass and out, a broad band of light sweeps after
// them, and the glints come in again behind it and slow down in their places. All of it stays inside the glass.
const css = `
.la-mirror-rectangular .la-mirror-rectangular__fx-light { opacity: 0; }
.la-mirror-rectangular:hover .la-mirror-rectangular__glints, .la-mirror-rectangular.la-on .la-mirror-rectangular__glints { animation: la-mirror-rectangular-glints 0.96s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__fx-light, .la-mirror-rectangular.la-on .la-mirror-rectangular__fx-light { animation: la-mirror-rectangular-light 0.96s both; }
@keyframes la-mirror-rectangular-glints {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  30.21% { transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  44.79% { transform: translate(-13px, -13px); animation-timing-function: cubic-bezier(.2, .6, .2, 1); }
  96.88%, 100% { transform: none; }
}
@keyframes la-mirror-rectangular-light {
  0% { opacity: 0; transform: translate(-14px, -14px); animation-timing-function: steps(1, end); }
  13.54% { opacity: 1; transform: translate(-14px, -14px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  66.67% { opacity: 1; transform: translate(15px, 15px); animation-timing-function: steps(1, end); }
  66.77%, 100% { opacity: 0; transform: translate(15px, 15px); }
}
@media (prefers-reduced-motion: reduce) { .la-mirror-rectangular .la-mirror-rectangular__glints, .la-mirror-rectangular .la-mirror-rectangular__fx-light { animation: none !important; } }
`

export function MirrorRectangularIcon({ size = 24, animate, className, ...props }: MirrorRectangularIconProps) {
  const id = `la-mirror-rectangular-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mirror-rectangular${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}>
          <rect x="4" y="2" width="16" height="20" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-glass)`}>
        <path className="la-mirror-rectangular__fx-light" strokeWidth={5} d="M-2 26 26 -2" />
        <g className="la-mirror-rectangular__glints">
          <path d="M11 6 8 9" />
          <path d="m16 7-8 8" />
        </g>
      </g>
      <rect x="4" y="2" width="16" height="20" rx="2" />
    </svg>
  )
}

export default MirrorRectangularIcon
