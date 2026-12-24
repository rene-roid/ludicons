import { type SVGProps, useId } from 'react'

export interface TubeLotionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Used up and full again: the lotion shows dark up to its line, is pressed out through the cap so the line sinks a
// long way down the tube, then the line rises back to its place and the lotion clears.
const css = `
.la-tube-lotion .la-tube-lotion__fx-lotion, .la-tube-lotion .la-tube-lotion__fx-cap { opacity: 0; }
.la-tube-lotion:hover .la-tube-lotion__wave, .la-tube-lotion.la-on .la-tube-lotion__wave { animation: la-tube-lotion-wave 1.05s both; }
.la-tube-lotion:hover .la-tube-lotion__fx-lotion, .la-tube-lotion.la-on .la-tube-lotion__fx-lotion { animation: la-tube-lotion-lotion 1.05s both; }
.la-tube-lotion:hover .la-tube-lotion__fx-cap, .la-tube-lotion.la-on .la-tube-lotion__fx-cap { animation: la-tube-lotion-cap 1.05s both; }
@keyframes la-tube-lotion-wave {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71%, 56.19% { transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.05%, 100% { transform: none; }
}
@keyframes la-tube-lotion-lotion {
  0% { opacity: 1; transform: translate(0px, 10.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71%, 56.19% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.1% { opacity: 1; transform: translate(0px, 10.5px); animation-timing-function: steps(1, end); }
  98.19%, 100% { opacity: 0; transform: none; }
}
@keyframes la-tube-lotion-cap {
  0%, 24.76% { opacity: 1; transform: translate(0px, -5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.95%, 49.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.57% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: steps(1, end); }
  68.67%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tube-lotion .la-tube-lotion__wave, .la-tube-lotion .la-tube-lotion__fx-lotion, .la-tube-lotion .la-tube-lotion__fx-cap { animation: none !important; } }
`

export function TubeLotionIcon({ size = 24, animate, className, ...props }: TubeLotionIconProps) {
  const id = `la-tube-lotion-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tube-lotion${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-tube`}>
          <path d="M17 2a2 2 0 0 1 1.6 3.2A8 8 0 0 0 17 10v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-6a8 8 0 0 0-1.6-4.8A2 2 0 0 1 7 2z" />
        </clipPath>
        <clipPath id={`${id}-cap`}>
          <path d="M10 18h4v4h-4z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-tube)`}>
        <path className="la-tube-lotion__fx-lotion" fill="currentColor" stroke="none" d="M7 10a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0v20H7z" />
      </g>
      <g clipPath={`url(#${id}-cap)`}>
        <path className="la-tube-lotion__fx-cap" fill="currentColor" stroke="none" d="M9 18h6v4H9z" />
      </g>
      <path d="M15 18v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3" />
      <path d="M17 2a2 2 0 0 1 1.6 3.2A8 8 0 0 0 17 10v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-6a8 8 0 0 0-1.6-4.8A2 2 0 0 1 7 2z" />
      <path className="la-tube-lotion__wave" d="M7 10a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
    </svg>
  )
}

export default TubeLotionIcon
