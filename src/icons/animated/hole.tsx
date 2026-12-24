import { type SVGProps, useId } from 'react'

export interface HoleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// How deep is it: the floor comes up level with the rim, then drops away, and the dark wells up out of the depth
// below it; the dark sinks out of sight and the hole is as deep as before.
const css = `
.la-hole .la-hole__fx-dark { opacity: 0; }
.la-hole:hover .la-hole__floor, .la-hole.la-on .la-hole__floor { animation: la-hole-floor 1.05s both; }
.la-hole:hover .la-hole__fx-dark, .la-hole.la-on .la-hole__fx-dark { animation: la-hole-dark 1.05s both; }
@keyframes la-hole-floor {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.9%, 25.71% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.52%, 64.76% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-hole-dark {
  0%, 25.71% { transform: translateY(12px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.43%, 64.76% { transform: translateY(2px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: translateY(12px); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hole .la-hole__floor, .la-hole .la-hole__fx-dark { animation: none !important; } }
`

export function HoleIcon({ size = 24, animate, className, ...props }: HoleIconProps) {
  const id = `la-hole-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-hole${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-hole`}><ellipse cx="12" cy="12" rx="10" ry="6" /></clipPath>
        <clipPath id={`${id}-rim`}><ellipse cx="12" cy="12" rx="11.1" ry="7.1" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-hole)`}>
        <path className="la-hole__fx-dark" fill="currentColor" stroke="none" d="M2 16a10 6 0 0 1 20 0v8H2z" />
      </g>
      <g clipPath={`url(#${id}-rim)`}>
        <path className="la-hole__floor" d="M2.57 14a10 6 0 0 1 18.86 0" />
      </g>
      <ellipse cx="12" cy="12" rx="10" ry="6" />
    </svg>
  )
}

export default HoleIcon
