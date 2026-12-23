import type { SVGProps } from 'react'

export interface BinaryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Decoded: the bits flip between 0 and 1 one after another, and all at once they make sense: Hi. Then they scatter
// back into zeros and ones.
const css = `
.la-binary .la-binary__fx-a, .la-binary .la-binary__fx-b, .la-binary .la-binary__fx-c, .la-binary .la-binary__fx-d, .la-binary .la-binary__fx-hi { opacity: 0; }
.la-binary .la-binary__fx-hi { transform-box: view-box; transform-origin: 12px 12px; }
.la-binary:hover .la-binary__a, .la-binary.la-on .la-binary__a { animation: la-binary-a 1.2s both; }
.la-binary:hover .la-binary__fx-a, .la-binary.la-on .la-binary__fx-a { animation: la-binary-fx-a 1.2s both; }
.la-binary:hover .la-binary__b, .la-binary.la-on .la-binary__b { animation: la-binary-b 1.2s both; }
.la-binary:hover .la-binary__fx-b, .la-binary.la-on .la-binary__fx-b { animation: la-binary-fx-b 1.2s both; }
.la-binary:hover .la-binary__c, .la-binary.la-on .la-binary__c { animation: la-binary-c 1.2s both; }
.la-binary:hover .la-binary__fx-c, .la-binary.la-on .la-binary__fx-c { animation: la-binary-fx-c 1.2s both; }
.la-binary:hover .la-binary__d, .la-binary.la-on .la-binary__d { animation: la-binary-d 1.2s both; }
.la-binary:hover .la-binary__fx-d, .la-binary.la-on .la-binary__fx-d { animation: la-binary-fx-d 1.2s both; }
.la-binary:hover .la-binary__fx-hi, .la-binary.la-on .la-binary__fx-hi { animation: la-binary-hi 1.2s both; }
@keyframes la-binary-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  25.83% { opacity: 0; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 1; }
}
@keyframes la-binary-fx-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  16.67% { opacity: 0; animation-timing-function: steps(1, end); }
  25.83% { opacity: 1; animation-timing-function: steps(1, end); }
  32.5% { opacity: 0; animation-timing-function: steps(1, end); }
  70.83% { opacity: 1; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 0; }
}
@keyframes la-binary-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.92% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  27.5% { opacity: 0; animation-timing-function: steps(1, end); }
  76.67%, 100% { opacity: 1; }
}
@keyframes la-binary-fx-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.92% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; animation-timing-function: steps(1, end); }
  32.5% { opacity: 0; animation-timing-function: steps(1, end); }
  70.83% { opacity: 1; animation-timing-function: steps(1, end); }
  76.67%, 100% { opacity: 0; }
}
@keyframes la-binary-c {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.83% { opacity: 0; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; animation-timing-function: steps(1, end); }
  29.17% { opacity: 0; animation-timing-function: steps(1, end); }
  80.83%, 100% { opacity: 1; }
}
@keyframes la-binary-fx-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; animation-timing-function: steps(1, end); }
  22.5% { opacity: 0; animation-timing-function: steps(1, end); }
  29.17% { opacity: 1; animation-timing-function: steps(1, end); }
  32.5% { opacity: 0; animation-timing-function: steps(1, end); }
  70.83% { opacity: 1; animation-timing-function: steps(1, end); }
  80.83%, 100% { opacity: 0; }
}
@keyframes la-binary-d {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.75% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  30.83% { opacity: 0; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 1; }
}
@keyframes la-binary-fx-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.75% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  30.83% { opacity: 1; animation-timing-function: steps(1, end); }
  32.5% { opacity: 0; animation-timing-function: steps(1, end); }
  70.83% { opacity: 1; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; }
}
@keyframes la-binary-hi {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70.83%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-binary .la-binary__a, .la-binary .la-binary__fx-a, .la-binary .la-binary__b, .la-binary .la-binary__fx-b, .la-binary .la-binary__c, .la-binary .la-binary__fx-c, .la-binary .la-binary__d, .la-binary .la-binary__fx-d, .la-binary .la-binary__fx-hi { animation: none !important; } }
`

export function BinaryIcon({ size = 24, animate, className, ...props }: BinaryIconProps) {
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
      <rect className="la-binary__d" x="14" y="14" width="4" height="6" rx="2" />
      <rect className="la-binary__a" x="6" y="4" width="4" height="6" rx="2" />
      <g className="la-binary__c">
        <path d="M6 20h4" />
        <path d="M6 14h2v6" />
      </g>
      <g className="la-binary__b">
        <path d="M14 10h4" />
        <path d="M14 4h2v6" />
      </g>
      <path className="la-binary__fx-a" d="M6 10h4M6 4h2v6" />
      <rect className="la-binary__fx-b" x="14" y="4" width="4" height="6" rx="2" />
      <rect className="la-binary__fx-c" x="6" y="14" width="4" height="6" rx="2" />
      <path className="la-binary__fx-d" d="M14 20h4M14 14h2v6" />
      <path className="la-binary__fx-hi" strokeWidth="3" d="M5 5v14M12.5 5v14M5 12h7.5M18.5 11v8M18.5 5.5v.01" />
    </svg>
  )
}

export default BinaryIcon
