import { useId, type SVGProps } from 'react'

export interface NutOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No nuts: the slash pulls out and the gaps in the acorn close; its cap is popped off like nut's, but the slash
// comes down on it, knocks the cap back on and cuts it open again.
const css = `
.la-nut-off .la-nut-off__acorn { transform-box: view-box; transform-origin: 12px 12px; }
.la-nut-off .la-nut-off__fx-heal, .la-nut-off .la-nut-off__fx-half, .la-nut-off .la-nut-off__fx-stem, .la-nut-off .la-nut-off__fx-dome { opacity: 0; }
.la-nut-off:hover .la-nut-off__fx-heal, .la-nut-off.la-on .la-nut-off__fx-heal { animation: la-nut-off-heal 1.1s both; }
.la-nut-off:hover .la-nut-off__fx-half, .la-nut-off.la-on .la-nut-off__fx-half { animation: la-nut-off-half 1.1s both; }
.la-nut-off:hover .la-nut-off__both, .la-nut-off.la-on .la-nut-off__both { animation: la-nut-off-both 1.1s both; }
.la-nut-off:hover .la-nut-off__fx-stem, .la-nut-off.la-on .la-nut-off__fx-stem { animation: la-nut-off-stem 1.1s both; }
.la-nut-off:hover .la-nut-off__slash, .la-nut-off.la-on .la-nut-off__slash { animation: la-nut-off-slash 1.1s both; }
.la-nut-off:hover .la-nut-off__acorn, .la-nut-off.la-on .la-nut-off__acorn { animation: la-nut-off-acorn 1.1s both; }
.la-nut-off:hover .la-nut-off__cap, .la-nut-off.la-on .la-nut-off__cap { animation: la-nut-off-cap 1.1s both; }
.la-nut-off:hover .la-nut-off__nut, .la-nut-off.la-on .la-nut-off__nut { animation: la-nut-off-nut 1.1s both; }
.la-nut-off:hover .la-nut-off__under, .la-nut-off.la-on .la-nut-off__under { animation: la-nut-off-under 1.1s both; }
.la-nut-off:hover .la-nut-off__fx-dome, .la-nut-off.la-on .la-nut-off__fx-dome { animation: la-nut-off-dome 1.1s both; }
@keyframes la-nut-off-heal {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; }
}
@keyframes la-nut-off-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@keyframes la-nut-off-both {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 1; }
}
@keyframes la-nut-off-stem {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.5% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-nut-off-slash {
  0%, 1.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  18.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-nut-off-acorn {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 66% { transform: scale(.84); stroke-width: 2.38px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-nut-off-cap {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 50% { transform: translate(-2.6px, -2.6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-nut-off-nut {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 50% { transform: translate(1.9px, 1.9px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-nut-off-under {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 50% { transform: translate(-4.5px, -4.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-nut-off-dome {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-nut-off .la-nut-off__fx-heal, .la-nut-off .la-nut-off__fx-half, .la-nut-off .la-nut-off__both, .la-nut-off .la-nut-off__fx-stem, .la-nut-off .la-nut-off__slash, .la-nut-off .la-nut-off__acorn, .la-nut-off .la-nut-off__cap, .la-nut-off .la-nut-off__nut, .la-nut-off .la-nut-off__under, .la-nut-off .la-nut-off__fx-dome { animation: none !important; } }
`

export function NutOffIcon({ size = 24, animate, className, ...props }: NutOffIconProps) {
  const id = `la-nut-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-nut-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-under`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-nut-off__under">
            <path d="M18.21 5.43c-1.71.69-5.07 1.07-6.71 1.07.46 1.38.91 2.74.61 4.88a.88.88 0 0 1-.73.74c-1.78.28-3.54-.17-4.88-.62 0 1.64-.38 5-1.07 6.71-.21.52-.82.55-1.17.12A10 10 0 0 1 18.33 4.26c.43.35.4.97-.12 1.17" fill="#000" stroke="#000" />
          </g>
        </mask>
      </defs>
      <g className="la-nut-off__acorn">
        <g className="la-nut-off__nut">
          <g mask={`url(#${id}-under)`}>
            <path className="la-nut-off__fx-dome" d="M16.847 5.847C13.6 5.9 11.2 7 9.1 9.1 7 11.2 5.9 13.6 5.847 16.847" />
          </g>
          <path d="M20.707 20.707A1 1 0 0 1 20 21h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20l-3.155-3.153" />
          <path className="la-nut-off__fx-half" d="M16.847 5.847 20 9a7.23 7.23 0 0 1 1.706 7.05" />
          <path className="la-nut-off__fx-heal" pathLength={1} d="M20.707 20.707A1 1 0 0 0 21 20v-1c0-1.07.24-1.65.55-2.484l.156-.466" />
        </g>
        <g className="la-nut-off__cap">
          <path d="M11.868 11.868a.88.88 0 0 1-.488.252c-1.78.28-3.54-.17-4.88-.62 0 1.272-.229 3.578-.653 5.347a10 10 0 0 1-.417 1.363c-.21.52-.82.55-1.17.12a10 10 0 0 1 .677-13.393" />
          <path d="M8.356 2.7a10 10 0 0 1 9.974 1.56c.43.35.4.97-.12 1.17a10 10 0 0 1-1.363.417" />
          <path className="la-nut-off__fx-heal" pathLength={1} d="M4.93 4.93A10 10 0 0 1 8.356 2.7" />
          <path className="la-nut-off__fx-heal" pathLength={1} d="M11.868 11.868a.88.88 0 0 0 .242-.488c.3-2.14-.15-3.5-.61-4.88l.64-.015" />
          <path className="la-nut-off__fx-half" d="M12.14 6.485a27.4 27.4 0 0 0 4.707-.638" />
          <path className="la-nut-off__fx-stem" d="M4.93 4.93 3 3" />
        </g>
        <path className="la-nut-off__both" d="M12.14 6.485a27.4 27.4 0 0 0 4.707-.638L20 9a7.23 7.23 0 0 1 1.706 7.05" />
      </g>
      <path className="la-nut-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default NutOffIcon
