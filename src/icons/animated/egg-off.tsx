import { type SVGProps, useId } from 'react'

export interface EggOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No eggs: the slash pulls back and the shell is whole, it is cracked open to show the yolk and closed again, and the
// slash comes down across it.
const css = `
.la-egg-off { overflow: visible; }
.la-egg-off .la-egg-off__fx-open-yolk { transform-box: view-box; transform-origin: 12px 17.2px; }
.la-egg-off .la-egg-off__fx-crack, .la-egg-off .la-egg-off__fx-open, .la-egg-off .la-egg-off__fx-tl, .la-egg-off .la-egg-off__fx-br { opacity: 0; }
.la-egg-off:hover .la-egg-off__slash, .la-egg-off.la-on .la-egg-off__slash { animation: la-egg-off-slash 1.1s both; }
.la-egg-off:hover .la-egg-off__fx-tl, .la-egg-off.la-on .la-egg-off__fx-tl { animation: la-egg-off-fx-tl 1.1s both; }
.la-egg-off:hover .la-egg-off__fx-br, .la-egg-off.la-on .la-egg-off__fx-br { animation: la-egg-off-fx-br 1.1s both; }
.la-egg-off:hover .la-egg-off__cut, .la-egg-off.la-on .la-egg-off__cut { animation: la-egg-off-cut 1.1s both; }
.la-egg-off:hover .la-egg-off__fx-open, .la-egg-off.la-on .la-egg-off__fx-open { animation: la-egg-off-fx-open 1.1s both; }
.la-egg-off:hover .la-egg-off__fx-crack, .la-egg-off.la-on .la-egg-off__fx-crack { animation: la-egg-off-fx-crack 1.1s both; }
.la-egg-off:hover .la-egg-off__fx-open-cap, .la-egg-off.la-on .la-egg-off__fx-open-cap { animation: la-egg-off-fx-open-cap 1.1s both; }
.la-egg-off:hover .la-egg-off__fx-open-yolk, .la-egg-off.la-on .la-egg-off__fx-open-yolk { animation: la-egg-off-fx-open-yolk 1.1s both; }
@keyframes la-egg-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  10.09% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  70.91% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  83.64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-egg-off-fx-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.18% { opacity: 1; animation-timing-function: steps(1, end); }
  72.73%, 100% { opacity: 0; }
}
@keyframes la-egg-off-fx-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.36% { opacity: 1; animation-timing-function: steps(1, end); }
  81.36%, 100% { opacity: 0; }
}
@keyframes la-egg-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29.09% { opacity: 0; animation-timing-function: steps(1, end); }
  67.27%, 100% { opacity: 1; }
}
@keyframes la-egg-off-fx-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.09% { opacity: 1; animation-timing-function: steps(1, end); }
  67.27%, 100% { opacity: 0; }
}
@keyframes la-egg-off-fx-crack {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.94; opacity: 0; animation-timing-function: steps(1, end); }
  11.82% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.94; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.18%, 66.36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.82% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; opacity: 1; animation-timing-function: steps(1, end); }
  81.91%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; opacity: 0; }
}
@keyframes la-egg-off-fx-open-cap {
  0%, 29.55% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.55%, 51.82% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.82%, 100% { transform: none; }
}
@keyframes la-egg-off-fx-open-yolk {
  0%, 30.45% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.45%, 51.82% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.55%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-egg-off .la-egg-off__slash, .la-egg-off .la-egg-off__fx-tl, .la-egg-off .la-egg-off__fx-br, .la-egg-off .la-egg-off__cut, .la-egg-off .la-egg-off__fx-open, .la-egg-off .la-egg-off__fx-crack, .la-egg-off .la-egg-off__fx-open-cap, .la-egg-off .la-egg-off__fx-open-yolk { animation: none !important; } }
`

export function EggOffIcon({ size = 24, animate, className, ...props }: EggOffIconProps) {
  const id = `la-egg-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-egg-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cap`}>
          <path d="M0-9V13.2H4.02L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2H24V-9z" />
        </clipPath>
        <clipPath id={`${id}-shell`}>
          <path d="M0 24V13.2H4.02L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2H24V24z" />
        </clipPath>
      </defs>
      <g className="la-egg-off__cut">
        <path d="M20 14.347V14c0-6-4-12-8-12-1.078 0-2.157.436-3.157 1.19" />
        <path d="M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568" />
        <path className="la-egg-off__fx-tl" d="M8.843 3.19C7.86 3.93 6.96 4.97 6.206 6.21" />
        <path className="la-egg-off__fx-br" d="M20 14.347a8 8 0 0 1-1.432 4.221" />
      </g>
      <path className="la-egg-off__fx-crack" pathLength={1} d="M4.02 13.2L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2" />
      <g className="la-egg-off__fx-open">
        <circle className="la-egg-off__fx-open-yolk" cx="12" cy="17.2" r="2.9" fill="currentColor" stroke="none" />
        <g clipPath={`url(#${id}-shell)`}>
          <path className="la-egg-off__fx-open-shell" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
        </g>
        <path className="la-egg-off__fx-open-edge" d="M4.02 13.2L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2" />
        <g className="la-egg-off__fx-open-cap">
          <g clipPath={`url(#${id}-cap)`}>
            <path className="la-egg-off__fx-open-cap-line" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
          </g>
          <path className="la-egg-off__fx-open-cap-edge" d="M4.02 13.2L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2" />
        </g>
      </g>
      <path className="la-egg-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default EggOffIcon
