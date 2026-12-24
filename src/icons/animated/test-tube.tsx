import { type SVGProps, useId } from 'react'

export interface TestTubeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Elephant toothpaste: the liquid turns dark, fizzes and shoots up the tube, a big head of foam swells out of the
// mouth and runs down both sides, drips off, and the rest sinks back and clears.
const css = `
.la-test-tube { overflow: visible; }
.la-test-tube__fx-brew, .la-test-tube__fx-foam, .la-test-tube__fx-run-l, .la-test-tube__fx-run-r { opacity: 0; }
.la-test-tube__fx-foam { transform-box: view-box; transform-origin: 12px 1px; }
.la-test-tube__fx-bub-a, .la-test-tube__fx-bub-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-test-tube:hover .la-test-tube__line, .la-test-tube.la-on .la-test-tube__line { animation: la-test-tube-line 1.2s both; }
.la-test-tube:hover .la-test-tube__fx-brew, .la-test-tube.la-on .la-test-tube__fx-brew { animation: la-test-tube-brew 1.2s both; }
.la-test-tube:hover .la-test-tube__fx-bub-a, .la-test-tube.la-on .la-test-tube__fx-bub-a { animation: la-test-tube-bub-a 1.2s both; }
.la-test-tube:hover .la-test-tube__fx-bub-b, .la-test-tube.la-on .la-test-tube__fx-bub-b { animation: la-test-tube-bub-b 1.2s both; }
.la-test-tube:hover .la-test-tube__fx-foam, .la-test-tube.la-on .la-test-tube__fx-foam { animation: la-test-tube-foam 1.2s both; }
.la-test-tube:hover .la-test-tube__fx-run-l, .la-test-tube.la-on .la-test-tube__fx-run-l { animation: la-test-tube-run-l 1.2s both; }
.la-test-tube:hover .la-test-tube__fx-run-r, .la-test-tube.la-on .la-test-tube__fx-run-r { animation: la-test-tube-run-r 1.2s both; }
@keyframes la-test-tube-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.17% { opacity: 0; animation-timing-function: steps(1, end); }
  86.67%, 100% { opacity: 1; }
}
@keyframes la-test-tube-brew {
  0% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.67% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { opacity: 1; transform: none; }
  65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; transform: translateY(24px); animation-timing-function: steps(1, end); }
  93.42%, 100% { opacity: 0; transform: translateY(24px); }
}
@keyframes la-test-tube-bub-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  28.33% { opacity: 1; transform: translateY(-9px) scale(1.1); animation-timing-function: steps(1, end); }
  28.42% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  43.33% { opacity: 1; transform: translateY(-9px) scale(1.1); animation-timing-function: steps(1, end); }
  43.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-test-tube-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  35.83% { opacity: 1; transform: translateY(-8px) scale(1.1); animation-timing-function: steps(1, end); }
  35.92% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  58.33% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  75% { opacity: 1; transform: translateY(-8px) scale(1.1); animation-timing-function: steps(1, end); }
  75.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-test-tube-foam {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  32.08% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; transform: scale(1); }
  61.67% { opacity: 1; transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.67% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  76.75%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-test-tube-run-l {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  39.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.83% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  81.75%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.1; }
}
@keyframes la-test-tube-run-r {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  41.67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-test-tube .la-test-tube__line, .la-test-tube .la-test-tube__fx-brew, .la-test-tube .la-test-tube__fx-bub-a, .la-test-tube .la-test-tube__fx-bub-b, .la-test-tube .la-test-tube__fx-foam, .la-test-tube .la-test-tube__fx-run-l, .la-test-tube .la-test-tube__fx-run-r { animation: none !important; } }
`

export function TestTubeIcon({ size = 24, animate, className, ...props }: TestTubeIconProps) {
  const id = `la-test-tube-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-test-tube${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}><path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2z" /></clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-test-tube__fx-bub-a" cx="11.4" cy="19.4" r="1" fill="#000" stroke="none" />
          <circle className="la-test-tube__fx-bub-b" cx="12.6" cy="19" r="1.1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-test-tube__line" d="M14.5 16h-5" />
      <path className="la-test-tube__fx-run-l" pathLength={1} strokeWidth={3.4} d="M5.6 0V15.5" />
      <path className="la-test-tube__fx-run-r" pathLength={1} strokeWidth={3.4} d="M18.2 0V9" />
      <path className="la-test-tube__fx-foam" fill="currentColor" stroke="none" d="M7 3A3.2 3.2 0 0 1 4.6-2 3.2 3.2 0 0 1 8.2-5.4 4 4 0 0 1 15-6.2 3.4 3.4 0 0 1 19.4-2.4 3 3 0 0 1 17.4 3z" />
      <g clipPath={`url(#${id}-glass)`}>
        <g mask={`url(#${id}-fizz)`}>
          <path className="la-test-tube__fx-brew" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
        </g>
      </g>
      <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" />
      <path d="M8.5 2h7" />
    </svg>
  )
}

export default TestTubeIcon
