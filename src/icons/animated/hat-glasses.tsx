import { type SVGProps, useId } from 'react'

export interface HatGlassesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going incognito: the hat is lifted a touch and pulled down low, and the glasses tint dark under it; after a beat
// the hat goes back up and the tint slides off the lenses.
const css = `
.la-hat-glasses .la-hat-glasses__fx-tint { opacity: 0; }
.la-hat-glasses:hover .la-hat-glasses__hat, .la-hat-glasses.la-on .la-hat-glasses__hat { animation: la-hat-glasses-hat 1.05s both; }
.la-hat-glasses:hover .la-hat-glasses__fx-tint, .la-hat-glasses.la-on .la-hat-glasses__fx-tint { animation: la-hat-glasses-tint 1.05s both; }
@keyframes la-hat-glasses-hat {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.33% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.29%, 60.95% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-hat-glasses-tint {
  0%, 22.86% { transform: translateY(-8px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.81%, 61.9% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: translateY(8px); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hat-glasses .la-hat-glasses__hat, .la-hat-glasses .la-hat-glasses__fx-tint { animation: none !important; } }
`

export function HatGlassesIcon({ size = 24, animate, className, ...props }: HatGlassesIconProps) {
  const id = `la-hat-glasses-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-hat-glasses${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lenses`}><circle cx="17" cy="18" r="3" /><circle cx="7" cy="18" r="3" /></clipPath>
      </defs>
      <path d="M14 18a2 2 0 0 0-4 0" />
      <g className="la-hat-glasses__hat">
        <path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11" />
        <path d="M2 11h20" />
      </g>
      <circle cx="17" cy="18" r="3" />
      <circle cx="7" cy="18" r="3" />
      <g clipPath={`url(#${id}-lenses)`}>
        <rect className="la-hat-glasses__fx-tint" x="3" y="14" width="18" height="8" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default HatGlassesIcon
