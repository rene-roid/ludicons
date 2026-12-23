import { useId, type SVGProps } from 'react'

export interface TypeOutlineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Letterpress: the hollow T is lifted and struck down onto the page, where it prints solid; then the ink drains out from
// the top and leaves the outline.
const css = `
.la-type-outline .la-type-outline__fx-ink { opacity: 0; }
.la-type-outline:hover .la-type-outline__sort, .la-type-outline.la-on .la-type-outline__sort { animation: la-type-outline-sort 1.1s both; }
.la-type-outline:hover .la-type-outline__fx-ink, .la-type-outline.la-on .la-type-outline__fx-ink { animation: la-type-outline-ink 1.1s both; }
@keyframes la-type-outline-sort {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22%, 27% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37%, 52% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-type-outline-ink {
  0%, 36.9% { opacity: 0; transform: none; animation-timing-function: step-end; }
  37%, 52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  90% { opacity: 1; transform: translateY(18px); animation-timing-function: step-end; }
  90.1%, 100% { opacity: 0; transform: translateY(18px); }
}
@media (prefers-reduced-motion: reduce) { .la-type-outline .la-type-outline__sort, .la-type-outline .la-type-outline__fx-ink { animation: none !important; } }
`

export function TypeOutlineIcon({ size = 24, animate, className, ...props }: TypeOutlineIconProps) {
  const id = `la-type-outline-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-type-outline${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M14 16.5a.5.5 0 0 0 .5.5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4h.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V8a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5Z" />
        </clipPath>
      </defs>
      <g className="la-type-outline__sort">
        <g clipPath={`url(#${id})`}>
          <rect className="la-type-outline__fx-ink" x="1" y="3" width="22" height="19" fill="currentColor" stroke="none" />
        </g>
        <path d="M14 16.5a.5.5 0 0 0 .5.5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4h.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V8a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5Z" />
      </g>
    </svg>
  )
}

export default TypeOutlineIcon
