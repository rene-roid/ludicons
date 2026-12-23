import { useId } from 'react'
import type { SVGProps } from 'react'

export interface RectangleEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A password is typed again: the three dots are selected one by one from the right, turning white on solid ink, and
// deleted at a stroke; a text cursor stands in the empty field, and then every key that is pressed shows its
// character for a moment, 7, x, o, before it hides behind a dot.
const css = `
.la-rectangle-ellipsis .la-rectangle-ellipsis__fx-select { opacity: 0; }
.la-rectangle-ellipsis .la-rectangle-ellipsis__fx-caret { opacity: 0; }
.la-rectangle-ellipsis .la-rectangle-ellipsis__fx-key-1 { opacity: 0; }
.la-rectangle-ellipsis .la-rectangle-ellipsis__fx-key-2 { opacity: 0; }
.la-rectangle-ellipsis .la-rectangle-ellipsis__fx-key-3 { opacity: 0; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__l, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__l { animation: la-rectangle-ellipsis-dot-l 1.35s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__m, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__m { animation: la-rectangle-ellipsis-dot-m 1.35s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__r, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__r { animation: la-rectangle-ellipsis-dot-r 1.35s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__fx-select, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__fx-select { animation: la-rectangle-ellipsis-select 1.35s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__fx-key-1, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__fx-key-1 { animation: la-rectangle-ellipsis-key-1 1.35s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__fx-key-2, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__fx-key-2 { animation: la-rectangle-ellipsis-key-2 1.35s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__fx-key-3, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__fx-key-3 { animation: la-rectangle-ellipsis-key-3 1.35s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__fx-caret, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__fx-caret { animation: la-rectangle-ellipsis-caret 1.35s both; }
@keyframes la-rectangle-ellipsis-dot-l {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17% { opacity: 0; animation-timing-function: steps(1, end); }
  52%, 100% { opacity: 1; }
}
@keyframes la-rectangle-ellipsis-dot-m {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11% { opacity: 0; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 1; }
}
@keyframes la-rectangle-ellipsis-dot-r {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-rectangle-ellipsis-select {
  0% { opacity: 0; transform: translateX(11.5px); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateX(11.5px); animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: translateX(6.5px); animation-timing-function: steps(1, end); }
  17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  28%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rectangle-ellipsis-key-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  52%, 100% { opacity: 0; }
}
@keyframes la-rectangle-ellipsis-key-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; }
}
@keyframes la-rectangle-ellipsis-key-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-rectangle-ellipsis-caret {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: translateX(5px); animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: translateX(10px); animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: translateX(10px); }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-ellipsis .la-rectangle-ellipsis__l, .la-rectangle-ellipsis .la-rectangle-ellipsis__m, .la-rectangle-ellipsis .la-rectangle-ellipsis__r, .la-rectangle-ellipsis .la-rectangle-ellipsis__fx-select, .la-rectangle-ellipsis .la-rectangle-ellipsis__fx-key-1, .la-rectangle-ellipsis .la-rectangle-ellipsis__fx-key-2, .la-rectangle-ellipsis .la-rectangle-ellipsis__fx-key-3, .la-rectangle-ellipsis .la-rectangle-ellipsis__fx-caret { animation: none !important; } }
`

export function RectangleEllipsisIcon({ size = 24, animate, className, ...props }: RectangleEllipsisIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-rectangle-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-rectangle-ellipsis-dots-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="2.5" y="6.5" width="19" height="11" rx="1.5" fill="#fff" stroke="none" />
          <path d="M7 12h.01M12 12h.01M17 12h.01" stroke="#000" strokeWidth={2.4} />
        </mask>
      </defs>
      <g mask={`url(#la-rectangle-ellipsis-dots-${uid})`}>
        <rect className="la-rectangle-ellipsis__fx-select" x="3" y="6" width="19" height="12" fill="currentColor" stroke="none" />
      </g>
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <path className="la-rectangle-ellipsis__m" d="M12 12h.01" />
      <path className="la-rectangle-ellipsis__r" d="M17 12h.01" />
      <path className="la-rectangle-ellipsis__l" d="M7 12h.01" />
      <path className="la-rectangle-ellipsis__fx-key-1" d="M5.4 9.3h3.2l-2 5.4" />
      <path className="la-rectangle-ellipsis__fx-key-2" d="m10.3 9.3 3.4 5.4M13.7 9.3l-3.4 5.4" />
      <path className="la-rectangle-ellipsis__fx-key-3" d="M17 9.2c2.4 0 2.4 5.6 0 5.6s-2.4-5.6 0-5.6" />
      <path className="la-rectangle-ellipsis__fx-caret" d="M7 9.2v5.6" />
    </svg>
  )
}

export default RectangleEllipsisIcon
