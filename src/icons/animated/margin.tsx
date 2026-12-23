import type { SVGProps } from 'react'

export interface MarginIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The four margins push in turn, top, right, bottom, left like the CSS shorthand, and pass the box round the middle before it settles in the centre.
const css = `
.la-margin:hover .la-margin__top, .la-margin.la-on .la-margin__top { animation: la-margin-top 1.2s linear both; }
.la-margin:hover .la-margin__right, .la-margin.la-on .la-margin__right { animation: la-margin-right 1.2s linear both; }
.la-margin:hover .la-margin__bottom, .la-margin.la-on .la-margin__bottom { animation: la-margin-bottom 1.2s linear both; }
.la-margin:hover .la-margin__left, .la-margin.la-on .la-margin__left { animation: la-margin-left 1.2s linear both; }
.la-margin:hover .la-margin__box, .la-margin.la-on .la-margin__box { animation: la-margin-box 1.2s linear both; }
@keyframes la-margin-top {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.4,0,.6,1); }
  16% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  34%, 40% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  52% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  66%, 100% { transform: none; }
}
@keyframes la-margin-right {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.4,0,.6,1); }
  34% { transform: translateX(-2.5px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  52%, 58% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  70% { transform: translateX(1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  84%, 100% { transform: none; }
}
@keyframes la-margin-bottom {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  22% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  36%, 38% { transform: none; animation-timing-function: cubic-bezier(.4,0,.6,1); }
  52% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  70%, 100% { transform: none; }
}
@keyframes la-margin-left {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  38% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  52%, 54% { transform: none; animation-timing-function: cubic-bezier(.4,0,.6,1); }
  68% { transform: translateX(2.5px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  86%, 100% { transform: none; }
}
@keyframes la-margin-box {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  22% { transform: translate(0px, 3px); }
  30% { transform: translate(-2.1px, 2.1px); }
  38% { transform: translate(-3px, 0px); }
  46% { transform: translate(-2.1px, -2.1px); }
  54% { transform: translate(0px, -3px); }
  62% { transform: translate(2.1px, -2.1px); }
  70% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-margin .la-margin__top, .la-margin .la-margin__right, .la-margin .la-margin__bottom, .la-margin .la-margin__left, .la-margin .la-margin__box { animation: none !important; } }
`

export function MarginIcon({ size = 24, animate, className, ...props }: MarginIconProps) {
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
      className={`la-margin${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin__box" x="9" y="9" width="6" height="6" rx="1" />
      <path className="la-margin__right" d="M21 6v12" />
      <path className="la-margin__left" d="M3 6v12" />
      <path className="la-margin__bottom" d="M6 21h12" />
      <path className="la-margin__top" d="M6 3h12" />
    </svg>
  )
}

export default MarginIcon
