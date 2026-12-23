import type { SVGProps } from 'react'

export interface PackageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tumbling down the chute: the parcel leans back, then topples over onto its next side, and the next, and the next. A
// cube seen corner-on looks the same every third of a turn, so only the tape shows which side is up: it goes round from
// the lid to the right side to the left side and back on top. Each side lands with a thud.
const css = `
.la-package .la-package__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-package:hover .la-package__box, .la-package.la-on .la-package__box { animation: la-package-box-act 1.1s both; }
.la-package:hover .la-package__thud, .la-package.la-on .la-package__thud { animation: la-package-thud-act 1.1s both; }
@keyframes la-package-box-act {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29%, 37% { transform: rotate(120deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 62% { transform: rotate(240deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79%, 99.8% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-package-thud-act {
  0%, 28% { transform: none; animation-timing-function: steps(1, start); }
  29%, 33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  40%, 53% { transform: none; animation-timing-function: steps(1, start); }
  54%, 58% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  65%, 78% { transform: none; animation-timing-function: steps(1, start); }
  79%, 84% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  99%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package .la-package__box, .la-package .la-package__thud { animation: none !important; } }
`

export function PackageIcon({ size = 24, animate, className, ...props }: PackageIconProps) {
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
      className={`la-package${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-package__thud">
        <g className="la-package__box">
          <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
          <path d="M12 22V12" />
          <polyline points="3.29 7 12 12 20.71 7" />
          <path d="m7.5 4.27 9 5.15" />
        </g>
      </g>
    </svg>
  )
}

export default PackageIcon
