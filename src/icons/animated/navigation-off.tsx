import { useId, type SVGProps } from 'react'

export interface NavigationOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heading lost: the slash pulls out and the gaps in the arrow close; it turns off and swings back like
// navigation, the ink already running into it, but the slash strikes across it, cuts it open again, and the ink
// runs back out of the tail.
const css = `
.la-navigation-off .la-navigation-off__arrow { transform-box: view-box; transform-origin: 12.9px 11.1px; }
.la-navigation-off .la-navigation-off__fx-heal, .la-navigation-off .la-navigation-off__fx-ink { opacity: 0; }
.la-navigation-off:hover .la-navigation-off__fx-heal, .la-navigation-off.la-on .la-navigation-off__fx-heal { animation: la-navigation-off-heal 1.1s both; }
.la-navigation-off:hover .la-navigation-off__slash, .la-navigation-off.la-on .la-navigation-off__slash { animation: la-navigation-off-slash 1.1s both; }
.la-navigation-off:hover .la-navigation-off__gap, .la-navigation-off.la-on .la-navigation-off__gap { animation: la-navigation-off-slash 1.1s both; }
.la-navigation-off:hover .la-navigation-off__arrow, .la-navigation-off.la-on .la-navigation-off__arrow { animation: la-navigation-off-arrow 1.1s both; }
.la-navigation-off:hover .la-navigation-off__band, .la-navigation-off.la-on .la-navigation-off__band { animation: la-navigation-off-band 1.1s both; }
.la-navigation-off:hover .la-navigation-off__fx-ink, .la-navigation-off.la-on .la-navigation-off__fx-ink { animation: la-navigation-off-show 1.1s both; }
@keyframes la-navigation-off-heal {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; }
}
@keyframes la-navigation-off-slash {
  0%, 1.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-navigation-off-arrow {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 36% { transform: rotate(-90deg) scale(.84); stroke-width: 2.38px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-navigation-off-band {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-navigation-off-show {
  0%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-navigation-off .la-navigation-off__fx-heal, .la-navigation-off .la-navigation-off__slash, .la-navigation-off .la-navigation-off__gap, .la-navigation-off .la-navigation-off__arrow, .la-navigation-off .la-navigation-off__band, .la-navigation-off .la-navigation-off__fx-ink { animation: none !important; } }
`

export function NavigationOffIcon({ size = 24, animate, className, ...props }: NavigationOffIconProps) {
  const id = `la-navigation-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-navigation-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        
        <g transform="rotate(45 12 12)"><rect className="la-navigation-off__band" x="-8" y="21" width="40" height="25" fill="#fff" stroke="none" /></g>
        </mask>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <path className="la-navigation-off__gap" pathLength={1} stroke="#000" strokeWidth={6} strokeLinecap="butt" d="m1 1 22 22" />
        </mask>
      </defs>
      <g className="la-navigation-off__arrow">
        <path d="m11.9 6.25 7.72-3.18a1 1 0 0 1 1.3 1.31l-3.17 7.71" />
        <path d="m16.1 16.1-2.17 5.28a1 1 0 0 1-1.87-.04l-2.03-5.58a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8L7.9 7.9" />
        <path className="la-navigation-off__fx-heal" pathLength={1} d="M7.9 7.9l4-1.65" />
        <path className="la-navigation-off__fx-heal" pathLength={1} d="M16.1 16.1l1.65-4.02" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-navigation-off__arrow">
          <g mask={`url(#${id}-ink)`}>
            <path className="la-navigation-off__fx-ink" fill="currentColor" stroke="none" d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
          </g>
        </g>
      </g>
      <path className="la-navigation-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default NavigationOffIcon
