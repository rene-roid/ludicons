import type { SVGProps } from 'react'

export interface PcCaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It boots: the power button is pressed, the two drives spin up one after the other, and the PC wakes with a beep, a
// smile and a blink, its power light being one of its eyes.
const css = `
.la-pc-case__led { transform-box: view-box; transform-origin: 15px 14px; }
.la-pc-case .la-pc-case__fx-eye { opacity: 0; transform-box: view-box; transform-origin: 9px 14px; }
.la-pc-case .la-pc-case__fx-smile, .la-pc-case .la-pc-case__fx-beep { opacity: 0; }
.la-pc-case:hover .la-pc-case__case, .la-pc-case.la-on .la-pc-case__case { animation: la-pc-case-case 1.25s both; }
.la-pc-case:hover .la-pc-case__led, .la-pc-case.la-on .la-pc-case__led { animation: la-pc-case-led 1.25s both; }
.la-pc-case:hover .la-pc-case__bay-a, .la-pc-case.la-on .la-pc-case__bay-a { animation: la-pc-case-bay-a 1.25s both; }
.la-pc-case:hover .la-pc-case__bay-b, .la-pc-case.la-on .la-pc-case__bay-b { animation: la-pc-case-bay-b 1.25s both; }
.la-pc-case:hover .la-pc-case__fx-eye, .la-pc-case.la-on .la-pc-case__fx-eye { animation: la-pc-case-eye 1.25s both; }
.la-pc-case:hover .la-pc-case__fx-smile, .la-pc-case.la-on .la-pc-case__fx-smile { animation: la-pc-case-smile 1.25s both; }
.la-pc-case:hover .la-pc-case__fx-beep, .la-pc-case.la-on .la-pc-case__fx-beep { animation: la-pc-case-beep 1.25s both; }
@keyframes la-pc-case-case {
  0%, 4% { transform: none; animation-timing-function: steps(1, end); }
  5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 100% { transform: none; }
}
@keyframes la-pc-case-led {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5% { transform: scale(2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 60% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63% { transform: scale(1.3, .5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67%, 82% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-pc-case-bay-a {
  0%, 7% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  8% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-pc-case-bay-b {
  0%, 7% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  8% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-pc-case-eye {
  0% { opacity: 0; transform: scale(1.3); animation-timing-function: steps(1, end); }
  42%, 60% { opacity: 1; transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63% { opacity: 1; transform: scale(1.3, .5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67% { opacity: 1; transform: scale(1.3); animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; transform: scale(1.3); }
}
@keyframes la-pc-case-smile {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  42% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 78% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  87%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@keyframes la-pc-case-beep {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  42% { opacity: 1; animation-timing-function: steps(1, end); }
  52% { opacity: 0; animation-timing-function: steps(1, end); }
  58% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pc-case .la-pc-case__case, .la-pc-case .la-pc-case__led, .la-pc-case .la-pc-case__bay-a, .la-pc-case .la-pc-case__bay-b, .la-pc-case .la-pc-case__fx-eye, .la-pc-case .la-pc-case__fx-smile, .la-pc-case .la-pc-case__fx-beep { animation: none !important; } }
`

export function PcCaseIcon({ size = 24, animate, className, ...props }: PcCaseIconProps) {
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
      className={`la-pc-case${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pc-case__case">
        <rect width="14" height="20" x="5" y="2" rx="2" />
        <path className="la-pc-case__led" d="M15 14h.01" />
        <path className="la-pc-case__bay-a" pathLength={1} d="M9 6h6" />
        <path className="la-pc-case__bay-b" pathLength={1} d="M9 10h6" />
        <path className="la-pc-case__fx-eye" d="M9 14h.01" />
        <path className="la-pc-case__fx-smile" pathLength={1} d="M9 17.2a3.9 3.9 0 0 0 6 0" />
      </g>
      <path className="la-pc-case__fx-beep" d="M1.6 9.4a5.4 5.4 0 0 0 0 5.2" />
      <path className="la-pc-case__fx-beep" d="M22.4 9.4a5.4 5.4 0 0 1 0 5.2" />
    </svg>
  )
}

export default PcCaseIcon
