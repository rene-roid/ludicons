import { type SVGProps, useId } from 'react'

export interface WeightTildeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Roughly this much: the weight fills up solid from the bottom, and its tilde runs on through it in white like a wave, never settling on one
// value; then the ink sinks away. The running tilde is a dash on a longer wave, cut out of the ink with a mask.
const css = `
.la-weight-tilde .la-weight-tilde__fx-ink, .la-weight-tilde .la-weight-tilde__fx-wave { opacity: 0; }
.la-weight-tilde:hover .la-weight-tilde__fx-ink, .la-weight-tilde.la-on .la-weight-tilde__fx-ink { animation: la-weight-tilde-ink 0.98s both; }
.la-weight-tilde:hover .la-weight-tilde__tilde, .la-weight-tilde.la-on .la-weight-tilde__tilde { animation: la-weight-tilde-tilde 0.98s both; }
.la-weight-tilde:hover .la-weight-tilde__fx-wave, .la-weight-tilde.la-on .la-weight-tilde__fx-wave { animation: la-weight-tilde-wave 0.98s both; }
@keyframes la-weight-tilde-ink {
  0% { opacity: 0; transform: translateY(15px); animation-timing-function: steps(1, end); }
  1.02% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24.49%, 71.43% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  95.41%, 100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-weight-tilde-tilde {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.69% { opacity: 0; animation-timing-function: steps(1, end); }
  83.16%, 100% { opacity: 1; }
}
@keyframes la-weight-tilde-wave {
  0% { opacity: 0; transform: none; stroke-dashoffset: -9.273; animation-timing-function: steps(1, end); }
  9.18%, 13.27% { opacity: 1; transform: none; stroke-dashoffset: -9.273; animation-timing-function: linear; }
  42.86% { opacity: 1; transform: translateX(8px); stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  42.96% { opacity: 1; transform: none; stroke-dashoffset: -9.273; animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  79.59% { opacity: 1; transform: translateX(8px); stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.41%, 100% { opacity: 0; transform: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-weight-tilde .la-weight-tilde__fx-ink, .la-weight-tilde .la-weight-tilde__tilde, .la-weight-tilde .la-weight-tilde__fx-wave { animation: none !important; } }
`

export function WeightTildeIcon({ size = 24, animate, className, ...props }: WeightTildeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bodyId = `la-weight-tilde-body-${uid}`
  const cutId = `la-weight-tilde-cut-${uid}`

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
      className={`la-weight-tilde${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bodyId}>
          <path d="M6.5 8a2 2 0 0 0-1.906 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-weight-tilde__fx-wave" stroke="#000" strokeDasharray="9.273 60" strokeDashoffset={-9.273} d="M-.001 15a2.5 2.5 0 0 1 4 0 2.5 2.5 0 0 0 4 0 2.5 2.5 0 0 1 4 0 2.5 2.5 0 0 0 4 0" />
        </mask>
      </defs>
      <path d="M6.5 8a2 2 0 0 0-1.906 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8z" />
      <path className="la-weight-tilde__tilde" d="M7.999 15a2.5 2.5 0 0 1 4 0 2.5 2.5 0 0 0 4 0" />
      <circle cx="12" cy="5" r="3" />
      <g clipPath={`url(#${bodyId})`}>
        <g mask={`url(#${cutId})`}>
          <path className="la-weight-tilde__fx-ink" fill="currentColor" stroke="none" d="M1 7h22v15H1z" />
        </g>
      </g>
    </svg>
  )
}

export default WeightTildeIcon
