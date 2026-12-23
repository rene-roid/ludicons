import { useId, type SVGProps } from 'react'

export interface LetterOIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ink floods the counter from below, sloshes near the top, and drains away.
const css = `
.la-letter-o .la-letter-o__fx-ink { opacity: 0; }
.la-letter-o:hover .la-letter-o__fx-ink, .la-letter-o.la-on .la-letter-o__fx-ink { animation: la-letter-o-ink 1.15s both; }
@keyframes la-letter-o-ink {
  0% { opacity: 1; transform: translate(0, 0); animation-timing-function: cubic-bezier(.4,0,.3,1); }
  44% { opacity: 1; transform: translate(-13px, -12.5px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translate(-17px, -12.5px); animation-timing-function: cubic-bezier(.6,0,.6,1); }
  94% { opacity: 1; transform: translate(-30px, 0); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-30px, 0); }
}
@media (prefers-reduced-motion: reduce) { .la-letter-o .la-letter-o__fx-ink { animation: none !important; } }
`

export function LetterOIcon({ size = 24, animate, className, ...props }: LetterOIconProps) {
  const id = `la-letter-o-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-letter-o${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <circle cx="12" cy="12" r="7.4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <path className="la-letter-o__fx-ink" d="M0 21q3-2.8 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0v16H0z" fill="currentColor" stroke="none" />
      </g>
      <circle cx="12" cy="12" r="8" />
    </svg>
  )
}

export default LetterOIcon
