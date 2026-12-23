import type { SVGProps } from 'react'

export interface PackageQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is in it?: the parcel is held up to the ear and shaken, twice each way, and the question mark tilts its head on
// its dot, ponders, and straightens up.
const css = `
.la-package-question-mark .la-package-question-mark__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-package-question-mark .la-package-question-mark__mark { transform-box: view-box; transform-origin: 19px 22px; }
.la-package-question-mark:hover .la-package-question-mark__box, .la-package-question-mark.la-on .la-package-question-mark__box { animation: la-package-question-mark-box-act 1.15s both; }
.la-package-question-mark:hover .la-package-question-mark__mark, .la-package-question-mark.la-on .la-package-question-mark__mark { animation: la-package-question-mark-mark-act 1.15s both; }
@keyframes la-package-question-mark-box-act {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  21% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  31% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  41% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-package-question-mark-mark-act {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 72% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-question-mark .la-package-question-mark__box, .la-package-question-mark .la-package-question-mark__mark { animation: none !important; } }
`

export function PackageQuestionMarkIcon({ size = 24, animate, className, ...props }: PackageQuestionMarkIconProps) {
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
      className={`la-package-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-package-question-mark__box">
        <path d="M12 22V12l8.71-5" />
        <path d="M21 10.342V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2.33-1.332" />
        <path d="M3.29 7 12 12" />
        <path d="m7.5 4.27 9 5.15" />
      </g>
      <g className="la-package-question-mark__mark">
        <path d="M19 18.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
        <path d="M19 22h.01" />
      </g>
    </svg>
  )
}

export default PackageQuestionMarkIcon
