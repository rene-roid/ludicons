import type { SVGProps } from 'react'

export interface PackageOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut and burst open: the four flaps fold up, and in, and the parcel sits closed for a beat with its seam showing; it
// sinks as it strains, and the flaps burst up and out again. The folding poses are stand-ins shown one after another.
const css = `
.la-package-open .la-package-open__fx-mid, .la-package-open .la-package-open__fx-up, .la-package-open .la-package-open__fx-shut { opacity: 0; }
.la-package-open:hover .la-package-open__open, .la-package-open.la-on .la-package-open__open { animation: la-package-open-open-act 1s both; }
.la-package-open:hover .la-package-open__fx-mid, .la-package-open.la-on .la-package-open__fx-mid { animation: la-package-open-mid-act 1s both; }
.la-package-open:hover .la-package-open__fx-up, .la-package-open.la-on .la-package-open__fx-up { animation: la-package-open-up-act 1s both; }
.la-package-open:hover .la-package-open__fx-shut, .la-package-open.la-on .la-package-open__fx-shut { animation: la-package-open-shut-act 1s both; }
.la-package-open:hover .la-package-open__box, .la-package-open.la-on .la-package-open__box { animation: la-package-open-box-act 1s both; }
@keyframes la-package-open-open-act {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 1; }
}
@keyframes la-package-open-mid-act {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  11% { opacity: 0; animation-timing-function: steps(1, end); }
  53% { opacity: 1; animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 0; }
}
@keyframes la-package-open-up-act {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 1; animation-timing-function: steps(1, end); }
  17% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  53%, 100% { opacity: 0; }
}
@keyframes la-package-open-shut-act {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  48%, 100% { opacity: 0; }
}
@keyframes la-package-open-box-act {
  0%, 16% { transform: none; animation-timing-function: steps(1, start); }
  17%, 21% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32% { transform: none; animation-timing-function: ease-in-out; }
  44%, 47% { transform: translateY(1.2px); animation-timing-function: steps(1, start); }
  48%, 57% { transform: none; animation-timing-function: steps(1, start); }
  58%, 66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-open .la-package-open__open, .la-package-open .la-package-open__fx-mid, .la-package-open .la-package-open__fx-up, .la-package-open .la-package-open__fx-shut, .la-package-open .la-package-open__box { animation: none !important; } }
`

export function PackageOpenIcon({ size = 24, animate, className, ...props }: PackageOpenIconProps) {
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
      <g className="la-package-open__box">
        <g className="la-package-open__open">
          <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" />
          <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" />
          <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z" />
        </g>
        <path d="M12 22v-9" />
        <g>
          <path className="la-package-open__fx-mid" d="M4 9V16.87a2.06 2.06 0 0 0 1.11 1.83l6 3.08a1.93 1.93 0 0 0 1.78 0l6-3.08A2.06 2.06 0 0 0 20 16.87V9" />
          <path className="la-package-open__fx-mid" d="M12 4l2.6 -2.6 8 4.5 -2.6 2.6zM12 4l-2.6 -2.6 -8 4.5 2.6 2.6zM4 8.5l8 4.5 8-4.5" />
        </g>
        <g>
          <path className="la-package-open__fx-up" d="M4 6.5V16.87a2.06 2.06 0 0 0 1.11 1.83l6 3.08a1.93 1.93 0 0 0 1.78 0l6-3.08A2.06 2.06 0 0 0 20 16.87V6.5" />
          <path className="la-package-open__fx-up" d="M12 2 20 6.5 12 11 4 6.5zM12 11v2" />
        </g>
        <g>
          <path className="la-package-open__fx-shut" d="M4 8.5V16.87a2.06 2.06 0 0 0 1.11 1.83l6 3.08a1.93 1.93 0 0 0 1.78 0l6-3.08A2.06 2.06 0 0 0 20 16.87V8.5" />
          <path className="la-package-open__fx-shut" d="M12 4 20 8.5 12 13 4 8.5zM8 6.25l8 4.5" />
        </g>
      </g>
    </svg>
  )
}

export default PackageOpenIcon
