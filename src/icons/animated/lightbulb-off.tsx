import { useId, type SVGProps } from 'react'

export interface LightbulbOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash draws back and the glass heals, the current climbs into the filament and the bulb lights up
// solid with rays around it, like lightbulb; then the slash is struck through it, the rays draw in and the light
// drains away.
const css = `
.la-lightbulb-off { overflow: visible; }
.la-lightbulb-off .la-lightbulb-off__fx-glow, .la-lightbulb-off .la-lightbulb-off__fx-rays, .la-lightbulb-off .la-lightbulb-off__fx-stem, .la-lightbulb-off .la-lightbulb-off__fx-arms, .la-lightbulb-off .la-lightbulb-off__fx-tl, .la-lightbulb-off .la-lightbulb-off__fx-br { opacity: 0; }
.la-lightbulb-off:hover .la-lightbulb-off__slash, .la-lightbulb-off.la-on .la-lightbulb-off__slash { animation: la-lightbulb-off-slash 1.15s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-br, .la-lightbulb-off.la-on .la-lightbulb-off__fx-br { animation: la-lightbulb-off-br 1.15s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-tl, .la-lightbulb-off.la-on .la-lightbulb-off__fx-tl { animation: la-lightbulb-off-tl 1.15s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-stem, .la-lightbulb-off.la-on .la-lightbulb-off__fx-stem { animation: la-lightbulb-off-stem 1.15s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-arms, .la-lightbulb-off.la-on .la-lightbulb-off__fx-arms { animation: la-lightbulb-off-arms 1.15s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-glow, .la-lightbulb-off.la-on .la-lightbulb-off__fx-glow { animation: la-lightbulb-off-glow 1.15s both; }
.la-lightbulb-off:hover .la-lightbulb-off__level, .la-lightbulb-off.la-on .la-lightbulb-off__level { animation: la-lightbulb-off-level 1.15s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-rays, .la-lightbulb-off.la-on .la-lightbulb-off__fx-rays { animation: la-lightbulb-off-rays 1.15s both; }
@keyframes la-lightbulb-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  14.87% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  55.65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-lightbulb-off-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.09% { opacity: 1; animation-timing-function: steps(1, end); }
  63.04%, 100% { opacity: 0; }
}
@keyframes la-lightbulb-off-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.87% { opacity: 1; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; }
}
@keyframes la-lightbulb-off-stem {
  0% { opacity: 0; stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  11.3% { opacity: 1; stroke-dasharray: .1 3; animation-timing-function: linear; }
  20.87% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  32.17%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@keyframes la-lightbulb-off-arms {
  0% { opacity: 0; stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  20.87% { opacity: 1; stroke-dasharray: .1 3; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  28.7% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  32.17%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@keyframes la-lightbulb-off-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.17% { opacity: 1; animation-timing-function: steps(1, end); }
  89.57%, 100% { opacity: 0; }
}
@keyframes la-lightbulb-off-level {
  0%, 64.35% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89.57% { transform: translateY(17px); animation-timing-function: steps(1, end); }
  91.3%, 100% { transform: none; }
}
@keyframes la-lightbulb-off-rays {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  32.17% { opacity: 1; stroke-width: 2; stroke-dasharray: .1 3; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.61%, 64.35% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  81.74% { opacity: 1; stroke-width: .3; stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  81.83%, 100% { opacity: 0; stroke-width: .3; stroke-dasharray: .1 3; }
}
@media (prefers-reduced-motion: reduce) { .la-lightbulb-off .la-lightbulb-off__slash, .la-lightbulb-off .la-lightbulb-off__fx-br, .la-lightbulb-off .la-lightbulb-off__fx-tl, .la-lightbulb-off .la-lightbulb-off__fx-stem, .la-lightbulb-off .la-lightbulb-off__fx-arms, .la-lightbulb-off .la-lightbulb-off__fx-glow, .la-lightbulb-off .la-lightbulb-off__level, .la-lightbulb-off .la-lightbulb-off__fx-rays { animation: none !important; } }
`

export function LightbulbOffIcon({ size = 24, animate, className, ...props }: LightbulbOffIconProps) {
  const id = `la-lightbulb-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-lightbulb-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-wire`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M12 16v-6L9.4 7.4M12 10l2.6-2.6" stroke="#000" strokeWidth={1.8} />
        </mask>
        <clipPath id={`${id}-level`}>
          <path className="la-lightbulb-off__level" d="M0 0h24v15H0z" />
        </clipPath>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-lightbulb-off__slash" pathLength={1} stroke="#000" strokeWidth="5.2" d="m2 2 20 20" />
        </mask>
      </defs>
      <g mask={`url(#${id}-cut)`}>
        <g mask={`url(#${id}-wire)`}>
          <g clipPath={`url(#${id}-level)`}>
            <path className="la-lightbulb-off__fx-glow" fill="currentColor" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5z" />
          </g>
        </g>
      </g>
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M2.5 8H.4" />
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M5.28 1.28 3.8-.2" />
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M12-1.5v-2.1" />
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M18.72 1.28 20.2-.2" />
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M21.5 8h2.1" />
      <path className="la-lightbulb-off__fx-stem" pathLength={1} d="M12 15v-5" />
      <path className="la-lightbulb-off__fx-arms" pathLength={1} d="M12 10 9.4 7.4" />
      <path className="la-lightbulb-off__fx-arms" pathLength={1} d="m12 10 2.6-2.6" />
      <path d="M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5" />
      <path d="M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5" />
      <path className="la-lightbulb-off__fx-tl" d="M8.7 3a6 6 0 0 0-2.4 3.3" />
      <path className="la-lightbulb-off__fx-br" d="M16.8 11.2c-1.1 1.1-1.6 1.8-1.8 2.8" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path className="la-lightbulb-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default LightbulbOffIcon
