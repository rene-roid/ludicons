import { type SVGProps } from 'react'

export interface CarFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked: the two headlights light up wide, dim and light up again, like a car answering its key, and go down to
// their size.
const css = `
.la-car-front:hover .la-car-front__lamp-l, .la-car-front.la-on .la-car-front__lamp-l, .la-car-front:hover .la-car-front__lamp-r, .la-car-front.la-on .la-car-front__lamp-r { animation: la-car-front-lamp-l 0.9s both; }
@keyframes la-car-front-lamp-l {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { stroke-width: 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.56% { stroke-width: 2.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.11%, 66.67% { stroke-width: 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-car-front .la-car-front__lamp-l, .la-car-front .la-car-front__lamp-r { animation: none !important; } }
`

export function CarFrontIcon({ size = 24, animate, className, ...props }: CarFrontIconProps) {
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
      className={`la-car-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
      <path className="la-car-front__lamp-l" d="M7 14h.01" />
      <path className="la-car-front__lamp-r" d="M17 14h.01" />
      <rect width="18" height="8" x="3" y="10" rx="2" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  )
}

export default CarFrontIcon
