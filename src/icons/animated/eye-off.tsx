import type { SVGProps } from 'react'

export interface EyeOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not for your eyes: the slash pulls out and the eye heals, looks left, looks right and is just about to see you,
// pupil wide, when the slash strikes through and the sight is gone at once.
const css = `
.la-eye-off .la-eye-off__fx-wide, .la-eye-off .la-eye-off__fx-tl, .la-eye-off .la-eye-off__fx-br, .la-eye-off .la-eye-off__fx-rim { opacity: 0; }
.la-eye-off .la-eye-off__fx-wide { transform-box: fill-box; transform-origin: center; }
.la-eye-off:hover .la-eye-off__all, .la-eye-off.la-on .la-eye-off__all { animation: la-eye-off-all 1.2s both; }
.la-eye-off:hover .la-eye-off__iris, .la-eye-off.la-on .la-eye-off__iris { animation: la-eye-off-iris-show 1.2s steps(1, end) both, la-eye-off-iris 1.2s both; }
.la-eye-off:hover .la-eye-off__fx-wide, .la-eye-off.la-on .la-eye-off__fx-wide { animation: la-eye-off-fx-wide-show 1.2s steps(1, end) both, la-eye-off-fx-wide 1.2s both; }
.la-eye-off:hover .la-eye-off__fx-tl, .la-eye-off.la-on .la-eye-off__fx-tl { animation: la-eye-off-fx-tl-show 1.2s steps(1, end) both; }
.la-eye-off:hover .la-eye-off__fx-br, .la-eye-off.la-on .la-eye-off__fx-br { animation: la-eye-off-fx-br-show 1.2s steps(1, end) both; }
.la-eye-off:hover .la-eye-off__fx-rim, .la-eye-off.la-on .la-eye-off__fx-rim { animation: la-eye-off-fx-rim-show 1.2s steps(1, end) both; }
.la-eye-off:hover .la-eye-off__slash, .la-eye-off.la-on .la-eye-off__slash { animation: la-eye-off-slash-show 1.2s steps(1, end) both, la-eye-off-slash 1.2s both; }
@keyframes la-eye-off-all {
  0% { transform: none; }
  70.83% { transform: none; animation-timing-function: steps(1, end); }
  72.5% { transform: translate(1px, 1px); }
  77.5% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-off-iris-show {
  0% { opacity: 1; }
  56.67% { opacity: 0; }
  70.83% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-off-iris {
  0% { transform: none; }
  5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: translateX(-3.6px); }
  25.83% { transform: translateX(-3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.67% { transform: translateX(3.6px); }
  48.33% { transform: translateX(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-off-fx-wide-show {
  0% { opacity: 0; }
  56.67% { opacity: 1; }
  70.83% { opacity: 0; }
}
@keyframes la-eye-off-fx-wide {
  0% { transform: scale(.8); }
  56.67% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-off-fx-tl-show {
  0% { opacity: 0; }
  7.33% { opacity: 1; }
  69.67% { opacity: 0; }
}
@keyframes la-eye-off-fx-br-show {
  0% { opacity: 0; }
  4.17% { opacity: 1; }
  71.5% { opacity: 0; }
}
@keyframes la-eye-off-fx-rim-show {
  0% { opacity: 0; }
  5.83% { opacity: 1; }
  70.83% { opacity: 0; }
}
@keyframes la-eye-off-slash-show {
  0% { opacity: 1; }
  8.33% { opacity: 0; }
  66.67% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  8.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; }
  66.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.92% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-eye-off .la-eye-off__all, .la-eye-off .la-eye-off__iris, .la-eye-off .la-eye-off__fx-wide, .la-eye-off .la-eye-off__fx-tl, .la-eye-off .la-eye-off__fx-br, .la-eye-off .la-eye-off__fx-rim, .la-eye-off .la-eye-off__slash { animation: none !important; } }
`

export function EyeOffIcon({ size = 24, animate, className, ...props }: EyeOffIconProps) {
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
      className={`la-eye-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-eye-off__all">
        <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
        <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
        {/* the pieces the slash cuts out, back while it is away */}
        <path className="la-eye-off__fx-tl" d="M6.508 6.509A10.75 10.75 0 0 1 10.733 5.076" />
        <path className="la-eye-off__fx-br" d="M20.494 14.837A10.75 10.75 0 0 1 17.479 17.499" />
        <g className="la-eye-off__iris">
          <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
          <path className="la-eye-off__fx-rim" d="M9.842 9.916a3 3 0 0 1 4.242 4.242" />
        </g>
        <path className="la-eye-off__fx-wide" fillRule="evenodd" fill="currentColor" stroke="none" d="M12 7.2a4.8 4.8 0 1 0 0 9.6a4.8 4.8 0 1 0 0-9.6zM10.3 8.9a1.5 1.5 0 1 1 0 3a1.5 1.5 0 1 1 0-3z" />
        <path className="la-eye-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default EyeOffIcon
