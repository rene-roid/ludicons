import type { SVGProps } from 'react'

export interface TriangleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Warning: the sign is heaved up onto its right corner like triangle, teeters, and slams back down, and the slam makes
// the exclamation mark jump to attention: the stem is thrown up first, the dot after it, and both drop back into place.
const css = `
.la-triangle-exclamation-point .la-triangle-exclamation-point__sign { transform-box: view-box; transform-origin: 20px 19px; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__ground, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__ground { animation: la-triangle-exclamation-point-thud 1.05s both; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__sign, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__sign { animation: la-triangle-exclamation-point-tip 1.05s both; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__stem, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__stem { animation: la-triangle-exclamation-point-jump-stem 1.05s both; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__dot, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__dot { animation: la-triangle-exclamation-point-jump-dot 1.05s both; }
@keyframes la-triangle-exclamation-point-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  38% { transform: rotate(26deg); animation-timing-function: ease-in-out; }
  52% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { transform: none; }
}
@keyframes la-triangle-exclamation-point-thud {
  0%, 69.9% { transform: none; animation-timing-function: steps(1, end); }
  70%, 76% { transform: translateY(1px); animation-timing-function: ease-out; }
  90%, 100% { transform: none; }
}
@keyframes la-triangle-exclamation-point-jump-stem {
  0%, 70% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  78%, 84% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  94%, 100% { transform: none; }
}
@keyframes la-triangle-exclamation-point-jump-dot {
  0%, 71% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  79%, 85% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-exclamation-point .la-triangle-exclamation-point__ground, .la-triangle-exclamation-point .la-triangle-exclamation-point__sign, .la-triangle-exclamation-point .la-triangle-exclamation-point__stem, .la-triangle-exclamation-point .la-triangle-exclamation-point__dot { animation: none !important; } }
`

export function TriangleExclamationPointIcon({ size = 24, animate, className, ...props }: TriangleExclamationPointIconProps) {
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
      className={`la-triangle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-triangle-exclamation-point__ground">
        <g className="la-triangle-exclamation-point__sign">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
          <path className="la-triangle-exclamation-point__stem" d="M12 9v4" />
          <path className="la-triangle-exclamation-point__dot" d="M12 17h.01" />
        </g>
      </g>
    </svg>
  )
}

export default TriangleExclamationPointIcon
