import { useId, type SVGProps } from 'react'

export interface BinaryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counting: one after another the four bits roll over to their other value, 0 to 1 and 1 to 0, and roll on again to the
// one they had.
const css = `
.la-binary .la-binary__fx-next { opacity: 0; }
.la-binary:hover .la-binary__bit-a, .la-binary.la-on .la-binary__bit-a { animation: la-binary-roll-a 1.1s both; }
.la-binary:hover .la-binary__bit-b, .la-binary.la-on .la-binary__bit-b { animation: la-binary-roll-b 1.1s both; }
.la-binary:hover .la-binary__bit-c, .la-binary.la-on .la-binary__bit-c { animation: la-binary-roll-c 1.1s both; }
.la-binary:hover .la-binary__bit-d, .la-binary.la-on .la-binary__bit-d { animation: la-binary-roll-d 1.1s both; }
.la-binary:hover .la-binary__fx-next, .la-binary.la-on .la-binary__fx-next { animation: la-binary-show 1.1s both; }
@keyframes la-binary-roll-a {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 45% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66%, 99% { transform: translateY(-20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-binary-roll-b {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 52% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73%, 99% { transform: translateY(-20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-binary-roll-c {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37%, 59% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 99% { transform: translateY(-20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-binary-roll-d {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44%, 66% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87%, 99% { transform: translateY(-20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-binary-show {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-binary .la-binary__bit-a, .la-binary .la-binary__bit-b, .la-binary .la-binary__bit-c, .la-binary .la-binary__bit-d, .la-binary .la-binary__fx-next { animation: none !important; } }
`

export function BinaryIcon({ size = 24, animate, className, ...props }: BinaryIconProps) {
  const id = `la-binary-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-binary${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}>
          <path d="M4 2h16v10H4z" />
        </clipPath>
        <clipPath id={`${id}-low`}>
          <path d="M4 12h16v10H4z" />
        </clipPath>
      </defs>
      {/* every bit is a reel with its other value and itself again below it, seen through the window of its row */}
      <g clipPath={`url(#${id}-top)`}>
        <g className="la-binary__bit-a">
          <rect x="6" y="4" width="4" height="6" rx="2" />
          <path className="la-binary__fx-next" d="M6 20h4" />
          <path className="la-binary__fx-next" d="M6 14h2v6" />
          <rect className="la-binary__fx-next" x="6" y="24" width="4" height="6" rx="2" />
        </g>
        <g className="la-binary__bit-b">
          <path d="M14 10h4" />
          <path d="M14 4h2v6" />
          <rect className="la-binary__fx-next" x="14" y="14" width="4" height="6" rx="2" />
          <path className="la-binary__fx-next" d="M14 30h4" />
          <path className="la-binary__fx-next" d="M14 24h2v6" />
        </g>
      </g>
      <g clipPath={`url(#${id}-low)`}>
        <g className="la-binary__bit-c">
          <path d="M6 20h4" />
          <path d="M6 14h2v6" />
          <rect className="la-binary__fx-next" x="6" y="24" width="4" height="6" rx="2" />
          <path className="la-binary__fx-next" d="M6 40h4" />
          <path className="la-binary__fx-next" d="M6 34h2v6" />
        </g>
        <g className="la-binary__bit-d">
          <rect x="14" y="14" width="4" height="6" rx="2" />
          <path className="la-binary__fx-next" d="M14 30h4" />
          <path className="la-binary__fx-next" d="M14 24h2v6" />
          <rect className="la-binary__fx-next" x="14" y="34" width="4" height="6" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default BinaryIcon
