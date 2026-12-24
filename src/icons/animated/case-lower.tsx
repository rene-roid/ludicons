import { type SVGProps, useId } from 'react'

export interface CaseLowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changing case: the letters roll up and away and their capitals roll in from below, stand there as AB for a moment,
// and the lowercase letters roll back down.
const css = `
.la-case-lower .la-case-lower__fx-one, .la-case-lower .la-case-lower__fx-two { opacity: 0; }
.la-case-lower:hover .la-case-lower__one, .la-case-lower.la-on .la-case-lower__one { animation: la-case-lower-one 1s both; }
.la-case-lower:hover .la-case-lower__two, .la-case-lower.la-on .la-case-lower__two { animation: la-case-lower-two 1s both; }
.la-case-lower:hover .la-case-lower__fx-one, .la-case-lower.la-on .la-case-lower__fx-one, .la-case-lower:hover .la-case-lower__fx-two, .la-case-lower.la-on .la-case-lower__fx-two { animation: la-case-lower-fx-one 1s both; }
@keyframes la-case-lower-one {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  39%, 55% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-case-lower-two {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  39%, 55% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-case-lower-fx-one {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-case-lower .la-case-lower__one, .la-case-lower .la-case-lower__two, .la-case-lower .la-case-lower__fx-one, .la-case-lower .la-case-lower__fx-two { animation: none !important; } }
`

export function CaseLowerIcon({ size = 24, animate, className, ...props }: CaseLowerIconProps) {
  const id = `la-case-lower-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-case-lower${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" y1="2" x2="0" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".17" stopColor="#fff" />
          <stop offset=".83" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-row`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill={`url(#${id}-fade)`} stroke="none" d="M0 2h24v18H0z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-row)`}>
        <g className="la-case-lower__one">
          <circle cx="6.5" cy="12.5" r="3.5" />
          <path d="M10 9v7" />
          <g className="la-case-lower__fx-one" transform="translate(0 15)">
            <path className="la-case-lower__fx-one-1" d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
            <path className="la-case-lower__fx-one-2" d="M3.304 13h6.392" />
          </g>
        </g>
        <g className="la-case-lower__two">
          <path d="M14 6v10" />
          <circle cx="17.5" cy="12.5" r="3.5" />
          <g className="la-case-lower__fx-two" transform="translate(0 15)">
            <path className="la-case-lower__fx-two-1" d="M15 11h4.5a1 1 0 0 1 0 5h-4a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h3a1 1 0 0 1 0 5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CaseLowerIcon
