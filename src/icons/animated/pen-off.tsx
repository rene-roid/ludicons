import type { SVGProps } from 'react'

export interface PenOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of ink: the slash pulls back and the pen heals whole; it is picked up and starts to sign like pen, but the slash
// strikes down again, knocks it out of the hand back to its place and cuts it, and the unfinished ink is wiped away.
const css = `
.la-pen-off .la-pen-off__pen { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pen-off .la-pen-off__fx-whole, .la-pen-off .la-pen-off__fx-ink { opacity: 0; }
.la-pen-off:hover .la-pen-off__all, .la-pen-off.la-on .la-pen-off__all { animation: la-pen-off-jolt 1.2s both; }
.la-pen-off:hover .la-pen-off__slash, .la-pen-off.la-on .la-pen-off__slash { animation: la-pen-off-slash 1.2s both; }
.la-pen-off:hover .la-pen-off__cut, .la-pen-off.la-on .la-pen-off__cut { animation: la-pen-off-cut 1.2s both; }
.la-pen-off:hover .la-pen-off__fx-whole, .la-pen-off.la-on .la-pen-off__fx-whole { animation: la-pen-off-whole 1.2s both; }
.la-pen-off:hover .la-pen-off__pen, .la-pen-off.la-on .la-pen-off__pen { animation: la-pen-off-write 1.2s both; }
.la-pen-off:hover .la-pen-off__fx-ink, .la-pen-off.la-on .la-pen-off__fx-ink { animation: la-pen-off-ink 1.2s both; }
@keyframes la-pen-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14%, 50% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  50.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-pen-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10%, 56.9% { opacity: 0; animation-timing-function: steps(1, end); }
  57%, 100% { opacity: 1; }
}
@keyframes la-pen-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10%, 56.9% { opacity: 1; animation-timing-function: steps(1, end); }
  57%, 100% { opacity: 0; }
}
@keyframes la-pen-off-jolt {
  0%, 57% { transform: none; animation-timing-function: steps(1, end); }
  58%, 66% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-pen-off-write {
  0%, 11% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24% { transform: translate(1.4px, -0.46px) rotate(-2deg) scale(0.793); stroke-width: 2.52px; animation-timing-function: linear; }
  26.17% { transform: translate(2.12px, -1.22px) rotate(-3.9deg) scale(0.779); stroke-width: 2.57px; animation-timing-function: linear; }
  28.33% { transform: translate(2.57px, -2.13px) rotate(-5.1deg) scale(0.771); stroke-width: 2.59px; animation-timing-function: linear; }
  30.5% { transform: translate(3.01px, -3.06px) rotate(-6.2deg) scale(0.764); stroke-width: 2.62px; animation-timing-function: linear; }
  32.67% { transform: translate(3.6px, -3.85px) rotate(-7.8deg) scale(0.755); stroke-width: 2.65px; animation-timing-function: linear; }
  34.83% { transform: translate(4.46px, -3.48px) rotate(-10deg) scale(0.743); stroke-width: 2.69px; animation-timing-function: linear; }
  37% { transform: translate(4.99px, -2.56px) rotate(-11.4deg) scale(0.737); stroke-width: 2.71px; animation-timing-function: linear; }
  39.17% { transform: translate(5.46px, -1.68px) rotate(-12.6deg) scale(0.732); stroke-width: 2.73px; animation-timing-function: linear; }
  41.33% { transform: translate(6.09px, -0.89px) rotate(-14.3deg) scale(0.726); stroke-width: 2.76px; animation-timing-function: linear; }
  43.5% { transform: translate(7.01px, -1.13px) rotate(-16.7deg) scale(0.719); stroke-width: 2.78px; animation-timing-function: linear; }
  45.67% { transform: translate(7.64px, -1.95px) rotate(-18.3deg) scale(0.714); stroke-width: 2.8px; animation-timing-function: linear; }
  47.83% { transform: translate(8.3px, -2.73px) rotate(-20.1deg) scale(0.711); stroke-width: 2.81px; animation-timing-function: linear; }
  50% { transform: translate(9.21px, -2.84px) rotate(-22.5deg) scale(0.707); stroke-width: 2.83px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pen-off-ink {
  0%, 23.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.361; animation-timing-function: steps(1, end); }
  57%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-pen-off .la-pen-off__all, .la-pen-off .la-pen-off__slash, .la-pen-off .la-pen-off__cut, .la-pen-off .la-pen-off__fx-whole, .la-pen-off .la-pen-off__pen, .la-pen-off .la-pen-off__fx-ink { animation: none !important; } }
`

export function PenOffIcon({ size = 24, animate, className, ...props }: PenOffIconProps) {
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
      className={`la-pen-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pen-off__all">
        <g className="la-pen-off__cut">
          <path d="m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982" />
          <path d="m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" />
        </g>
        {/* the ink and the uncut pen, shown only while the slash is away */}
        <path className="la-pen-off__fx-ink" pathLength={1} d="M4 20.94C4.11 20.84 4.42 20.66 4.63 20.35C4.84 20.04 5.05 19.47 5.26 19.06C5.47 18.65 5.68 18.14 5.89 17.87C6.1 17.61 6.31 17.45 6.52 17.48C6.73 17.51 6.94 17.77 7.15 18.06C7.36 18.34 7.57 18.84 7.78 19.2C7.99 19.57 8.2 20.01 8.41 20.24C8.62 20.47 8.83 20.62 9.04 20.61C9.25 20.6 9.46 20.41 9.67 20.2C9.88 19.99 10.09 19.62 10.3 19.36C10.51 19.1 10.72 18.79 10.93 18.64C11.14 18.49 11.35 18.43 11.56 18.46C11.77 18.5 11.98 18.68 12.19 18.86C12.4 19.04 12.61 19.33 12.82 19.53C13.03 19.73 13.24 19.95 13.45 20.07C13.66 20.18 13.87 20.22 14.08 20.21C14.29 20.2 14.5 20.09 14.71 20.01C14.92 19.93 15.13 19.8 15.34 19.74C15.55 19.68 15.76 19.63 15.97 19.66C16.18 19.68 16.5 19.86 16.6 19.9" />
        <g className="la-pen-off__pen">
          <path className="la-pen-off__fx-whole" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
        </g>
        <path className="la-pen-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default PenOffIcon
