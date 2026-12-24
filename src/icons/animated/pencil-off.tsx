import type { SVGProps } from 'react'

export interface PencilOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No editing: the slash pulls out, the pencil is whole and starts to write a bold line, but half way the slash
// strikes back, the line is gone and the pencil drops to its place, cut again.
const css = `
.la-pencil-off__pencil { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil-off__fx-ink, .la-pencil-off__fx-whole { opacity: 0; }
.la-pencil-off:hover .la-pencil-off__all, .la-pencil-off.la-on .la-pencil-off__all { animation: la-pencil-off-all .9s both; }
.la-pencil-off:hover .la-pencil-off__slash, .la-pencil-off.la-on .la-pencil-off__slash { animation: la-pencil-off-slash .9s both, la-pencil-off-slash-hide .9s steps(1, end) both; }
.la-pencil-off:hover .la-pencil-off__cut, .la-pencil-off.la-on .la-pencil-off__cut { animation: la-pencil-off-cut-hide .9s steps(1, end) both; }
.la-pencil-off:hover .la-pencil-off__fx-whole, .la-pencil-off.la-on .la-pencil-off__fx-whole { animation: la-pencil-off-fx-whole-show .9s steps(1, end) both; }
.la-pencil-off:hover .la-pencil-off__pencil, .la-pencil-off.la-on .la-pencil-off__pencil { animation: la-pencil-off-pencil .9s both; }
.la-pencil-off:hover .la-pencil-off__fx-ink, .la-pencil-off.la-on .la-pencil-off__fx-ink { animation: la-pencil-off-fx-ink .9s both, la-pencil-off-fx-ink-show .9s steps(1, end) both; }
@keyframes la-pencil-off-all {
  0%, 64.444% { transform: none; animation-timing-function: steps(1, end); }
  65.556%, 71.111% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88.889%, 100% { transform: none; }
}
@keyframes la-pencil-off-slash {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  16.667% { stroke-dasharray: .06 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  56.667% { stroke-dasharray: .06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.444%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-off-slash-hide {
  0% { opacity: 1; }
  16.778% { opacity: 0; }
  56.667%, 100% { opacity: 1; }
}
@keyframes la-pencil-off-cut-hide {
  0% { opacity: 1; }
  12.222% { opacity: 0; }
  64.444%, 100% { opacity: 1; }
}
@keyframes la-pencil-off-fx-whole-show {
  0% { opacity: 0; }
  12.222% { opacity: 1; }
  64.444%, 100% { opacity: 0; }
}
@keyframes la-pencil-off-pencil {
  0%, 12.222% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  25.556% { transform: translate(1.4px, -1.4px) rotate(-14deg) scale(0.8); stroke-width: 2.5px; animation-timing-function: linear; }
  29.136% { transform: translate(2.27px, -2.35px) rotate(-15.54deg) scale(0.76); stroke-width: 2.65px; animation-timing-function: linear; }
  32.716% { transform: translate(2.86px, -3.55px) rotate(-16.6deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  36.296% { transform: translate(3.65px, -4.62px) rotate(-17.98deg) scale(0.64); stroke-width: 3.1px; animation-timing-function: linear; }
  39.877% { transform: translate(4.65px, -3.97px) rotate(-19.77deg) scale(0.66); stroke-width: 3.03px; animation-timing-function: linear; }
  43.457% { transform: translate(5.29px, -2.78px) rotate(-20.9deg) scale(0.7); stroke-width: 2.84px; animation-timing-function: linear; }
  47.037% { transform: translate(6.08px, -1.72px) rotate(-22.3deg) scale(0.74); stroke-width: 2.7px; animation-timing-function: linear; }
  50.617% { transform: translate(7.12px, -2.29px) rotate(-24.15deg) scale(0.7); stroke-width: 2.84px; animation-timing-function: linear; }
  54.198% { transform: translate(7.8px, -3.45px) rotate(-25.35deg) scale(0.65); stroke-width: 3.05px; animation-timing-function: linear; }
  57.778% { transform: translate(8.68px, -4.42px) rotate(-26.91deg) scale(0.61); stroke-width: 3.28px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.444%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pencil-off-fx-ink {
  0%, 25.556% { stroke-dasharray: .01 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  57.778%, 100% { stroke-dasharray: .62 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-off-fx-ink-show {
  0% { opacity: 0; }
  25.556% { opacity: 1; }
  64.444%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil-off .la-pencil-off__all, .la-pencil-off .la-pencil-off__slash, .la-pencil-off .la-pencil-off__cut, .la-pencil-off .la-pencil-off__fx-whole, .la-pencil-off .la-pencil-off__pencil, .la-pencil-off .la-pencil-off__fx-ink { animation: none !important; } }
`

export function PencilOffIcon({ size = 24, animate, className, ...props }: PencilOffIconProps) {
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
      className={`la-pencil-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pencil-off__all">
        <path className="la-pencil-off__fx-ink" pathLength={1} d="M4 20.6C4.99 20.6 5.49 17.32 6.48 17.32C7.47 17.32 7.97 20.36 8.96 20.36C9.95 20.36 10.45 17.56 11.44 17.56C12.43 17.56 12.93 20.12 13.92 20.12C14.91 20.12 15.41 17.79 16.4 17.79" strokeWidth="2.4" />
        <g className="la-pencil-off__cut">
          <path d="m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982" />
          <path d="m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" />
        </g>
        <g className="la-pencil-off__pencil">
          <path className="la-pencil-off__fx-whole" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
          <path d="m15 5 4 4" />
        </g>
        <path className="la-pencil-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default PencilOffIcon
