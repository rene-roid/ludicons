import { type SVGProps, useId } from 'react'

export interface CaseSensitiveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Capital or not: the A rolls down to a lowercase a while the a beside it rolls up to a capital A, they stand there
// the other way round for a moment and roll back.
const css = `
.la-case-sensitive .la-case-sensitive__fx-one, .la-case-sensitive .la-case-sensitive__fx-two { opacity: 0; }
.la-case-sensitive:hover .la-case-sensitive__one, .la-case-sensitive.la-on .la-case-sensitive__one { animation: la-case-sensitive-one 1s both; }
.la-case-sensitive:hover .la-case-sensitive__two, .la-case-sensitive.la-on .la-case-sensitive__two { animation: la-case-sensitive-two 1s both; }
.la-case-sensitive:hover .la-case-sensitive__fx-one, .la-case-sensitive.la-on .la-case-sensitive__fx-one, .la-case-sensitive:hover .la-case-sensitive__fx-two, .la-case-sensitive.la-on .la-case-sensitive__fx-two { animation: la-case-sensitive-fx-one 1s both; }
@keyframes la-case-sensitive-one {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  39%, 55% { transform: translateY(15px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-case-sensitive-two {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  39%, 55% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-case-sensitive-fx-one {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-case-sensitive .la-case-sensitive__one, .la-case-sensitive .la-case-sensitive__two, .la-case-sensitive .la-case-sensitive__fx-one, .la-case-sensitive .la-case-sensitive__fx-two { animation: none !important; } }
`

export function CaseSensitiveIcon({ size = 24, animate, className, ...props }: CaseSensitiveIconProps) {
  const id = `la-case-sensitive-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-case-sensitive${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <g className="la-case-sensitive__one">
          <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
          <path d="M3.304 13h6.392" />
          <g className="la-case-sensitive__fx-one" transform="translate(0 -15)">
            <circle className="la-case-sensitive__fx-one-1" cx="6.5" cy="12.5" r="3.5" />
            <path className="la-case-sensitive__fx-one-2" d="M10 9v7" />
          </g>
        </g>
        <g className="la-case-sensitive__two">
          <circle cx="18.5" cy="12.5" r="3.5" />
          <path d="M22 9v7" />
          <g className="la-case-sensitive__fx-two" transform="translate(11 15)">
            <path className="la-case-sensitive__fx-two-1" d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
            <path className="la-case-sensitive__fx-two-2" d="M3.304 13h6.392" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CaseSensitiveIcon
