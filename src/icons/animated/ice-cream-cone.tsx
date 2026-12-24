import { type SVGProps, useId } from 'react'

export interface IceCreamConeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dipped: chocolate runs down over the scoop, dripping, until it is coated solid; it sets for a beat and is licked
// off again.
const css = `
.la-ice-cream-cone .la-ice-cream-cone__fx-sauce { opacity: 0; }
.la-ice-cream-cone:hover .la-ice-cream-cone__fx-sauce, .la-ice-cream-cone.la-on .la-ice-cream-cone__fx-sauce { animation: la-ice-cream-cone-sauce 1s both; }
@keyframes la-ice-cream-cone-sauce {
  0% { opacity: 1; transform: translateY(-11.5px); animation-timing-function: linear; }
  4% { opacity: 1; transform: translateY(-11.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translateY(-11.5px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translateY(-11.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-ice-cream-cone .la-ice-cream-cone__fx-sauce { animation: none !important; } }
`

export function IceCreamConeIcon({ size = 24, animate, className, ...props }: IceCreamConeIconProps) {
  const id = `la-ice-cream-cone-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-ice-cream-cone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-scoop`}>
          <path d="M7 7A5 5 0 0 1 17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-scoop)`}>
        <path className="la-ice-cream-cone__fx-sauce" fill="currentColor" stroke="none" d="M4-9h16V11.8c-.6 0-.9.5-1.2 1-.7 1.2-1.9 1.2-2.4 0-.4-.9-1.6-.9-1.9 0-.4 1-1.7 1-2 0-.3-.8-1.5-.8-1.8 0-.4 1.6-2.4 1.6-2.7 0-.2-.9-1.2-.9-1.6-.2-.5.8-1.6.6-1.9-.2C4.7 12 4.3 11.8 4 11.8z" />
      </g>
      <path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" />
      <path d="M17 7A5 5 0 0 0 7 7" />
      <path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" />
    </svg>
  )
}

export default IceCreamConeIcon
