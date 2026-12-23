import type { SVGProps } from 'react'

export interface OctagonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A stop sign loose on its bolt: it slips round to one side, is knocked straight again with a clank, and stands there lit up
// solid inside its white border, STOP, before the light goes out.
const css = `
.la-octagon .la-octagon__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon .la-octagon__fx-lit { opacity: 0; }
.la-octagon:hover .la-octagon__sign, .la-octagon.la-on .la-octagon__sign { animation: la-octagon-slip 1s both; }
.la-octagon:hover .la-octagon__fx-lit, .la-octagon.la-on .la-octagon__fx-lit { animation: la-octagon-light 1s both; }
@keyframes la-octagon-slip {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  27%, 39% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 100% { transform: none; }
}
@keyframes la-octagon-light {
  0%, 50.9% { opacity: 0; animation-timing-function: step-end; }
  51%, 84.9% { opacity: 1; animation-timing-function: step-end; }
  85%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-octagon .la-octagon__sign, .la-octagon .la-octagon__fx-lit { animation: none !important; } }
`

export function OctagonIcon({ size = 24, animate, className, ...props }: OctagonIconProps) {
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
      className={`la-octagon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-octagon__fx-lit" d="M5.034 15.497A1.48 1.48 0 0 1 4.6 14.451V9.549a1.48 1.48 0 0 1 .434-1.046l3.469-3.469A1.48 1.48 0 0 1 9.549 4.6h4.902a1.48 1.48 0 0 1 1.046.434l3.469 3.469A1.48 1.48 0 0 1 19.4 9.549v4.902a1.48 1.48 0 0 1-.434 1.046l-3.469 3.469a1.48 1.48 0 0 1-1.046.434H9.549a1.48 1.48 0 0 1-1.046-.434z" fill="currentColor" stroke="none" />
      <path className="la-octagon__sign" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
    </svg>
  )
}

export default OctagonIcon
