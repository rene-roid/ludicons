import { type SVGProps, useId } from 'react'

export interface LensIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The aperture of the lens: its blades turn in from the rim and close down to a small six-sided opening in the
// middle, hold there for a beat, and turn back out until the glass is clear.
const css = `
.la-lens .la-lens__fx-blades { opacity: 0; }
.la-lens .la-lens__iris { transform-box: view-box; transform-origin: 12px 12px; }
.la-lens:hover .la-lens__iris, .la-lens.la-on .la-lens__iris { animation: la-lens-iris 0.9s both; }
.la-lens:hover .la-lens__fx-blades, .la-lens.la-on .la-lens__fx-blades { animation: la-lens-blades 0.9s both; }
@keyframes la-lens-iris {
  0% { transform: rotate(0deg) scale(1.1); animation-timing-function: steps(1, end); }
  2.22% { transform: rotate(0deg) scale(1.1); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42.22%, 56.67% { transform: rotate(100deg) scale(0.4); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  95.56% { transform: rotate(0deg) scale(1.1); animation-timing-function: steps(1, end); }
  96.11%, 100% { transform: none; }
}
@keyframes la-lens-blades {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.22% { opacity: 1; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lens .la-lens__iris, .la-lens .la-lens__fx-blades { animation: none !important; } }
`

export function LensIcon({ size = 24, animate, className, ...props }: LensIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const openId = `la-lens-open-${uid}`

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
      className={`la-lens${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={openId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-lens__iris" fill="#000" stroke="none" d="M21.60 12.00L16.80 20.31L7.20 20.31L2.40 12.00L7.20 3.69L16.80 3.69z" />
        </mask>
      </defs>
      <path d="M15.725 7.296h.01" />
      <path d="M6 12a6 6 0 0 1 6-6" />
      <circle className="la-lens__fx-blades" cx="12" cy="12" r="10" fill="currentColor" stroke="none" mask={`url(#${openId})`} />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default LensIcon
