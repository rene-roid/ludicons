import type { SVGProps } from 'react'

export interface RadioOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off air: the slash pulls back and the cut waves heal (__fx copies); the dot thumps and throws a pair of waves
// out, then a second, and is swelling for the next one when the slash strikes back down: everything is cut and
// stops dead, jolted along the slash.
const css = `
.la-radio-off .la-radio-off__dot, .la-radio-off .la-radio-off__outer, .la-radio-off .la-radio-off__inner { transform-box: view-box; transform-origin: 12px 12px; }
.la-radio-off .la-radio-off__fx-whole { opacity: 0; }
.la-radio-off:hover .la-radio-off__slash, .la-radio-off.la-on .la-radio-off__slash { animation: la-radio-off-slash 1.2s both; }
.la-radio-off:hover .la-radio-off__cut, .la-radio-off.la-on .la-radio-off__cut { animation: la-radio-off-cut 1.2s steps(1, end) both; }
.la-radio-off:hover .la-radio-off__fx-whole, .la-radio-off.la-on .la-radio-off__fx-whole { animation: la-radio-off-whole 1.2s steps(1, end) both; }
.la-radio-off:hover .la-radio-off__jolt, .la-radio-off.la-on .la-radio-off__jolt { animation: la-radio-off-jolt 1.2s both; }
.la-radio-off:hover .la-radio-off__dot, .la-radio-off.la-on .la-radio-off__dot { animation: la-radio-off-dot 1.2s both; }
.la-radio-off:hover .la-radio-off__outer, .la-radio-off.la-on .la-radio-off__outer { animation: la-radio-off-outer 1.2s linear both; }
.la-radio-off:hover .la-radio-off__inner, .la-radio-off.la-on .la-radio-off__inner { animation: la-radio-off-inner 1.2s linear both; }
@keyframes la-radio-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  9%, 60% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-radio-off-cut {
  0% { opacity: 1; }
  8% { opacity: 0; }
  66%, 100% { opacity: 1; }
}
@keyframes la-radio-off-whole {
  0% { opacity: 0; }
  8% { opacity: 1; }
  66%, 100% { opacity: 0; }
}
@keyframes la-radio-off-jolt {
  0%, 65% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 76% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-radio-off-dot {
  0% { transform: none; }
  18% { transform: none; animation-timing-function: ease-in; }
  25.15% { transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { transform: scale(1.3); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  42% { transform: none; }
  42% { transform: none; animation-timing-function: ease-in; }
  46.4% { transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: scale(1.3); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  58% { transform: none; }
  66% { transform: scale(1.35); animation-timing-function: steps(1, end); }
  66.1%, 100% { transform: none; }
}
@keyframes la-radio-off-outer {
  0%, 9% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  11.33% { opacity: 1; transform: scale(1.019); stroke-width: 1.962; stroke-dasharray: .72 2; stroke-dashoffset: -.14; }
  13.67% { opacity: 1; transform: scale(1.054); stroke-width: 1.897; stroke-dasharray: .46 2; stroke-dashoffset: -.27; }
  16% { opacity: 1; transform: scale(1.1); stroke-width: 1.818; stroke-dasharray: .2 2; stroke-dashoffset: -.4; }
  16.01%, 29.99% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  30% { opacity: 1; transform: scale(.53); stroke-width: 3.774; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  34% { opacity: 1; transform: scale(.712); stroke-width: 2.808; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38% { opacity: 1; transform: scale(.847); stroke-width: 2.361; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  42% { opacity: 1; transform: scale(.937); stroke-width: 2.134; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  46% { opacity: 1; transform: scale(.986); stroke-width: 2.028; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  50%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-radio-off-inner {
  0%, 9% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  10.4% { opacity: 1; transform: scale(1.033); stroke-width: 1.936; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  11.8% { opacity: 1; transform: scale(1.093); stroke-width: 1.83; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  13.2% { opacity: 1; transform: scale(1.17); stroke-width: 1.709; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  14.6% { opacity: 1; transform: scale(1.262); stroke-width: 1.584; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  16% { opacity: 1; transform: scale(1.367); stroke-width: 1.463; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  17.8% { opacity: 1; transform: scale(1.46); stroke-width: 1.37; stroke-dasharray: .824 2; stroke-dashoffset: -.088; }
  19.6% { opacity: 1; transform: scale(1.553); stroke-width: 1.288; stroke-dasharray: .668 2; stroke-dashoffset: -.166; }
  21.4% { opacity: 1; transform: scale(1.647); stroke-width: 1.215; stroke-dasharray: .512 2; stroke-dashoffset: -.244; }
  23.2% { opacity: 1; transform: scale(1.74); stroke-width: 1.149; stroke-dasharray: .356 2; stroke-dashoffset: -.322; }
  25% { opacity: 1; transform: scale(1.833); stroke-width: 1.091; stroke-dasharray: .2 2; stroke-dashoffset: -.4; }
  25.01%, 48.99% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  49% { opacity: 1; transform: scale(.867); stroke-width: 2.308; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  52% { opacity: 1; transform: scale(.945); stroke-width: 2.116; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  55% { opacity: 1; transform: scale(.988); stroke-width: 2.024; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  58%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-radio-off .la-radio-off__slash, .la-radio-off .la-radio-off__cut, .la-radio-off .la-radio-off__fx-whole, .la-radio-off .la-radio-off__jolt, .la-radio-off .la-radio-off__dot, .la-radio-off .la-radio-off__outer, .la-radio-off .la-radio-off__inner { animation: none !important; } }
`

export function RadioOffIcon({ size = 24, animate, className, ...props }: RadioOffIconProps) {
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
      className={`la-radio-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-radio-off__jolt">
        <g className="la-radio-off__outer">
          <path className="la-radio-off__cut" pathLength={1} d="M19.075 4.933a10 10 0 0 1 2.234 10.72" />
          <path className="la-radio-off__fx-whole" pathLength={1} d="M19.075 4.933a10 10 0 0 1 0 14.134" />
          <path pathLength={1} d="M4.925 19.067a10 10 0 0 1 0-14.134" />
        </g>
        <g className="la-radio-off__inner">
          <path className="la-radio-off__cut" pathLength={1} d="M16.247 7.761a6 6 0 0 1 1.744 4.572" />
          <path className="la-radio-off__fx-whole" pathLength={1} d="M16.247 7.761a6 6 0 0 1 0 8.478" />
          <path pathLength={1} d="M7.753 16.239a6 6 0 0 1 0-8.478" />
        </g>
        <g className="la-radio-off__dot">
          <path className="la-radio-off__cut" pathLength={1} d="M13.414 13.414a2 2 0 1 1-2.828-2.828" />
          <circle className="la-radio-off__fx-whole" cx="12" cy="12" r="2" />
        </g>
      </g>
      <path className="la-radio-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default RadioOffIcon
