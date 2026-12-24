import { type SVGProps, useId } from 'react'

export interface VibrateOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Silenced: the slash pulls out and the phone starts to rattle as in vibrate, until the slash is drawn across it
// again and it lies still.
const css = `
.la-vibrate-off .la-vibrate-off__fx-phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-vibrate-off .la-vibrate-off__fx-phone { opacity: 0; }
.la-vibrate-off:hover .la-vibrate-off__slash, .la-vibrate-off.la-on .la-vibrate-off__slash { animation: la-vibrate-off-slash 0.83s both; }
.la-vibrate-off:hover .la-vibrate-off__cut, .la-vibrate-off.la-on .la-vibrate-off__cut { animation: la-vibrate-off-cut 0.83s both; }
.la-vibrate-off:hover .la-vibrate-off__parts, .la-vibrate-off.la-on .la-vibrate-off__parts { animation: la-vibrate-off-parts 0.83s both; }
.la-vibrate-off:hover .la-vibrate-off__fx-phone, .la-vibrate-off.la-on .la-vibrate-off__fx-phone { animation: la-vibrate-off-fx-phone 0.83s both; }
.la-vibrate-off:hover .la-vibrate-off__left, .la-vibrate-off.la-on .la-vibrate-off__left { animation: la-vibrate-off-left 0.83s both; }
.la-vibrate-off:hover .la-vibrate-off__right, .la-vibrate-off.la-on .la-vibrate-off__right { animation: la-vibrate-off-right 0.83s both; }
@keyframes la-vibrate-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.07% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  18.19% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  56.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  69.88%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-vibrate-off-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.07% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  18.19% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  56.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  69.88%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-vibrate-off-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.07% { opacity: 0; animation-timing-function: steps(1, end); }
  70.12%, 100% { opacity: 1; }
}
@keyframes la-vibrate-off-fx-phone {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  18.07% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.9% { opacity: 1; transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.53% { opacity: 1; transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39.16% { opacity: 1; transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.78% { opacity: 1; transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.41% { opacity: 1; transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65.06% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70.12%, 100% { opacity: 0; transform: none; }
}
@keyframes la-vibrate-off-left {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.48% { transform: translate(1.1px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  31.33%, 60.24% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.49%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-vibrate-off-right {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.48% { transform: translate(-1.1px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  31.33%, 60.24% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.49%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-vibrate-off .la-vibrate-off__slash, .la-vibrate-off .la-vibrate-off__cut, .la-vibrate-off .la-vibrate-off__parts, .la-vibrate-off .la-vibrate-off__fx-phone, .la-vibrate-off .la-vibrate-off__left, .la-vibrate-off .la-vibrate-off__right { animation: none !important; } }
`

export function VibrateOffIcon({ size = 24, animate, className, ...props }: VibrateOffIconProps) {
  const id = `la-vibrate-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-vibrate-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-vibrate-off__cut" pathLength={1} stroke="#000" strokeWidth={3.6} strokeLinecap="butt" d="m3.24.76 20 20" />
        </mask>
      </defs>
      <path className="la-vibrate-off__left" d="m2 8 2 2-2 2 2 2-2 2" />
      <path className="la-vibrate-off__right" d="m22 8-2 2 2 2-2 2 2 2" />
      <g className="la-vibrate-off__parts">
        <path d="M10.657 5H14a2 2 0 0 1 2 2v3.343" />
        <path d="M16 16v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <rect className="la-vibrate-off__fx-phone" x="8" y="5" width="8" height="14" rx="2" />
      </g>
      <path className="la-vibrate-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default VibrateOffIcon
