import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BrainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An idea: it starts in the middle of the brain and spreads out to both sides until the whole of it is lit, with
// its folds in white, and light shoots off the top; then it draws back to where it came from.
const css = `
.la-brain { overflow: visible; }
.la-brain .la-brain__fx-ray, .la-brain .la-brain__fx-ink { opacity: 0; }
.la-brain .la-brain__fx-reach { transform: scale(0); }
.la-brain .la-brain__fx-reach { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain:hover .la-brain__fx-reach, .la-brain.la-on .la-brain__fx-reach { animation: la-brain-reach 1.1s both; }
.la-brain:hover .la-brain__fx-ink, .la-brain.la-on .la-brain__fx-ink { animation: la-brain-ink 1.1s both; }
.la-brain:hover .la-brain__fx-ray, .la-brain.la-on .la-brain__fx-ray { animation: la-brain-ray 1.1s both; }
@keyframes la-brain-reach {
  0%, 2.73% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  35.45%, 58.18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  95.45%, 100% { transform: scaleX(0); }
}
@keyframes la-brain-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.82% { opacity: 1; animation-timing-function: steps(1, end); }
  95.91%, 100% { opacity: 0; }
}
@keyframes la-brain-ray {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.82%, 54.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  69.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  69.55%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-brain .la-brain__fx-reach, .la-brain .la-brain__fx-ink, .la-brain .la-brain__fx-ray { animation: none !important; } }
`

export function BrainIcon({ size = 24, animate, className, ...props }: BrainIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const litId = `la-brain-lit-${uid}`
  const darkId = `la-brain-dark-${uid}`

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
      className={`la-brain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={litId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-brain__fx-reach" fill="#fff" stroke="none" d="M1 0h22v24H1z" />
          <g stroke="#000" strokeWidth={1.8}>
            <path d="M12 18.4V4.5" />
            <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
            <path strokeWidth={1.5} d="M7.6 7.2c-1.5.6-2.2 2-1.9 3.5M16.4 7.2c1.5.6 2.2 2 1.9 3.5M5.7 15c1.5-.5 3 .2 3.6 1.7M18.3 15c-1.5-.5-3 .2-3.6 1.7" />
          </g>
        </mask>
        <mask id={darkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-brain__fx-reach" fill="#000" stroke="none" d="M1 0h22v24H1z" />
        </mask>
      </defs>
      <g mask={`url(#${darkId})`}>
        <path d="M12 18V5" />
        <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
      </g>
      <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
      <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
      <path d="M18 18a4 4 0 0 0 2-7.465" />
      <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
      <path d="M6 18a4 4 0 0 1-2-7.465" />
      <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      <g mask={`url(#${litId})`}>
        <path className="la-brain__fx-ink" fill="currentColor" stroke="none" d="M6 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0zM3 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM9 5 7 12h5V5zM12 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0zM13 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 5v7h5l-2-7zM14 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 12v6h5v-6zM2 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM4 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM7 12v6h5v-6z" />
      </g>
      <path className="la-brain__fx-ray" pathLength={1} d="M12-.6v-2.6" />
      <path className="la-brain__fx-ray" pathLength={1} d="M3 2.6 1.2.8" />
      <path className="la-brain__fx-ray" pathLength={1} d="M21 2.6 22.8.8" />
    </svg>
  )
}

export default BrainIcon
