import { type SVGProps, useId } from 'react'

export interface GemIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned in the light: a broad band of shine, ink with the edges of the facets white in it, passes slantwise across
// the stone once from left to right.
const css = `
.la-gem .la-gem__fx-shine, .la-gem .la-gem__fx-shade { opacity: 0; }
.la-gem:hover .la-gem__fx-shine, .la-gem.la-on .la-gem__fx-shine, .la-gem:hover .la-gem__fx-shade, .la-gem.la-on .la-gem__fx-shade { animation: la-gem-shine 0.9s both; }
@keyframes la-gem-shine {
  0% { opacity: 0; transform: translateX(-20px); animation-timing-function: steps(1, end); }
  1.11% { opacity: 1; transform: translateX(-16.8px); animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  93.33% { opacity: 1; transform: translateX(15px); animation-timing-function: steps(1, end); }
  93.56%, 100% { opacity: 0; transform: translateX(20px); }
}
@media (prefers-reduced-motion: reduce) { .la-gem .la-gem__fx-shine, .la-gem .la-gem__fx-shade { animation: none !important; } }
`

export function GemIcon({ size = 24, animate, className, ...props }: GemIconProps) {
  const id = `la-gem-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-gem${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-stone`}>
          <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
        </clipPath>
        <mask id={`${id}-edges`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.6} d="M10.5 3 8 9l4 13 4-13-2.5-6M2 9h20" />
        </mask>
        <mask id={`${id}-lines`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-stone)`}>
            <path className="la-gem__fx-shade" fill="#000" stroke="none" d="M10 0h11l-7 24H3z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-lines)`}>
        <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
        <path d="M2 9h20" />
      </g>
      <g clipPath={`url(#${id}-stone)`}>
        <g mask={`url(#${id}-edges)`}>
          <path className="la-gem__fx-shine" fill="currentColor" stroke="none" d="M10 0h11l-7 24H3z" />
        </g>
      </g>
      <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
    </svg>
  )
}

export default GemIcon
