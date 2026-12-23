import type { SVGProps } from 'react'

export interface TextAlignCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The lines are knocked out of centre, one to each side, swing past the middle to the other side and lock centred, one after
// another from top to bottom.
const css = `
.la-text-align-center:hover .la-text-align-center__top, .la-text-align-center.la-on .la-text-align-center__top { animation: la-text-align-center-top .9s both; }
.la-text-align-center:hover .la-text-align-center__mid, .la-text-align-center.la-on .la-text-align-center__mid { animation: la-text-align-center-mid .9s 50ms both; }
.la-text-align-center:hover .la-text-align-center__low, .la-text-align-center.la-on .la-text-align-center__low { animation: la-text-align-center-low .9s 100ms both; }
@keyframes la-text-align-center-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 36% { transform: translateX(-1.9px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60% { transform: translateX(1.9px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-text-align-center-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 36% { transform: translateX(-5.9px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60% { transform: translateX(5px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-text-align-center-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 36% { transform: translateX(3.9px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60% { transform: translateX(-3.9px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-center .la-text-align-center__top, .la-text-align-center .la-text-align-center__mid, .la-text-align-center .la-text-align-center__low { animation: none !important; } }
`

export function TextAlignCenterIcon({ size = 24, animate, className, ...props }: TextAlignCenterIconProps) {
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
      className={`la-text-align-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-center__top" d="M21 5H3" />
      <path className="la-text-align-center__mid" d="M17 12H7" />
      <path className="la-text-align-center__low" d="M19 19H5" />
    </svg>
  )
}

export default TextAlignCenterIcon
