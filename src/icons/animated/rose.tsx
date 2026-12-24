import { type SVGProps, useId } from 'react'

export interface RoseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In bloom: colour opens out from the heart of the flower to the edge of its petals, with the folds left in white,
// stays for a beat, and clears again from the heart outwards.
const css = `
.la-rose .la-rose__fx-ink, .la-rose .la-rose__fx-hole { transform-box: view-box; transform-origin: 17px 8px; transform: scale(0); }
.la-rose .la-rose__fx-bloom { opacity: 0; }
.la-rose:hover .la-rose__fx-bloom, .la-rose.la-on .la-rose__fx-bloom { animation: la-rose-fx-bloom 1.05s both; }
.la-rose:hover .la-rose__fx-ink, .la-rose.la-on .la-rose__fx-ink { animation: la-rose-fx-ink 1.05s both; }
.la-rose:hover .la-rose__fx-hole, .la-rose.la-on .la-rose__fx-hole { animation: la-rose-fx-hole 1.05s both; }
@keyframes la-rose-fx-bloom {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-rose-fx-ink {
  0%, 1.9% { transform: scale(0); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  38.1% { transform: none; animation-timing-function: steps(1, end); }
  96.19%, 100% { transform: scale(0); }
}
@keyframes la-rose-fx-hole {
  0%, 56.19% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { transform: none; animation-timing-function: steps(1, end); }
  96.19%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-rose .la-rose__fx-bloom, .la-rose .la-rose__fx-ink, .la-rose .la-rose__fx-hole { animation: none !important; } }
`

export function RoseIcon({ size = 24, animate, className, ...props }: RoseIconProps) {
  const id = `la-rose-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rose${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-rose__fx-ink" cx="17" cy="8" r="11.5" fill="#000" stroke="none" />
          <circle className="la-rose__fx-hole" cx="17" cy="8" r="11.5" fill="#fff" stroke="none" />
        </mask>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-rose__fx-ink" cx="17" cy="8" r="11.5" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.5} d="M12.7 4.2A4 4 0 0 0 16 10.1h1a2.1 2.1 0 1 0-2-2.6" />
          <circle className="la-rose__fx-hole" cx="17" cy="8" r="11.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2" />
      <path d="M9.77 12C4 15 2 22 2 22" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M17 10h-1a4 4 0 1 1 4-4v.534" />
        <path d="M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31" />
        <circle cx="17" cy="8" r="2" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-rose__fx-bloom" fill="currentColor" d="M18 6a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31A4 4 0 0 1 20 6v.6z" />
      </g>
    </svg>
  )
}

export default RoseIcon
