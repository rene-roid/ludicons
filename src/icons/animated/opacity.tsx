import { type SVGProps, useId } from 'react'

export interface OpacityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opacity turned up to 100% and down again: from the solid corner the see-through dots swell row by row like a
// printed halftone, run together and turn the whole square black, and then thin out again from the far corner.
const css = `
.la-opacity .la-opacity__fx-dots-a, .la-opacity .la-opacity__fx-dots-b, .la-opacity .la-opacity__fx-dots-c, .la-opacity .la-opacity__fx-solid { opacity: 0; }
.la-opacity:hover .la-opacity__fx-dots-a, .la-opacity.la-on .la-opacity__fx-dots-a { animation: la-opacity-prop-dots-a 1.2s both; }
.la-opacity:hover .la-opacity__fx-dots-b, .la-opacity.la-on .la-opacity__fx-dots-b { animation: la-opacity-prop-dots-b 1.2s both; }
.la-opacity:hover .la-opacity__fx-dots-c, .la-opacity.la-on .la-opacity__fx-dots-c { animation: la-opacity-prop-dots-c 1.2s both; }
.la-opacity:hover .la-opacity__dots-d, .la-opacity.la-on .la-opacity__dots-d { animation: la-opacity-dots-d 1.2s both; }
.la-opacity:hover .la-opacity__dots-e, .la-opacity.la-on .la-opacity__dots-e { animation: la-opacity-dots-e 1.2s both; }
.la-opacity:hover .la-opacity__dots-f, .la-opacity.la-on .la-opacity__dots-f { animation: la-opacity-dots-f 1.2s both; }
.la-opacity:hover .la-opacity__fx-solid, .la-opacity.la-on .la-opacity__fx-solid { animation: la-opacity-prop-solid 1.2s both; }
@keyframes la-opacity-prop-dots-a {
  0% { opacity: 0; stroke-width: 0.6; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; stroke-width: 0.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { opacity: 1; stroke-width: 6.6; animation-timing-function: linear; }
  80.83% { opacity: 1; stroke-width: 6.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { opacity: 1; stroke-width: 0.6; }
  100.08% { opacity: 0; stroke-width: 0.6; }
}
@keyframes la-opacity-prop-dots-b {
  0% { opacity: 0; stroke-width: 0.6; animation-timing-function: steps(1, end); }
  5.25% { opacity: 1; stroke-width: 0.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.33% { opacity: 1; stroke-width: 6.6; animation-timing-function: linear; }
  75.67% { opacity: 1; stroke-width: 6.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.83% { opacity: 1; stroke-width: 0.6; animation-timing-function: steps(1, end); }
  94.92%, 100% { opacity: 0; stroke-width: 0.6; }
}
@keyframes la-opacity-prop-dots-c {
  0% { opacity: 0; stroke-width: 0.6; animation-timing-function: steps(1, end); }
  10.42% { opacity: 1; stroke-width: 0.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.5% { opacity: 1; stroke-width: 6.6; animation-timing-function: linear; }
  70.5% { opacity: 1; stroke-width: 6.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.67% { opacity: 1; stroke-width: 0.6; animation-timing-function: steps(1, end); }
  89.75%, 100% { opacity: 0; stroke-width: 0.6; }
}
@keyframes la-opacity-dots-d {
  0% { stroke-width: 2; animation-timing-function: linear; }
  15.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.67% { stroke-width: 6.6; animation-timing-function: linear; }
  65.33% { stroke-width: 6.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.5% { stroke-width: 2; animation-timing-function: steps(1, end); }
  100% { stroke-width: 2; }
}
@keyframes la-opacity-dots-e {
  0% { stroke-width: 2; animation-timing-function: linear; }
  20.67% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.83% { stroke-width: 6.6; animation-timing-function: linear; }
  60.17% { stroke-width: 6.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.33% { stroke-width: 2; animation-timing-function: steps(1, end); }
  100% { stroke-width: 2; }
}
@keyframes la-opacity-dots-f {
  0% { stroke-width: 2; animation-timing-function: linear; }
  25.83% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { stroke-width: 6.6; animation-timing-function: linear; }
  55% { stroke-width: 6.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.17% { stroke-width: 2; animation-timing-function: steps(1, end); }
  100% { stroke-width: 2; }
}
@keyframes la-opacity-prop-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.17% { opacity: 1; animation-timing-function: steps(1, end); }
  55% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-opacity .la-opacity__fx-dots-a, .la-opacity .la-opacity__fx-dots-b, .la-opacity .la-opacity__fx-dots-c, .la-opacity .la-opacity__dots-d, .la-opacity .la-opacity__dots-e, .la-opacity .la-opacity__dots-f, .la-opacity .la-opacity__fx-solid { animation: none !important; } }
`

export function OpacityIcon({ size = 24, animate, className, ...props }: OpacityIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sheetId = `la-opacity-sheet-${uid}`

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
      className={`la-opacity${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={sheetId}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${sheetId})`}>
        <g className="la-opacity__dots-f">
          <path d="M3 6h.01" />
          <path d="M6 3h.01" />
        </g>
        <g className="la-opacity__dots-e">
          <path d="M12 3h.01" />
          <path d="M3 12h.01" />
          <path d="M6 9h.01" />
          <path d="M9 6h.01" />
        </g>
        <g className="la-opacity__dots-d">
          <path d="M12 9h.01" />
          <path d="M15 6h.01" />
          <path d="M18 3h.01" />
          <path d="M3 18h.01" />
          <path d="M6 15h.01" />
          <path d="M9 12h.01" />
        </g>
        <path className="la-opacity__fx-dots-c" d="M21 6h.01M18 9h.01M15 12h.01M12 15h.01M9 18h.01M6 21h.01" />
        <path className="la-opacity__fx-dots-b" d="M21 12h.01M18 15h.01M15 18h.01M12 21h.01" />
        <path className="la-opacity__fx-dots-a" d="M21 18h.01M18 21h.01" />
        <rect className="la-opacity__fx-solid" x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none" />
      </g>
      <path d="M21 6v13a2 2 0 0 1-2 2H6" />
    </svg>
  )
}

export default OpacityIcon
