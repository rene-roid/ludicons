import { type SVGProps, useId } from 'react'

export interface OctagonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Like an iris: the space inside turns by one side as it closes in to the centre, until the octagon is solid; it
// holds for a beat and turns open again, on round to the next side.
const css = `
.la-octagon .la-octagon__space { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon .la-octagon__fx-solid { opacity: 0; }
.la-octagon:hover .la-octagon__fx-solid, .la-octagon.la-on .la-octagon__fx-solid { animation: la-octagon-solid 0.9s both; }
.la-octagon:hover .la-octagon__space, .la-octagon.la-on .la-octagon__space { animation: la-octagon-space 0.9s both; }
@keyframes la-octagon-solid {
  0% { ; opacity: 1; animation-timing-function: linear; }
  100% { ; opacity: 1; }
}
@keyframes la-octagon-space {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78%, 52.22% { transform: rotate(45deg) scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  95.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-octagon .la-octagon__fx-solid, .la-octagon .la-octagon__space { animation: none !important; } }
`

export function OctagonIcon({ size = 24, animate, className, ...props }: OctagonIconProps) {
  const id = `la-octagon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <mask id={`${id}-space`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-octagon__space" fill="#000" stroke="none" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
        </mask>
      </defs>
      <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
      <g mask={`url(#${id}-space)`}>
        <path className="la-octagon__fx-solid" fill="currentColor" stroke="none" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
      </g>
    </svg>
  )
}

export default OctagonIcon
