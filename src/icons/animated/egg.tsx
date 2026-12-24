import { type SVGProps, useId } from 'react'

export interface EggIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cracked open: a crack runs across the shell, the top is lifted off and the yolk shows in the shell; then the top is
// put back on and the crack closes up behind it.
const css = `
.la-egg { overflow: visible; }
.la-egg .la-egg__fx-open-yolk { transform-box: view-box; transform-origin: 12px 17.2px; }
.la-egg .la-egg__fx-crack, .la-egg .la-egg__fx-open { opacity: 0; }
.la-egg:hover .la-egg__whole, .la-egg.la-on .la-egg__whole { animation: la-egg-whole 1.05s both; }
.la-egg:hover .la-egg__fx-open, .la-egg.la-on .la-egg__fx-open { animation: la-egg-fx-open 1.05s both; }
.la-egg:hover .la-egg__fx-crack, .la-egg.la-on .la-egg__fx-crack { animation: la-egg-fx-crack 1.05s both; }
.la-egg:hover .la-egg__fx-open-cap, .la-egg.la-on .la-egg__fx-open-cap { animation: la-egg-fx-open-cap 1.05s both; }
.la-egg:hover .la-egg__fx-open-yolk, .la-egg.la-on .la-egg__fx-open-yolk { animation: la-egg-fx-open-yolk 1.05s both; }
@keyframes la-egg-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  26.67% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-egg-fx-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.67% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-egg-fx-crack {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.94; opacity: 0; animation-timing-function: steps(1, end); }
  1.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.94; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71%, 80% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; opacity: 1; animation-timing-function: steps(1, end); }
  98.19%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; opacity: 0; }
}
@keyframes la-egg-fx-open-cap {
  0%, 27.62% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.62%, 59.05% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.05%, 100% { transform: none; }
}
@keyframes la-egg-fx-open-yolk {
  0%, 28.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.52%, 59.05% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.19%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-egg .la-egg__whole, .la-egg .la-egg__fx-open, .la-egg .la-egg__fx-crack, .la-egg .la-egg__fx-open-cap, .la-egg .la-egg__fx-open-yolk { animation: none !important; } }
`

export function EggIcon({ size = 24, animate, className, ...props }: EggIconProps) {
  const id = `la-egg-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-egg${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cap`}>
          <path d="M0-9V13.2H4.02L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2H24V-9z" />
        </clipPath>
        <clipPath id={`${id}-shell`}>
          <path d="M0 24V13.2H4.02L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2H24V24z" />
        </clipPath>
      </defs>
      <path className="la-egg__whole" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
      <path className="la-egg__fx-crack" pathLength={1} d="M4.02 13.2L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2" />
      <g className="la-egg__fx-open">
        <circle className="la-egg__fx-open-yolk" cx="12" cy="17.2" r="2.9" fill="currentColor" stroke="none" />
        <g clipPath={`url(#${id}-shell)`}>
          <path className="la-egg__fx-open-shell" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
        </g>
        <path className="la-egg__fx-open-edge" d="M4.02 13.2L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2" />
        <g className="la-egg__fx-open-cap">
          <g clipPath={`url(#${id}-cap)`}>
            <path className="la-egg__fx-open-cap-line" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
          </g>
          <path className="la-egg__fx-open-cap-edge" d="M4.02 13.2L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2" />
        </g>
      </g>
    </svg>
  )
}

export default EggIcon
