import { useId, type SVGProps } from 'react'

export interface PcCaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the power button is pressed and power spreads from it until the whole case is lit solid; in it
// both drives start up, one line after the other, and then the light draws back into the button.
const css = `
.la-pc-case .la-pc-case__fx-power { opacity: 0; }
.la-pc-case .la-pc-case__glow { transform-box: view-box; transform-origin: 15px 14px; transform: scale(0); }
.la-pc-case:hover .la-pc-case__button, .la-pc-case.la-on .la-pc-case__button { animation: la-pc-case-button 1.15s both; }
.la-pc-case:hover .la-pc-case__glow, .la-pc-case.la-on .la-pc-case__glow { animation: la-pc-case-glow 1.15s both; }
.la-pc-case:hover .la-pc-case__fx-power, .la-pc-case.la-on .la-pc-case__fx-power { animation: la-pc-case-show 1.15s both; }
.la-pc-case:hover .la-pc-case__drive-a, .la-pc-case.la-on .la-pc-case__drive-a { animation: la-pc-case-drive-a 1.15s both; }
.la-pc-case:hover .la-pc-case__drive-b, .la-pc-case.la-on .la-pc-case__drive-b { animation: la-pc-case-drive-b 1.15s both; }
@keyframes la-pc-case-button {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 74% { stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { stroke-width: 2px; }
}
@keyframes la-pc-case-glow {
  0%, 10% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 72% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: scale(0); }
}
@keyframes la-pc-case-show {
  0%, 100% { opacity: 1; }
}
@keyframes la-pc-case-drive-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-pc-case-drive-b {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pc-case .la-pc-case__button, .la-pc-case .la-pc-case__glow, .la-pc-case .la-pc-case__fx-power, .la-pc-case .la-pc-case__drive-a, .la-pc-case .la-pc-case__drive-b { animation: none !important; } }
`

export function PcCaseIcon({ size = 24, animate, className, ...props }: PcCaseIconProps) {
  const id = `la-pc-case-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      <defs>
        <mask id={`${id}-unlit`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <path className="la-pc-case__drive-a" pathLength={1} d="M9 6h6" stroke="#000" />
        <path className="la-pc-case__drive-b" pathLength={1} d="M9 10h6" stroke="#000" />
        <path stroke="#000" strokeWidth={6.2} d="M15 14h.01" />
        </mask>
        <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <circle className="la-pc-case__glow" cx="15" cy="14" r="16" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-case`}><rect width="14" height="20" x="5" y="2" rx="2" /></clipPath>
      </defs>
      <rect width="14" height="20" x="5" y="2" rx="2" />
      <g mask={`url(#${id}-lit)`}>
        <path className="la-pc-case__drive-a" pathLength={1} d="M9 6h6" />
        <path className="la-pc-case__drive-b" pathLength={1} d="M9 10h6" />
      </g>
      <g clipPath={`url(#${id}-case)`}>
        <g mask={`url(#${id}-unlit)`}>
          <g className="la-pc-case__glow">
            <circle className="la-pc-case__fx-power" cx="15" cy="14" r="16" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path className="la-pc-case__button" d="M15 14h.01" />
    </svg>
  )
}

export default PcCaseIcon
