import { type SVGProps, useId } from 'react'

export interface SpadeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A strong suit: ink closes in from the rim until the spade is solid, as on the card, it is held for a beat and
// opens up again from the middle.
const css = `
.la-spade .la-spade__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-spade .la-spade__fx-ink { opacity: 0; }
.la-spade:hover .la-spade__hole, .la-spade.la-on .la-spade__hole { animation: la-spade-hole 1s both; }
.la-spade:hover .la-spade__fx-ink, .la-spade.la-on .la-spade__fx-ink { animation: la-spade-fx-ink 1s both; }
@keyframes la-spade-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  30%, 56% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-spade-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-spade .la-spade__hole, .la-spade .la-spade__fx-ink { animation: none !important; } }
`

export function SpadeIcon({ size = 24, animate, className, ...props }: SpadeIconProps) {
  const id = `la-spade-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-spade${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-spade__hole" fill="#000" stroke="#000" d="M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5" />
        </mask>
      </defs>
      <path d="M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5" />
      <path d="M12 18v4" />
      <g mask={`url(#${id}-ink)`}>
        <path className="la-spade__fx-ink" fill="currentColor" stroke="none" d="M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5" />
      </g>
    </svg>
  )
}

export default SpadeIcon
