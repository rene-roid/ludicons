import { type SVGProps } from 'react'

export interface FaceNeutralIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unimpressed: its lids come down half way and it looks slowly to one side, then to the other, before the lids lift
// and it is as blank as before.
const css = `
.la-face-neutral .la-face-neutral__fx-lid { opacity: 0; }
.la-face-neutral:hover .la-face-neutral__fx-lid, .la-face-neutral.la-on .la-face-neutral__fx-lid { animation: la-face-neutral-fx-lid 1.1s both; }
.la-face-neutral:hover .la-face-neutral__eyes, .la-face-neutral.la-on .la-face-neutral__eyes { animation: la-face-neutral-eyes 1.1s both; }
@keyframes la-face-neutral-fx-lid {
  0% { opacity: 1; stroke-dasharray: 0.01 2.1; stroke-dashoffset: -0.495; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.27%, 76.36% { opacity: 1; stroke-dasharray: 1 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36% { opacity: 1; stroke-dasharray: 0.01 2.1; stroke-dashoffset: -0.495; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0.01 2.1; stroke-dashoffset: -0.495; }
}
@keyframes la-face-neutral-eyes {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.27% { transform: translateY(1.3px); stroke-width: 2.8px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.91%, 43.64% { transform: translate(-1.1px, 1.3px); stroke-width: 2.8px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.82%, 74.55% { transform: translate(1.1px, 1.3px); stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-face-neutral .la-face-neutral__fx-lid, .la-face-neutral .la-face-neutral__eyes { animation: none !important; } }
`

export function FaceNeutralIcon({ size = 24, animate, className, ...props }: FaceNeutralIconProps) {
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
      className={`la-face-neutral${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-face-neutral__eyes">
        <path d="M15 10V9" />
        <path d="M9 10V9" />
      </g>
      <path className="la-face-neutral__fx-lid" pathLength={1} d="M13.4 9h3.2" />
      <path className="la-face-neutral__fx-lid" pathLength={1} d="M7.4 9h3.2" />
      <path d="M8 16h8" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FaceNeutralIcon
