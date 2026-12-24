import { type SVGProps, useId } from 'react'

export interface IceSkateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the ice: the boot fills up solid from the sole to the cuff with its laces showing white, the runner glides, a
// cut running along it from the toe to the heel, and the boot empties again.
const css = `
.la-ice-skate .la-ice-skate__fx-on, .la-ice-skate .la-ice-skate__fx-ink { opacity: 0; }
.la-ice-skate:hover .la-ice-skate__fx-ink, .la-ice-skate.la-on .la-ice-skate__fx-ink { animation: la-ice-skate-ink 1s both; }
.la-ice-skate:hover .la-ice-skate__fx-on, .la-ice-skate.la-on .la-ice-skate__fx-on { animation: la-ice-skate-on 1s both; }
.la-ice-skate:hover .la-ice-skate__runner, .la-ice-skate.la-on .la-ice-skate__runner { animation: la-ice-skate-runner 1s both; }
@keyframes la-ice-skate-ink {
  0% { opacity: 1; transform: translateY(17px); animation-timing-function: linear; }
  3% { opacity: 1; transform: translateY(17px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { opacity: 1; transform: translateY(17px); }
}
@keyframes la-ice-skate-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-ice-skate-runner {
  0%, 23% { stroke-dasharray: 1.05 .24; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  76% { stroke-dasharray: 1.05 .24; stroke-dashoffset: 1.29; animation-timing-function: steps(1, end); }
  76.5%, 100% { stroke-dasharray: 1.05 .24; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ice-skate .la-ice-skate__fx-ink, .la-ice-skate .la-ice-skate__fx-on, .la-ice-skate .la-ice-skate__runner { animation: none !important; } }
`

export function IceSkateIcon({ size = 24, animate, className, ...props }: IceSkateIconProps) {
  const id = `la-ice-skate-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-ice-skate${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-boot`}>
          <path d="M12 3 6.45 4.585A2 2 0 0 0 5 6.51V16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2 3 3 0 0 0-1.8-2.8L12 11z" />
        </clipPath>
        <mask id={`${id}-inked`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path d="M12 11l-3 1M12 7 9 8" stroke="#000" strokeWidth={1.8} />
        </mask>
        <mask id={`${id}-lace`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <g className="la-ice-skate__fx-on" clipPath={`url(#${id}-boot)`}>
            <g mask={`url(#${id}-strokes)`}>
              <rect className="la-ice-skate__fx-ink" x="4" y="2" width="16" height="17" fill="#000" stroke="none" />
            </g>
          </g>
        </mask>
        <mask id={`${id}-strokes`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path d="M12 11l-3 1M12 7 9 8" stroke="#fff" strokeWidth={2.2} />
        </mask>
      </defs>
      <g mask={`url(#${id}-lace)`}>
        <path d="M12 3 6.45 4.585A2 2 0 0 0 5 6.51V16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2 3 3 0 0 0-1.8-2.8L12 11l-3 1" />
        <path d="M12 7 9 8" />
      </g>
      <g className="la-ice-skate__fx-on" mask={`url(#${id}-inked)`}>
        <g clipPath={`url(#${id}-boot)`}>
          <rect className="la-ice-skate__fx-ink" x="4" y="2" width="16" height="17" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M12 2v9" />
      <path d="M16 18v4" />
      <path className="la-ice-skate__runner" pathLength={1} d="M3 22h14c2.1 0 3.9-1.1 5-2.7" />
      <path d="M8 18v4" />
    </svg>
  )
}

export default IceSkateIcon
