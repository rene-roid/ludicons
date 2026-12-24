import { type SVGProps } from 'react'

export interface UngroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Let go: the two shapes move together and turn solid as one, then come apart, clearing as they go a little past
// their places, and ease home.
const css = `
.la-ungroup .la-ungroup__fx-ink-a, .la-ungroup .la-ungroup__fx-ink-b { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-ungroup:hover .la-ungroup__a, .la-ungroup.la-on .la-ungroup__a { animation: la-ungroup-a 0.98s both; }
.la-ungroup:hover .la-ungroup__b, .la-ungroup.la-on .la-ungroup__b { animation: la-ungroup-b 0.98s both; }
.la-ungroup:hover .la-ungroup__fx-ink-a, .la-ungroup.la-on .la-ungroup__fx-ink-a, .la-ungroup:hover .la-ungroup__fx-ink-b, .la-ungroup.la-on .la-ungroup__fx-ink-b { animation: la-ungroup-ink-a 0.98s both; }
@keyframes la-ungroup-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.51%, 43.88% { transform: translate(1.2px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.39%, 73.47% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { transform: none; }
}
@keyframes la-ungroup-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.51%, 43.88% { transform: translate(-1.2px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.39%, 73.47% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { transform: none; }
}
@keyframes la-ungroup-ink-a {
  0%, 11.22% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.59%, 47.96% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.63%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-ungroup .la-ungroup__a, .la-ungroup .la-ungroup__b, .la-ungroup .la-ungroup__fx-ink-a, .la-ungroup .la-ungroup__fx-ink-b { animation: none !important; } }
`

export function UngroupIcon({ size = 24, animate, className, ...props }: UngroupIconProps) {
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
      className={`la-ungroup${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ungroup__a">
        <rect x="3" y="3" width="10" height="7" rx="2" />
        <rect className="la-ungroup__fx-ink-a" width="8.6" height="5.6" x="3.7" y="3.7" rx="1.300" fill="currentColor" stroke="none" />
      </g>
      <g className="la-ungroup__b">
        <rect x="11" y="14" width="10" height="7" rx="2" />
        <rect className="la-ungroup__fx-ink-b" width="8.6" height="5.6" x="11.7" y="14.7" rx="1.300" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default UngroupIcon
