import { type SVGProps, useId } from 'react'

export interface HardHatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Safety on: the shell lifts off its brim, comes down again and clicks into place, and the hat fills up solid from
// the brim to the crown; it is held for a beat and clears the way it came.
const css = `
.la-hard-hat .la-hard-hat__fx-ink { opacity: 0; }
.la-hard-hat:hover .la-hard-hat__shell, .la-hard-hat.la-on .la-hard-hat__shell { animation: la-hard-hat-shell 1.05s both; }
.la-hard-hat:hover .la-hard-hat__brim, .la-hard-hat.la-on .la-hard-hat__brim { animation: la-hard-hat-brim 1.05s both; }
.la-hard-hat:hover .la-hard-hat__fx-ink, .la-hard-hat.la-on .la-hard-hat__fx-ink { animation: la-hard-hat-ink 1.05s both; }
@keyframes la-hard-hat-shell {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.95%, 23.81% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  36.19%, 100% { transform: none; }
}
@keyframes la-hard-hat-brim {
  0%, 34.29% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  40.95% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.95%, 100% { transform: none; }
}
@keyframes la-hard-hat-ink {
  0%, 35.24% { transform: translateY(12px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.14%, 70.48% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: translateY(12px); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hard-hat .la-hard-hat__shell, .la-hard-hat .la-hard-hat__brim, .la-hard-hat .la-hard-hat__fx-ink { animation: none !important; } }
`

export function HardHatIcon({ size = 24, animate, className, ...props }: HardHatIconProps) {
  const id = `la-hard-hat-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-hard-hat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shell`}><path d="M4 15v-3a6 6 0 0 1 6-6h1v9zM20 15v-3a6 6 0 0 0-6-6h-1v9z" /></clipPath>
      </defs>
      <g className="la-hard-hat__shell">
        <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
        <path d="M14 6a6 6 0 0 1 6 6v3" />
        <path d="M4 15v-3a6 6 0 0 1 6-6" />
      </g>
      <rect className="la-hard-hat__brim" x="2" y="15" width="20" height="4" rx="1" />
      <g clipPath={`url(#${id}-shell)`}>
        <rect className="la-hard-hat__fx-ink" x="3" y="4" width="18" height="12" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default HardHatIcon
