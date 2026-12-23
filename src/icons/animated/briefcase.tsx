import { useId, type SVGProps } from 'react'

export interface BriefcaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Down to business: the handle is pushed down into the case and a document shoots up out of the top in its place; it is
// read, dropped back in, and the handle comes up again.
const css = `
.la-briefcase { overflow: visible; }
.la-briefcase .la-briefcase__fx-straps, .la-briefcase .la-briefcase__fx-handle, .la-briefcase .la-briefcase__fx-paper { opacity: 0; }
.la-briefcase:hover .la-briefcase__case, .la-briefcase.la-on .la-briefcase__case { animation: la-briefcase-dip 1.15s both; }
.la-briefcase:hover .la-briefcase__strap, .la-briefcase.la-on .la-briefcase__strap { animation: la-briefcase-hide 1.15s both; }
.la-briefcase:hover .la-briefcase__fx-straps, .la-briefcase.la-on .la-briefcase__fx-straps { animation: la-briefcase-show 1.15s both; }
.la-briefcase:hover .la-briefcase__fx-handle, .la-briefcase.la-on .la-briefcase__fx-handle { animation: la-briefcase-tuck 1.15s both; }
.la-briefcase:hover .la-briefcase__fx-paper, .la-briefcase.la-on .la-briefcase__fx-paper { animation: la-briefcase-read 1.15s both; }
@keyframes la-briefcase-dip {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 62% { transform: translateY(2px); animation-timing-function: ease-out; }
  67% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-briefcase-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-briefcase-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-briefcase-tuck {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 66% { opacity: 1; transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: none; }
}
@keyframes la-briefcase-read {
  0%, 13% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: none; animation-timing-function: linear; }
  54% { opacity: 1; transform: translateY(.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67%, 100% { opacity: 1; transform: translateY(12px); }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase .la-briefcase__case, .la-briefcase .la-briefcase__strap, .la-briefcase .la-briefcase__fx-straps, .la-briefcase .la-briefcase__fx-handle, .la-briefcase .la-briefcase__fx-paper { animation: none !important; } }
`

export function BriefcaseIcon({ size = 24, animate, className, ...props }: BriefcaseIconProps) {
  const id = `la-briefcase-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-briefcase${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the document comes out from behind the front of the case */}
        <clipPath id={`${id}-top`}>
          <path d="M-2-14h28V6H-2z" />
        </clipPath>
      </defs>
      <g className="la-briefcase__case">
        <g clipPath={`url(#${id}-top)`}>
          <path className="la-briefcase__fx-paper" d="M5.5 9v-12.6a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1V9M9-1.5h6M9 1.6h6" />
          <path className="la-briefcase__fx-handle" d="M16 9V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v5" />
        </g>
        <path className="la-briefcase__strap" d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
        <path className="la-briefcase__fx-straps" d="M8 6v14M16 6v14" />
      </g>
    </svg>
  )
}

export default BriefcaseIcon
