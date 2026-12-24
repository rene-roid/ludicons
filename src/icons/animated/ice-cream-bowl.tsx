import { type SVGProps, useId } from 'react'

export interface IceCreamBowlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Chocolate runs down over the three scoops, dripping, until they are coated solid; it sets for a beat and is
// licked off again.
const css = `
.la-ice-cream-bowl .la-ice-cream-bowl__fx-sauce { opacity: 0; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__fx-sauce, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__fx-sauce { animation: la-ice-cream-bowl-sauce 1s both; }
@keyframes la-ice-cream-bowl-sauce {
  0% { opacity: 1; transform: translateY(-11px); animation-timing-function: linear; }
  4% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translateY(-11px); }
}
@media (prefers-reduced-motion: reduce) { .la-ice-cream-bowl .la-ice-cream-bowl__fx-sauce { animation: none !important; } }
`

export function IceCreamBowlIcon({ size = 24, animate, className, ...props }: IceCreamBowlIconProps) {
  const id = `la-ice-cream-bowl-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-ice-cream-bowl${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-scoops`}>
          <path d="M5.14 11a3.5 3.5 0 1 1 6.71 0zM12.14 11a3.5 3.5 0 1 1 6.71 0zM15.5 6.5a3.5 3.5 0 1 0-7 0L12 11z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-scoops)`}>
        <path className="la-ice-cream-bowl__fx-sauce" fill="currentColor" stroke="none" d="M3-8h18V12.2c-.7 1.3-2 1.3-2.5.1-.4-.9-1.6-.9-1.9 0-.4 1.3-2.1 1.3-2.4 0-.3-1-1.5-1-1.8-.1-.4 1.5-2.5 1.5-2.8 0-.3-.9-1.5-.9-1.8 0-.4 1.2-1.9 1.2-2.3 0C5 11.3 3.6 11.3 3 12.2z" />
      </g>
      <path d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0" />
      <path d="M12.14 11a3.5 3.5 0 1 1 6.71 0" />
      <path d="M15.5 6.5a3.5 3.5 0 1 0-7 0" />
    </svg>
  )
}

export default IceCreamBowlIcon
