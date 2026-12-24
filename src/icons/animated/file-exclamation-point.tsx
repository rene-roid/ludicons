import type { SVGProps } from 'react'

export interface FileExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hey! HEY! The exclamation mark shouts, swelling up fat and black with rays flying off both sides, draws breath, and shouts
// again, louder.
const css = `
.la-file-exclamation-point__fx-ray { opacity: 0; }
.la-file-exclamation-point:hover .la-file-exclamation-point__bar, .la-file-exclamation-point.la-on .la-file-exclamation-point__bar { animation: la-file-exclamation-point-bar 1.1s both; }
.la-file-exclamation-point:hover .la-file-exclamation-point__dot, .la-file-exclamation-point.la-on .la-file-exclamation-point__dot { animation: la-file-exclamation-point-dot 1.1s both; }
.la-file-exclamation-point:hover .la-file-exclamation-point__fx-ray, .la-file-exclamation-point.la-on .la-file-exclamation-point__fx-ray { animation: la-file-exclamation-point-ray 1.1s both; }
@keyframes la-file-exclamation-point-bar {
  0% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 2; animation-timing-function: ease-in-out; }
  8% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15%, 18% { transform: none; stroke-width: 3.6; stroke-dasharray: .82 2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 40% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 66% { transform: none; stroke-width: 4.4; stroke-dasharray: .82 2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 2; }
}
@keyframes la-file-exclamation-point-dot {
  0% { transform: none; stroke-width: 2; animation-timing-function: ease-in-out; }
  8% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15%, 18% { transform: translateY(1.1px); stroke-width: 3.6; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 40% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 66% { transform: translateY(1.1px); stroke-width: 4.4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-file-exclamation-point-ray {
  0% { opacity: 0; stroke-dasharray: 0.3 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-dasharray: 0.3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  30% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -0.85; animation-timing-function: steps(1, end); }
  30.1% { opacity: 0; stroke-dasharray: 0.3 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 0.3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  68% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -0.85; animation-timing-function: steps(1, end); }
  68.1% { opacity: 0; stroke-dasharray: 0.3 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .3 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-exclamation-point .la-file-exclamation-point__bar, .la-file-exclamation-point .la-file-exclamation-point__dot, .la-file-exclamation-point .la-file-exclamation-point__fx-ray { animation: none !important; } }
`

export function FileExclamationPointIcon({ size = 24, animate, className, ...props }: FileExclamationPointIconProps) {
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
      className={`la-file-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path className="la-file-exclamation-point__bar" pathLength={1} d="M12 9v4" />
      <path className="la-file-exclamation-point__dot" d="M12 17h.01" />
      <path className="la-file-exclamation-point__fx-ray" pathLength={1} d="M15.42 9.52L16.31 8.72" />
      <path className="la-file-exclamation-point__fx-ray" pathLength={1} d="M16.6 12.6L17.8 12.6" />
      <path className="la-file-exclamation-point__fx-ray" pathLength={1} d="M15.42 15.68L16.31 16.48" />
      <path className="la-file-exclamation-point__fx-ray" pathLength={1} d="M8.58 15.68L7.69 16.48" />
      <path className="la-file-exclamation-point__fx-ray" pathLength={1} d="M7.4 12.6L6.2 12.6" />
      <path className="la-file-exclamation-point__fx-ray" pathLength={1} d="M8.58 9.52L7.69 8.72" />
    </svg>
  )
}

export default FileExclamationPointIcon
