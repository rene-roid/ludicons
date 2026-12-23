import { useId, type SVGProps } from 'react'

export interface DomeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The observatory at night: the dome slides open and the telescope runs out through the gap, a star lights up right
// in front of it and twinkles; then it draws back in and the dome shuts.
const css = `
.la-dome .la-dome__fx-scope, .la-dome .la-dome__fx-star { opacity: 0; }
.la-dome .la-dome__fx-scope { transform-box: view-box; transform-origin: 12px 12px; }
.la-dome .la-dome__fx-star { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-dome:hover .la-dome__shell, .la-dome.la-on .la-dome__shell { animation: la-dome-shell 1.2s both; }
.la-dome:hover .la-dome__fx-scope, .la-dome.la-on .la-dome__fx-scope { animation: la-dome-fx-scope 1.2s both; }
.la-dome:hover .la-dome__fx-star, .la-dome.la-on .la-dome__fx-star { animation: la-dome-fx-star 1.2s both; }
@keyframes la-dome-shell {
  0% { stroke-dasharray: 1.05 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { stroke-dasharray: .49 1.6; animation-timing-function: linear; }
  78.33% { stroke-dasharray: .49 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { stroke-dasharray: 1.05 1.6; }
  100% { stroke-dasharray: 1.05 1.6; }
}
@keyframes la-dome-fx-scope {
  0% { opacity: 0; transform: rotate(45deg) translateY(13px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: rotate(45deg) translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { opacity: 1; transform: rotate(45deg); animation-timing-function: linear; }
  70% { opacity: 1; transform: rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.83% { opacity: 1; transform: rotate(45deg) translateY(13px); animation-timing-function: steps(1, end); }
  85.92% { opacity: 0; transform: rotate(45deg) translateY(13px); }
  100% { opacity: 0; transform: rotate(45deg) translateY(13px); }
}
@keyframes la-dome-fx-star {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  30.83% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.5% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.33% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  73.42% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-dome .la-dome__shell, .la-dome .la-dome__fx-scope, .la-dome .la-dome__fx-star { animation: none !important; } }
`

export function DomeIcon({ size = 24, animate, className, ...props }: DomeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-dome${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-dome-roof-${uid}`}><path d="M0 0h24v11.5H0z" /></clipPath>
      </defs>
      <path d="M10 21v-3a2 2 0 0 1 4 0v3" />
      <path d="M12 2v2" />
      <path d="M18 12v9" />
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1z" />
      <path className="la-dome__shell" pathLength={1} d="M4 12a8 8 0 0 1 16 0" />
      <path d="M6 12v9" />
      <g clipPath={`url(#la-dome-roof-${uid})`}>
        <path className="la-dome__fx-scope" fill="currentColor" stroke="none" d="M9.4 4a.7.7 0 0 1 .7-.7h3.8a.7.7 0 0 1 .7.7v3.6h-1V14h-3.2V7.6h-1z" />
      </g>
      <path className="la-dome__fx-star" d="M20.9 0.1Q21.5 2.5 23.9 3.1Q21.5 3.7 20.9 6.1Q20.3 3.7 17.9 3.1Q20.3 2.5 20.9 0.1z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default DomeIcon
