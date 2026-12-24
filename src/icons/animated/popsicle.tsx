import { type SVGProps, useId } from 'react'

export interface PopsicleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dipped: chocolate runs down over the ice from the tip, with a dripping edge, sets for a beat and draws back off (same as
// ice-cream-cone).
const css = `
.la-popsicle .la-popsicle__fx-sauce { opacity: 0; }
.la-popsicle:hover .la-popsicle__fx-sauce, .la-popsicle.la-on .la-popsicle__fx-sauce { animation: la-popsicle-sauce 1s both; }
@keyframes la-popsicle-sauce {
  0%, 4% { opacity: 1; transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; transform: translateY(-15px); }
}
@media (prefers-reduced-motion: reduce) { .la-popsicle .la-popsicle__fx-sauce { animation: none !important; } }
`

export function PopsicleIcon({ size = 24, animate, className, ...props }: PopsicleIconProps) {
  const id = `la-popsicle-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-popsicle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-ice`}>
          <path d="M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-ice)`}>
        <g transform="rotate(-45 12 12)">
          <path className="la-popsicle__fx-sauce" fill="currentColor" stroke="none" d="M5-16h14V9.6c-1.7 0-1.6 2.9-3.2 2.9-1.6 0-1.3-2.6-2.7-2.6-1.5 0-1 4.6-2.8 4.6-1.7 0-1.4-3.6-2.7-3.6C6.4 10.9 6.2 12 5 12z" />
        </g>
      </g>
      <path d="M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1Z" />
      <path d="m22 22-5.5-5.5" />
    </svg>
  )
}

export default PopsicleIcon
