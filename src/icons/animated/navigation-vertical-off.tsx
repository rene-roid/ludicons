import { useId, type SVGProps } from 'react'

export interface NavigationVerticalOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heading lost: the slash pulls out and the gaps in the arrow close; it turns off and swings back like
// navigation-vertical, the ink already running into it, but the slash strikes across it, cuts it open again,
// and the ink runs back out of the tail.
const css = `
.la-navigation-vertical-off .la-navigation-vertical-off__arrow { transform-box: view-box; transform-origin: 12px 12.6px; }
.la-navigation-vertical-off .la-navigation-vertical-off__fx-heal, .la-navigation-vertical-off .la-navigation-vertical-off__fx-ink { opacity: 0; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__fx-heal, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__fx-heal { animation: la-navigation-vertical-off-heal 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__slash, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__slash { animation: la-navigation-vertical-off-slash 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__gap, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__gap { animation: la-navigation-vertical-off-slash 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__arrow, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__arrow { animation: la-navigation-vertical-off-arrow 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__band, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__band { animation: la-navigation-vertical-off-band 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__fx-ink, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__fx-ink { animation: la-navigation-vertical-off-show 1.1s both; }
@keyframes la-navigation-vertical-off-heal {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; }
}
@keyframes la-navigation-vertical-off-slash {
  0%, 1.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-navigation-vertical-off-arrow {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 36% { transform: rotate(-90deg) scale(.84); stroke-width: 2.38px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-navigation-vertical-off-band {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-navigation-vertical-off-show {
  0%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-navigation-vertical-off .la-navigation-vertical-off__fx-heal, .la-navigation-vertical-off .la-navigation-vertical-off__slash, .la-navigation-vertical-off .la-navigation-vertical-off__gap, .la-navigation-vertical-off .la-navigation-vertical-off__arrow, .la-navigation-vertical-off .la-navigation-vertical-off__band, .la-navigation-vertical-off .la-navigation-vertical-off__fx-ink { animation: none !important; } }
`

export function NavigationVerticalOffIcon({ size = 24, animate, className, ...props }: NavigationVerticalOffIconProps) {
  const id = `la-navigation-vertical-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-navigation-vertical-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        
        <g><rect className="la-navigation-vertical-off__band" x="-8" y="23" width="40" height="25" fill="#fff" stroke="none" /></g>
        </mask>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <path className="la-navigation-vertical-off__gap" pathLength={1} stroke="#000" strokeWidth={6} strokeLinecap="butt" d="m1 1 22 22" />
        </mask>
      </defs>
      <g className="la-navigation-vertical-off__arrow">
        <path d="m10.26 4.6.81-1.98a1 1 0 0 1 1.86 0l3.25 7.9" />
        <path d="M20 19.97a1 1 0 0 1-1.43.93l-5.28-2.5a3 3 0 0 0-2.58 0l-5.28 2.5a1 1 0 0 1-1.36-1.28L8.61 8.61" />
        <path className="la-navigation-vertical-off__fx-heal" pathLength={1} d="M8.61 8.61l1.65-4.01" />
        <path className="la-navigation-vertical-off__fx-heal" pathLength={1} d="M20 19.97l-3.82-9.45" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-navigation-vertical-off__arrow">
          <g mask={`url(#${id}-ink)`}>
            <path className="la-navigation-vertical-off__fx-ink" fill="currentColor" stroke="none" d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" />
          </g>
        </g>
      </g>
      <path className="la-navigation-vertical-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default NavigationVerticalOffIcon
