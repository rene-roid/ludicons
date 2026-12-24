import { type SVGProps, useId } from 'react'

export interface VenetianMaskIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put on: the ink closes in from the rim until the mask is solid and only the eyes are left open; they widen for a
// beat, and the mask opens up again.
const css = `
.la-venetian-mask .la-venetian-mask__hole, .la-venetian-mask .la-venetian-mask__hollow { transform-box: view-box; transform-origin: 12px 12px; }
.la-venetian-mask .la-venetian-mask__fx-lines, .la-venetian-mask .la-venetian-mask__fx-ink { opacity: 0; }
.la-venetian-mask:hover .la-venetian-mask__hole, .la-venetian-mask.la-on .la-venetian-mask__hole, .la-venetian-mask:hover .la-venetian-mask__hollow, .la-venetian-mask.la-on .la-venetian-mask__hollow { animation: la-venetian-mask-hole 0.95s both; }
.la-venetian-mask:hover .la-venetian-mask__slit, .la-venetian-mask.la-on .la-venetian-mask__slit { animation: la-venetian-mask-slit 0.95s both; }
.la-venetian-mask:hover .la-venetian-mask__lines, .la-venetian-mask.la-on .la-venetian-mask__lines { animation: la-venetian-mask-lines 0.95s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-lines, .la-venetian-mask.la-on .la-venetian-mask__fx-lines { animation: la-venetian-mask-fx-lines 0.95s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-ink, .la-venetian-mask.la-on .la-venetian-mask__fx-ink { animation: la-venetian-mask-fx-ink 0.95s both; }
@keyframes la-venetian-mask-hole {
  0%, 3.16% { transform: scale(.86); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.74%, 58.95% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 99.89% { transform: scale(.86); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-venetian-mask-slit {
  0%, 29.47% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.21%, 54.74% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.68%, 100% { stroke-width: 2px; }
}
@keyframes la-venetian-mask-lines {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.11% { opacity: 0; animation-timing-function: steps(1, end); }
  99.79%, 100% { opacity: 1; }
}
@keyframes la-venetian-mask-fx-lines {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  99.79%, 100% { opacity: 0; }
}
@keyframes la-venetian-mask-fx-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  99.79%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-venetian-mask .la-venetian-mask__hole, .la-venetian-mask .la-venetian-mask__hollow, .la-venetian-mask .la-venetian-mask__slit, .la-venetian-mask .la-venetian-mask__lines, .la-venetian-mask .la-venetian-mask__fx-lines, .la-venetian-mask .la-venetian-mask__fx-ink { animation: none !important; } }
`

export function VenetianMaskIcon({ size = 24, animate, className, ...props }: VenetianMaskIconProps) {
  const id = `la-venetian-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-venetian-mask${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-venetian-mask__hole" fill="#000" stroke="none" d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z" />
          <path className="la-venetian-mask__slit" stroke="#000" d="M18 11c-1.5 0-2.5.5-3 2" />
          <path className="la-venetian-mask__slit" stroke="#000" d="M6 11c1.5 0 2.5.5 3 2" />
        </mask>
        <mask id={`${id}-eyes`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-venetian-mask__hollow" fill="#fff" stroke="none" d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z" />
        </mask>
      </defs>
      <path d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z" />
      <g className="la-venetian-mask__lines">
        <path d="M18 11c-1.5 0-2.5.5-3 2" />
        <path d="M6 11c1.5 0 2.5.5 3 2" />
      </g>
      <g className="la-venetian-mask__fx-lines" mask={`url(#${id}-eyes)`}>
        <path className="la-venetian-mask__fx-lines-p" d="M18 11c-1.5 0-2.5.5-3 2" />
        <path className="la-venetian-mask__fx-lines-p" d="M6 11c1.5 0 2.5.5 3 2" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-venetian-mask__fx-ink" fill="currentColor" stroke="none" d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z" />
      </g>
    </svg>
  )
}

export default VenetianMaskIcon
