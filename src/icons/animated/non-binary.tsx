import { type SVGProps, useId } from 'react'

export interface NonBinaryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is drawn again in one bold stroke, as in mars: the star is drawn in, ink runs once round the ring from
// where the stem leaves it, up the stem, and strikes the two strokes of the star one after the other.
const css = `
.la-non-binary .la-non-binary__fx-ink { opacity: 0; }
.la-non-binary:hover .la-non-binary__fx-ink, .la-non-binary.la-on .la-non-binary__fx-ink { animation: la-non-binary-ink 0.9s both; }
.la-non-binary:hover .la-non-binary__star, .la-non-binary.la-on .la-non-binary__star { animation: la-non-binary-star 0.9s both; }
.la-non-binary:hover .la-non-binary__stem, .la-non-binary.la-on .la-non-binary__stem { animation: la-non-binary-stem 0.9s both; }
.la-non-binary:hover .la-non-binary__one, .la-non-binary.la-on .la-non-binary__one { animation: la-non-binary-one 0.9s both; }
.la-non-binary:hover .la-non-binary__two, .la-non-binary.la-on .la-non-binary__two { animation: la-non-binary-two 0.9s both; }
@keyframes la-non-binary-ink {
  0% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  7.78% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  50% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.11% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-non-binary-star {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 47% { transform: translateY(2px); animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-non-binary-stem {
  0%, 47% { stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  56%, 81.11% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-non-binary-one {
  0%, 53% { stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  62%, 81.11% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-non-binary-two {
  0%, 61% { stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  70%, 81.11% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-non-binary .la-non-binary__fx-ink, .la-non-binary .la-non-binary__star, .la-non-binary .la-non-binary__stem, .la-non-binary .la-non-binary__one, .la-non-binary .la-non-binary__two { animation: none !important; } }
`

export function NonBinaryIcon({ size = 24, animate, className, ...props }: NonBinaryIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outId = `la-non-binary-out-${uid}`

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
      className={`la-non-binary${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={outId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path d="M7 17a5 5 0 0 1 10 0v13H7z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${outId})`}>
        <g className="la-non-binary__star">
          <path className="la-non-binary__stem" d="M12 2v10" />
          <path className="la-non-binary__one" d="m8.5 4 7 4" />
          <path className="la-non-binary__two" d="m8.5 8 7-4" />
        </g>
      </g>
      <circle cx="12" cy="17" r="5" />
      <circle className="la-non-binary__fx-ink" pathLength={1} cx="12" cy="17" r="5" transform="rotate(-90 12 17)" />
    </svg>
  )
}

export default NonBinaryIcon
