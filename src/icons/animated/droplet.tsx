import type { SVGProps } from 'react'

export interface DropletIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drip: the drop is drawn up to a bead under the tap, swells there, hangs a moment, lets go and falls the height of the icon,
// splats on the ground and fills out into the full drop. Its line keeps its thickness while it is small.
const css = `
.la-droplet .la-droplet__drop { transform-box: view-box; transform-origin: 12px 22px; }
.la-droplet:hover .la-droplet__drop, .la-droplet.la-on .la-droplet__drop { animation: la-droplet-drip 1.15s both; }
@keyframes la-droplet-drip {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  10% { transform: translateY(-6.08px) scale(0.68); stroke-width: 2.94; animation-timing-function: cubic-bezier(.2, .3, .55, 1); }
  20% { transform: translateY(-12.16px) scale(0.36); stroke-width: 5.56; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 42% { transform: translateY(-9.50px) scale(0.5); stroke-width: 4.00; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  55% { transform: scale(0.460, 0.550); stroke-width: 4.00; animation-timing-function: ease-out; }
  61% { transform: scale(0.700, 0.400); stroke-width: 4.00; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  72.6% { transform: scale(.88, .74); stroke-width: 2.50; animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  90%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-droplet .la-droplet__drop { animation: none !important; } }
`

export function DropletIcon({ size = 24, animate, className, ...props }: DropletIconProps) {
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
      className={`la-droplet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-droplet__drop" d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7" />
    </svg>
  )
}

export default DropletIcon
