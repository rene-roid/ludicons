import type { SVGProps } from 'react'

export interface PackagePenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed for: the pen is lifted, set down and rules a signature line beside the parcel, tipping upright as the hand moves
// along, while the parcel is tilted back to give it room; then the pen goes back to its place and the ink runs out along
// its line.
const css = `
.la-package-pen .la-package-pen__fx-ink { opacity: 0; }
.la-package-pen .la-package-pen__pen { transform-box: view-box; transform-origin: 13.1px 21.8px; }
.la-package-pen .la-package-pen__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-package-pen:hover .la-package-pen__pen, .la-package-pen.la-on .la-package-pen__pen { animation: la-package-pen-pen-act 1.2s both; }
.la-package-pen:hover .la-package-pen__fx-ink, .la-package-pen.la-on .la-package-pen__fx-ink { animation: la-package-pen-ink-act 1.2s both; }
.la-package-pen:hover .la-package-pen__box, .la-package-pen.la-on .la-package-pen__box { animation: la-package-pen-box-act 1.2s both; }
@keyframes la-package-pen-pen-act {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  10% { transform: translate(.6px, -1.2px) rotate(-5deg); animation-timing-function: ease-in-out; }
  20%, 23% { transform: translateX(.3px); animation-timing-function: linear; }
  58%, 64% { transform: translateX(6.6px) rotate(-44deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-package-pen-ink-act {
  0%, 22.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  58%, 70% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@keyframes la-package-pen-box-act {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44%, 64% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-pen .la-package-pen__pen, .la-package-pen .la-package-pen__fx-ink, .la-package-pen .la-package-pen__box { animation: none !important; } }
`

export function PackagePenIcon({ size = 24, animate, className, ...props }: PackagePenIconProps) {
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
      className={`la-package-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-package-pen__box">
        <path d="M12 14.34V12l8.71-5" />
        <path d="M21 9.114V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l5.087 2.907" />
        <path d="M3.29 7 12 12" />
        <path d="m7.5 4.27 9 5.15" />
      </g>
      <path className="la-package-pen__fx-ink" pathLength={1} d="M13.4 21.8h6.4" />
      <path className="la-package-pen__pen" d="M16.511 21.141a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .599.626z" />
    </svg>
  )
}

export default PackagePenIcon
