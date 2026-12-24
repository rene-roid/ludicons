import { type SVGProps, useId } from 'react'

export interface NotebookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snap: the elastic band that keeps the notebook shut is pulled far out to the left like a bowstring and let go; it
// slaps back on the cover, which jumps solid with the blow while the band hums to a stop.
const css = `
.la-notebook { overflow: visible; }
.la-notebook__fx-ink, .la-notebook__fx-slap { opacity: 0; }
.la-notebook:hover .la-notebook__dip, .la-notebook.la-on .la-notebook__dip { animation: la-notebook-dip 1.15s both; }
.la-notebook:hover .la-notebook__band, .la-notebook.la-on .la-notebook__band { animation: la-notebook-band 1.15s both; }
.la-notebook:hover .la-notebook__real, .la-notebook.la-on .la-notebook__real { animation: la-notebook-real 1.15s both; }
.la-notebook:hover .la-notebook__fx-ink, .la-notebook.la-on .la-notebook__fx-ink { animation: la-notebook-ink 1.15s both; }
.la-notebook:hover .la-notebook__dry, .la-notebook.la-on .la-notebook__dry { animation: la-notebook-dry 1.15s both; }
.la-notebook:hover .la-notebook__fx-slap, .la-notebook.la-on .la-notebook__fx-slap { animation: la-notebook-slap 1.15s both; }
@keyframes la-notebook-dip {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { transform: none; }
  100% { transform: none; }
}
@keyframes la-notebook-band {
  0% { d: path("M16 2Q16 12 16 22"); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  30% { d: path("M16 2Q0 12 16 22"); }
  40% { d: path("M16 2Q-1 12 16 22"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { d: path("M16 2Q20.5 12 16 22"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { d: path("M16 2Q12.5 12 16 22"); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  56% { d: path("M16 2Q18.6 12 16 22"); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  62% { d: path("M16 2Q14.6 12 16 22"); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  68% { d: path("M16 2Q16.8 12 16 22"); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  75% { d: path("M16 2Q16 12 16 22"); }
  100% { d: path("M16 2Q16 12 16 22"); }
}
@keyframes la-notebook-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  82% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-notebook-ink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-notebook-dry {
  0% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  95%, 100% { transform: none; }
}
@keyframes la-notebook-slap {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: steps(1, end); }
  44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.96; animation-timing-function: steps(1, end); }
  64.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.96; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.96; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook .la-notebook__dip, .la-notebook .la-notebook__band, .la-notebook .la-notebook__real, .la-notebook .la-notebook__fx-ink, .la-notebook .la-notebook__dry, .la-notebook .la-notebook__fx-slap { animation: none !important; } }
`

export function NotebookIcon({ size = 24, animate, className, ...props }: NotebookIconProps) {
  const id = `la-notebook-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-notebook${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-notebook__band" d="M16 2v20" stroke="#000" strokeWidth={2.4} />
          <path d="M2 6h4M2 10h4M2 14h4M2 18h4" stroke="#000" strokeWidth={5} />
          <path d="M2 6h4M2 10h4M2 14h4M2 18h4" stroke="#fff" />
        </mask>
        <clipPath id={`${id}-level`}><rect className="la-notebook__dry" x="0" y="0" width="24" height="24" /></clipPath>
      </defs>
      <g className="la-notebook__dip">
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <g className="la-notebook__real"><path className="la-notebook__band" d="M16 2v20" /></g>
        <g mask={`url(#${id}-cut)`}>
          <g clipPath={`url(#${id}-level)`}>
            <rect className="la-notebook__fx-ink" width="16" height="20" x="4" y="2" rx="2" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path className="la-notebook__fx-slap" pathLength={1} d="M22.8 12h3" />
      <path className="la-notebook__fx-slap" pathLength={1} d="m22.8 7 2.6-1.5" />
      <path className="la-notebook__fx-slap" pathLength={1} d="m22.8 17 2.6 1.5" />
    </svg>
  )
}

export default NotebookIcon
