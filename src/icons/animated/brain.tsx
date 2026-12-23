import { type SVGProps, useId } from 'react'

export interface BrainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thinking: a thought hops from lobe to lobe, left to right and back, faster and faster, lighting each one up solid,
// until it clicks: eureka, the whole brain lights up with its folds cut out of it and light bursts off the top, and
// then it opens up again from the middle.
const css = `
.la-brain { overflow: visible; }
.la-brain .la-brain__fx-tl { opacity: 0; }
.la-brain .la-brain__fx-tr { opacity: 0; }
.la-brain .la-brain__fx-br { opacity: 0; }
.la-brain .la-brain__fx-bl { opacity: 0; }
.la-brain .la-brain__fx-ray { opacity: 0; }
.la-brain .la-brain__fold { opacity: 0; }
.la-brain .la-brain__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-brain:hover .la-brain__fx-tl, .la-brain.la-on .la-brain__fx-tl { animation: la-brain-tl 1.25s steps(1, end) both; }
.la-brain:hover .la-brain__fx-tr, .la-brain.la-on .la-brain__fx-tr { animation: la-brain-tr 1.25s steps(1, end) both; }
.la-brain:hover .la-brain__fx-br, .la-brain.la-on .la-brain__fx-br { animation: la-brain-br 1.25s steps(1, end) both; }
.la-brain:hover .la-brain__fx-bl, .la-brain.la-on .la-brain__fx-bl { animation: la-brain-bl 1.25s steps(1, end) both; }
.la-brain:hover .la-brain__fold, .la-brain.la-on .la-brain__fold { animation: la-brain-fold 1.25s steps(1, end) both; }
.la-brain:hover .la-brain__line, .la-brain.la-on .la-brain__line { animation: la-brain-line 1.25s steps(1, end) both; }
.la-brain:hover .la-brain__hole, .la-brain.la-on .la-brain__hole { animation: la-brain-hole 1.25s both; }
.la-brain:hover .la-brain__fx-ray, .la-brain.la-on .la-brain__fx-ray { animation: la-brain-ray 1.25s both; }
@keyframes la-brain-tl {
  0% { opacity: 0; }
  4% { opacity: 1; }
  16% { opacity: 0; }
  47.2% { opacity: 1; }
  90.4% { opacity: 0; }
}
@keyframes la-brain-br {
  0% { opacity: 0; }
  16% { opacity: 1; }
  27.2% { opacity: 0; }
  47.2% { opacity: 1; }
  90.4% { opacity: 0; }
}
@keyframes la-brain-tr {
  0% { opacity: 0; }
  27.2% { opacity: 1; }
  37.6% { opacity: 0; }
  47.2% { opacity: 1; }
  90.4% { opacity: 0; }
}
@keyframes la-brain-bl {
  0% { opacity: 0; }
  37.6% { opacity: 1; }
  47.2% { opacity: 0; }
  47.2% { opacity: 1; }
  90.4% { opacity: 0; }
}
@keyframes la-brain-fold {
  0% { opacity: 0; }
  47.2% { opacity: 1; }
  90.4% { opacity: 0; }
}
@keyframes la-brain-line {
  0% { opacity: 1; }
  47.2% { opacity: 0; }
  77.6%, 100% { opacity: 1; }
}
@keyframes la-brain-hole {
  0%, 77.6% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  90.4%, 100% { transform: scale(1); }
}
@keyframes la-brain-ray {
  0% { opacity: 0; stroke-dasharray: .6 2; stroke-dashoffset: .5; animation-timing-function: steps(1, end); }
  48.8% { opacity: 1; stroke-dasharray: .6 2; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.8% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.6% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.6% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  77.68%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-brain .la-brain__fx-tl, .la-brain .la-brain__fx-tr, .la-brain .la-brain__fx-br, .la-brain .la-brain__fx-bl, .la-brain .la-brain__fold, .la-brain .la-brain__line, .la-brain .la-brain__hole, .la-brain .la-brain__fx-ray { animation: none !important; } }
`

export function BrainIcon({ size = 24, animate, className, ...props }: BrainIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-brain-ink-${uid}`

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
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-brain__fold" stroke="#000" strokeWidth={1.8}>
            <path d="M12 18.4V4.5" />
            <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
            <path strokeWidth={1.5} d="M7.6 7.2c-1.5.6-2.2 2-1.9 3.5M16.4 7.2c1.5.6 2.2 2 1.9 3.5M5.7 15c1.5-.5 3 .2 3.6 1.7M18.3 15c-1.5-.5-3 .2-3.6 1.7" />
          </g>
          <circle className="la-brain__hole" cx="12" cy="12" r="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-brain__line" d="M12 18V5" />
      <path className="la-brain__line" d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
      <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
      <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
      <path d="M18 18a4 4 0 0 0 2-7.465" />
      <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
      <path d="M6 18a4 4 0 0 1-2-7.465" />
      <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      <g mask={`url(#${inkId})`} stroke="none" fill="currentColor">
        <path className="la-brain__fx-tl" d="M6 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM3 9a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM9 5 7 12h5V5z" />
        <path className="la-brain__fx-tr" d="M12 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM13 9a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 5v7h5l-2-7z" />
        <path className="la-brain__fx-br" d="M14 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 12v6h5v-6z" />
        <path className="la-brain__fx-bl" d="M2 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM4 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM7 12v6h5v-6z" />
      </g>
      <path className="la-brain__fx-ray" pathLength={1} d="M12-.6v-2.6" />
      <path className="la-brain__fx-ray" pathLength={1} d="M3 2.6 1.2.8" />
      <path className="la-brain__fx-ray" pathLength={1} d="M21 2.6 22.8.8" />
      <path className="la-brain__fx-ray" pathLength={1} d="M.2 9.4h-2.4" />
      <path className="la-brain__fx-ray" pathLength={1} d="M23.8 9.4h2.4" />
    </svg>
  )
}

export default BrainIcon
