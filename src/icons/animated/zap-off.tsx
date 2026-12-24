import { useId } from 'react'
import type { SVGProps } from 'react'

export interface ZapOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power cut: the slash pulls back, the charge shoots down the bolt as it does in zap, and the slash strikes through
// it; what is left of the charge runs out through the tip.
const css = `
.la-zap-off .la-zap-off__fx-whole { opacity: 0; }
.la-zap-off .la-zap-off__fx-charge { opacity: 0; }
.la-zap-off:hover .la-zap-off__slash, .la-zap-off.la-on .la-zap-off__slash { animation: la-zap-off-slash 1s both; }
.la-zap-off:hover .la-zap-off__cut, .la-zap-off.la-on .la-zap-off__cut { animation: la-zap-off-cut 1s both; }
.la-zap-off:hover .la-zap-off__off, .la-zap-off.la-on .la-zap-off__off { animation: la-zap-off-off 1s both; }
.la-zap-off:hover .la-zap-off__fx-whole, .la-zap-off.la-on .la-zap-off__fx-whole { animation: la-zap-off-fx-whole 1s both; }
.la-zap-off:hover .la-zap-off__fx-charge, .la-zap-off.la-on .la-zap-off__fx-charge { animation: la-zap-off-fx-charge 1s both; }
@keyframes la-zap-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zap-off-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zap-off-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  67%, 100% { opacity: 1; }
}
@keyframes la-zap-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  67%, 100% { opacity: 0; }
}
@keyframes la-zap-off-fx-charge {
  0%, 17% { opacity: 1; transform: translate(0px, -25px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  34%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: translate(0px, 25px); animation-timing-function: steps(1, end); }
  96.1% { opacity: 0; transform: translate(0px, 25px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 25px); }
}
@media (prefers-reduced-motion: reduce) { .la-zap-off .la-zap-off__slash, .la-zap-off .la-zap-off__cut, .la-zap-off .la-zap-off__off, .la-zap-off .la-zap-off__fx-whole, .la-zap-off .la-zap-off__fx-charge { animation: none !important; } }
`

export function ZapOffIcon({ size = 24, animate, className, ...props }: ZapOffIconProps) {
  const id = `la-zap-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-zap-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-bolt`}>
          <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        </clipPath>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-zap-off__cut" pathLength={1} d="m2 2 20 20" stroke="#000" strokeWidth={5.6} />
        </mask>
      </defs>
      <g className="la-zap-off__off">
        <path d="M10.768 5.111 13.44 2.44a1.5 1.5 0 0 1 2.474 1.561l-1.633 4.625" />
        <path d="m18.889 13.232.672-.672A1.5 1.5 0 0 0 18.5 10h-2.844" />
        <path d="m7.94 7.94-3.5 3.499A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l5.5-5.5" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <path className="la-zap-off__fx-whole" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        <g clipPath={`url(#${id}-bolt)`}>
          <path className="la-zap-off__fx-charge" fill="currentColor" stroke="none" d="M0 4 24-4v26L0 28z" />
        </g>
      </g>
      <path className="la-zap-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default ZapOffIcon
