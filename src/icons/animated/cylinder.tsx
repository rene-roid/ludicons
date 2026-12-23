import type { SVGProps } from 'react'

export interface CylinderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An engine cylinder: the piston drops all the way down the bore and bottoms out with a thud, then is fired back up to
// the top in one stroke.
const css = `
.la-cylinder:hover .la-cylinder__bore, .la-cylinder.la-on .la-cylinder__bore { animation: la-cylinder-thud .95s both; }
.la-cylinder:hover .la-cylinder__piston, .la-cylinder.la-on .la-cylinder__piston { animation: la-cylinder-stroke .95s both; }
@keyframes la-cylinder-stroke {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .75, .65); }
  42%, 56% { transform: translateY(14px); animation-timing-function: cubic-bezier(.3, .5, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-cylinder-thud {
  0%, 41.9% { transform: none; animation-timing-function: steps(1, end); }
  42%, 52% { transform: translateY(1px); animation-timing-function: ease-out; }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cylinder .la-cylinder__bore, .la-cylinder .la-cylinder__piston { animation: none !important; } }
`

export function CylinderIcon({ size = 24, animate, className, ...props }: CylinderIconProps) {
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
      className={`la-cylinder${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cylinder__bore">
        <ellipse className="la-cylinder__piston" cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      </g>
    </svg>
  )
}

export default CylinderIcon
