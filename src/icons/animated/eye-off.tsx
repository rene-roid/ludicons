import { type SVGProps, useId } from 'react'

export interface EyeOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hidden from view: the slash pulls out and the eye looks left, then right, and its pupil goes wide as it is about to
// see you; then the slash comes down across it and the eye is shut off.
const css = `
.la-eye-off .la-eye-off__fx-tl, .la-eye-off .la-eye-off__fx-br, .la-eye-off .la-eye-off__fx-iris { opacity: 0; }
.la-eye-off .la-eye-off__shine { transform-box: view-box; transform-origin: 10.4px 10.4px; transform: scale(0); }
.la-eye-off:hover .la-eye-off__slash, .la-eye-off.la-on .la-eye-off__slash { animation: la-eye-off-slash 1.1s both; }
.la-eye-off:hover .la-eye-off__iris, .la-eye-off.la-on .la-eye-off__iris { animation: la-eye-off-iris 1.1s both; }
.la-eye-off:hover .la-eye-off__fx-iris, .la-eye-off.la-on .la-eye-off__fx-iris { animation: la-eye-off-fx-iris 1.1s both; }
.la-eye-off:hover .la-eye-off__shine, .la-eye-off.la-on .la-eye-off__shine { animation: la-eye-off-shine 1.1s both; }
.la-eye-off:hover .la-eye-off__fx-tl, .la-eye-off.la-on .la-eye-off__fx-tl { animation: la-eye-off-fx-tl 1.1s both; }
.la-eye-off:hover .la-eye-off__fx-br, .la-eye-off.la-on .la-eye-off__fx-br { animation: la-eye-off-fx-br 1.1s both; }
@keyframes la-eye-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 1; animation-timing-function: steps(1, end); }
  10.09% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  72.73% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89.09%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-eye-off-iris {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.45% { opacity: 0; animation-timing-function: steps(1, end); }
  80.91%, 100% { opacity: 1; }
}
@keyframes la-eye-off-fx-iris {
  0% { opacity: 0; transform: none; r: 3px; stroke-width: 2px; animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; transform: none; r: 3px; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 26.36% { opacity: 1; transform: translateX(-3.6px); r: 3px; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.91%, 50% { opacity: 1; transform: translateX(3.6px); r: 3px; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.64% { opacity: 1; transform: none; r: 2.2px; stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.73% { opacity: 1; transform: none; r: 2.2px; stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.82% { opacity: 1; transform: none; r: 3px; stroke-width: 2px; animation-timing-function: steps(1, end); }
  80.91%, 100% { opacity: 0; transform: none; r: 3px; stroke-width: 2px; }
}
@keyframes la-eye-off-shine {
  0%, 58.18% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  67.27%, 70% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.27%, 100% { transform: scale(0); }
}
@keyframes la-eye-off-fx-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.73% { opacity: 1; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 0; }
}
@keyframes la-eye-off-fx-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.27% { opacity: 1; animation-timing-function: steps(1, end); }
  84.09%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-eye-off .la-eye-off__slash, .la-eye-off .la-eye-off__iris, .la-eye-off .la-eye-off__fx-iris, .la-eye-off .la-eye-off__shine, .la-eye-off .la-eye-off__fx-tl, .la-eye-off .la-eye-off__fx-br { animation: none !important; } }
`

export function EyeOffIcon({ size = 24, animate, className, ...props }: EyeOffIconProps) {
  const id = `la-eye-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <mask id={`${id}-shine`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-eye-off__shine" cx="10.4" cy="10.4" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path className="la-eye-off__fx-tl" d="M6.508 6.509A10.75 10.75 0 0 1 10.733 5.076" />
      <path className="la-eye-off__fx-br" d="M20.494 14.837A10.75 10.75 0 0 1 17.479 17.499" />
      <path className="la-eye-off__iris" d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <g mask={`url(#${id}-shine)`}>
        <circle className="la-eye-off__fx-iris" cx="12" cy="12" r="3" />
      </g>
      <path className="la-eye-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default EyeOffIcon
