import { useId, type SVGProps } from 'react'

export interface FileDigitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counting: the two digits roll over like a counter, 0 to 1 and 1 to 0, hold, and roll on back to 0 and 1.
const css = `
.la-file-digit__fx-next-1, .la-file-digit__fx-next-0 { opacity: 0; }
.la-file-digit:hover .la-file-digit__zero, .la-file-digit.la-on .la-file-digit__zero { animation: la-file-digit-zero .95s both; }
.la-file-digit:hover .la-file-digit__fx-next-1, .la-file-digit.la-on .la-file-digit__fx-next-1 { animation: la-file-digit-next-1 .95s both; }
.la-file-digit:hover .la-file-digit__one, .la-file-digit.la-on .la-file-digit__one { animation: la-file-digit-one .95s both; }
.la-file-digit:hover .la-file-digit__fx-next-0, .la-file-digit.la-on .la-file-digit__fx-next-0 { animation: la-file-digit-next-0 .95s both; }
@keyframes la-file-digit-zero {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.37% { transform: translateY(-9px); animation-timing-function: steps(1, end); }
  27.47%, 50.53% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.11%, 100% { transform: none; }
}
@keyframes la-file-digit-next-1 {
  0%, 0% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.37%, 50.53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.11% { opacity: 1; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  82.21%, 100% { opacity: 0; transform: translateY(-9px); }
}
@keyframes la-file-digit-one {
  0%, 9.47% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.84% { transform: translateY(-9px); animation-timing-function: steps(1, end); }
  36.95%, 60% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.58%, 100% { transform: none; }
}
@keyframes la-file-digit-next-0 {
  0%, 9.47% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.84%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.58% { opacity: 1; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  91.68%, 100% { opacity: 0; transform: translateY(-9px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-digit .la-file-digit__zero, .la-file-digit .la-file-digit__fx-next-1, .la-file-digit .la-file-digit__one, .la-file-digit .la-file-digit__fx-next-0 { animation: none !important; } }
`

export function FileDigitIcon({ size = 24, animate, className, ...props }: FileDigitIconProps) {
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
      className={`la-file-digit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-digit-window-${uid}`}>
          <path d="M0 14.500h16V23.500H0z" />
        </clipPath>
      </defs>
      <path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#la-file-digit-window-${uid})`}>
        <g className="la-file-digit__one">
          <path d="M10 16h2v6" />
          <path d="M10 22h4" />
        </g>
        <rect className="la-file-digit__zero" x="2" y="16" width="4" height="6" rx="2" />
        <path className="la-file-digit__fx-next-1" d="M2 16h2v6M2 22h4" />
        <rect className="la-file-digit__fx-next-0" x="10" y="16" width="4" height="6" rx="2" />
      </g>
    </svg>
  )
}

export default FileDigitIcon
