import { type SVGProps, useId } from 'react'

export interface PackageOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unpacked: the flaps are folded shut, the box gives, and they fly open again on the dark inside, and what was
// in it comes up out of the box; then the inside clears. The flaps are swapped for two drawings of themselves,
// half shut and shut; the item is shared with package-*.
const css = `
.la-package-open .la-package-open__fx-item, .la-package-open .la-package-open__fx-dark, .la-package-open .la-package-open__fx-mid, .la-package-open .la-package-open__fx-shut { opacity: 0; }
.la-package-open .la-package-open__fx-item { opacity: 0; transform-box: view-box; transform-origin: 12px 8.5px; }
.la-package-open:hover .la-package-open__open, .la-package-open.la-on .la-package-open__open { animation: la-package-open-open 0.98s both; }
.la-package-open:hover .la-package-open__fx-mid, .la-package-open.la-on .la-package-open__fx-mid { animation: la-package-open-mid 0.98s both; }
.la-package-open:hover .la-package-open__fx-shut, .la-package-open.la-on .la-package-open__fx-shut { animation: la-package-open-shut 0.98s both; }
.la-package-open:hover .la-package-open__box, .la-package-open.la-on .la-package-open__box { animation: la-package-open-box 0.98s both; }
.la-package-open:hover .la-package-open__fx-dark, .la-package-open.la-on .la-package-open__fx-dark { animation: la-package-open-dark 0.98s both; }
.la-package-open:hover .la-package-open__fx-item, .la-package-open.la-on .la-package-open__fx-item { animation: la-package-open-item 0.98s both; }
@keyframes la-package-open-open {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.08% { opacity: 0; animation-timing-function: steps(1, end); }
  38.27%, 100% { opacity: 1; animation-timing-function: steps(1, end); }
}
@keyframes la-package-open-mid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.08% { opacity: 1; animation-timing-function: steps(1, end); }
  8.67% { opacity: 0; animation-timing-function: steps(1, end); }
  33.67% { opacity: 1; animation-timing-function: steps(1, end); }
  38.27%, 100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-package-open-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.67% { opacity: 1; animation-timing-function: steps(1, end); }
  33.67%, 100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-package-open-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  8.67% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.39% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57%, 33.67% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.9%, 100% { transform: none; }
}
@keyframes la-package-open-dark {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.84% { opacity: 1; transform: translate(0px, 9.5px); animation-timing-function: steps(1, end); }
  91.94%, 100% { opacity: 0; transform: translate(0px, 9.5px); }
}
@keyframes la-package-open-item {
  0% { opacity: 0; transform: translateY(1.5px) scale(.3); animation-timing-function: steps(1, end); }
  39.8% { opacity: 1; transform: translateY(1.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.06% { opacity: 1; transform: none; animation-timing-function: linear; }
  60.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.43% { opacity: 1; transform: translate(0px, -8px); animation-timing-function: steps(1, end); }
  71.53%, 100% { opacity: 0; transform: translate(0px, -8px); }
}
@media (prefers-reduced-motion: reduce) { .la-package-open .la-package-open__open, .la-package-open .la-package-open__fx-mid, .la-package-open .la-package-open__fx-shut, .la-package-open .la-package-open__box, .la-package-open .la-package-open__fx-dark, .la-package-open .la-package-open__fx-item { animation: none !important; } }
`

export function PackageOpenIcon({ size = 24, animate, className, ...props }: PackageOpenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-package-open-top-${uid}`
  const itemId = `la-package-open-item-${uid}`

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
      className={`la-package-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="M12 4 20 8.5 12 13 4 8.5z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={itemId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <circle className="la-package-open__fx-item" cx="12" cy="8.5" r="2.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-package-open__box">
        <g clipPath={`url(#${topId})`}>
          <g mask={`url(#${itemId})`}>
            <path className="la-package-open__fx-dark" fill="currentColor" stroke="none" d="M3 3h18v11H3z" />
          </g>
        </g>
        <path d="M12 22v-9" />
        <g className="la-package-open__open">
          <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" />
          <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" />
          <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z" />
        </g>
        <path className="la-package-open__fx-mid" d="M4 8.5v8.37a2.06 2.06 0 0 0 1.11 1.83l6 3.08a1.93 1.93 0 0 0 1.78 0l6-3.08A2.06 2.06 0 0 0 20 16.87V8.5l2.6-2.6-8-4.5L12 4 9.4 1.4l-8 4.5L4 8.5l8 4.5 8-4.5L12 4 4 8.5" />
        <path className="la-package-open__fx-shut" d="M4 8.5v8.37a2.06 2.06 0 0 0 1.11 1.83l6 3.08a1.93 1.93 0 0 0 1.78 0l6-3.08A2.06 2.06 0 0 0 20 16.87V8.5L12 4 4 8.5l8 4.5 8-4.5M8 6.25l8 4.5" />
      </g>
    </svg>
  )
}

export default PackageOpenIcon
