import { useId, type SVGProps } from 'react'

export interface ShieldCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the check draws its long arm back and flicks it out, and the shield powers up solid from the tick with the
// check cut out of it and rays bursting off its rim.
const css = `
.la-shield-check { overflow: visible; }
.la-shield-check .la-shield-check__fx-solid { opacity: 0; }
.la-shield-check .la-shield-check__fx-ray { opacity: 0; }
.la-shield-check .la-shield-check__flood { transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-check .la-shield-check__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-shield-check:hover .la-shield-check__check, .la-shield-check.la-on .la-shield-check__check { animation: la-shield-check-check 1s both; }
.la-shield-check:hover .la-shield-check__fx-solid, .la-shield-check.la-on .la-shield-check__fx-solid { animation: la-shield-check-fx-solid 1s steps(1, end) both; }
.la-shield-check:hover .la-shield-check__flood, .la-shield-check.la-on .la-shield-check__flood { animation: la-shield-check-flood 1s both; }
.la-shield-check:hover .la-shield-check__hole, .la-shield-check.la-on .la-shield-check__hole { animation: la-shield-check-hole 1s both; }
.la-shield-check:hover .la-shield-check__fx-ray, .la-shield-check.la-on .la-shield-check__fx-ray { animation: la-shield-check-fx-ray 1s both; }
@keyframes la-shield-check-check {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-check-fx-solid {
  0% { opacity: 0; }
  35% { opacity: 1; }
  86%, 100% { opacity: 0; }
}
@keyframes la-shield-check-flood {
  0%, 35% { transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: scale(1); }
}
@keyframes la-shield-check-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  66% { transform: scale(.45); animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  86%, 100% { transform: scale(1); }
}
@keyframes la-shield-check-fx-ray {
  0% { opacity: 0; stroke-dasharray: .6 2; stroke-dashoffset: .5; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: .6 2; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-check .la-shield-check__check, .la-shield-check .la-shield-check__fx-solid, .la-shield-check .la-shield-check__flood, .la-shield-check .la-shield-check__hole, .la-shield-check .la-shield-check__fx-ray { animation: none !important; } }
`

export function ShieldCheckIcon({ size = 24, animate, className, ...props }: ShieldCheckIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-shield-check-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-shield-check__flood" cx="12" cy="12" r="13" fill="#fff" stroke="none" />
          <circle className="la-shield-check__hole" cx="12" cy="12" r="13" fill="#000" stroke="none" />
          <path d="m9 12 2 2 4-4" stroke="#000" />
        </mask>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g mask={`url(#la-shield-check-ink-${id})`}>
        <path className="la-shield-check__fx-solid" fill="currentColor" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <path className="la-shield-check__check" d="m9 12 2 2 4-4" pathLength={1} />
      <path className="la-shield-check__fx-ray" d="M1.8 3.2 0 1.4" pathLength={1} />
      <path className="la-shield-check__fx-ray" d="M22.2 3.2 24 1.4" pathLength={1} />
      <path className="la-shield-check__fx-ray" d="M.4 11h-2.6" pathLength={1} />
      <path className="la-shield-check__fx-ray" d="M23.6 11h2.6" pathLength={1} />
      <path className="la-shield-check__fx-ray" d="m3.4 19.8-1.8 1.8" pathLength={1} />
      <path className="la-shield-check__fx-ray" d="m20.6 19.8 1.8 1.8" pathLength={1} />
    </svg>
  )
}

export default ShieldCheckIcon
