import { type SVGProps, useId } from 'react'

export interface GlassesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tinted: a shade slides down over both lenses until they are dark glass, a glint runs across the pair, and the tint
// slides on out at the bottom and leaves them clear.
const css = `
.la-glasses .la-glasses__fx-tint { opacity: 0; }
.la-glasses .la-glasses__fx-glint { opacity: 0; }
.la-glasses:hover .la-glasses__fx-tint, .la-glasses.la-on .la-glasses__fx-tint { animation: la-glasses-tint 1s both; }
.la-glasses:hover .la-glasses__fx-glint, .la-glasses.la-on .la-glasses__fx-glint { animation: la-glasses-glint 1s both; }
@keyframes la-glasses-tint {
  0% { transform: translateY(-10px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 66% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: translateY(10px); opacity: 1; }
}
@keyframes la-glasses-glint {
  0%, 25% { transform: translateX(-8px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69%, 100% { transform: translateX(24px); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-glasses .la-glasses__fx-tint, .la-glasses .la-glasses__fx-glint { animation: none !important; } }
`

export function GlassesIcon({ size = 24, animate, className, ...props }: GlassesIconProps) {
  const id = `la-glasses-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-glasses${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lenses`}><circle cx="6" cy="15" r="4" /><circle cx="18" cy="15" r="4" /></clipPath>
        <mask id={`${id}-glint`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-glasses__fx-glint" d="M7-1 1 24" stroke="#000" strokeWidth={2.2} />
        </mask>
      </defs>
      <circle cx="6" cy="15" r="4" />
      <circle cx="18" cy="15" r="4" />
      <path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" />
      <path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />
      <g clipPath={`url(#${id}-lenses)`}>
        <g mask={`url(#${id}-glint)`}>
          <rect className="la-glasses__fx-tint" x="0" y="10" width="24" height="10" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default GlassesIcon
