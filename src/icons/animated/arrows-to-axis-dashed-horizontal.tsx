import { type SVGProps } from 'react'

export interface ArrowsToAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heat sealer: the arrows clamp down on the dashed axis and hold, the dashes stretch until the gaps close into one solid seam, then the arrows lift off and the dashes spring back apart.
const css = `
.la-arrows-to-axis-dashed-horizontal__arrow-a { transform-box: fill-box; transform-origin: 50% 100%; }
.la-arrows-to-axis-dashed-horizontal__arrow-b { transform-box: fill-box; transform-origin: 50% 0%; }
.la-arrows-to-axis-dashed-horizontal__dash-o1 { transform-box: fill-box; transform-origin: 0% 50%; }
.la-arrows-to-axis-dashed-horizontal__dash-o2 { transform-box: fill-box; transform-origin: 100% 50%; }
.la-arrows-to-axis-dashed-horizontal__dash-i1, .la-arrows-to-axis-dashed-horizontal__dash-i2 { transform-box: fill-box; transform-origin: center; }
.la-arrows-to-axis-dashed-horizontal:hover .la-arrows-to-axis-dashed-horizontal__arrow-a, .la-arrows-to-axis-dashed-horizontal.la-on .la-arrows-to-axis-dashed-horizontal__arrow-a { animation: la-arrows-to-axis-dashed-horizontal-press-a 1.15s both; }
.la-arrows-to-axis-dashed-horizontal:hover .la-arrows-to-axis-dashed-horizontal__arrow-b, .la-arrows-to-axis-dashed-horizontal.la-on .la-arrows-to-axis-dashed-horizontal__arrow-b { animation: la-arrows-to-axis-dashed-horizontal-press-b 1.15s both; }
.la-arrows-to-axis-dashed-horizontal:hover .la-arrows-to-axis-dashed-horizontal__dash-i1, .la-arrows-to-axis-dashed-horizontal.la-on .la-arrows-to-axis-dashed-horizontal__dash-i1, .la-arrows-to-axis-dashed-horizontal:hover .la-arrows-to-axis-dashed-horizontal__dash-i2, .la-arrows-to-axis-dashed-horizontal.la-on .la-arrows-to-axis-dashed-horizontal__dash-i2 { animation: la-arrows-to-axis-dashed-horizontal-seal-inner 1.15s both; }
.la-arrows-to-axis-dashed-horizontal:hover .la-arrows-to-axis-dashed-horizontal__dash-o1, .la-arrows-to-axis-dashed-horizontal.la-on .la-arrows-to-axis-dashed-horizontal__dash-o1, .la-arrows-to-axis-dashed-horizontal:hover .la-arrows-to-axis-dashed-horizontal__dash-o2, .la-arrows-to-axis-dashed-horizontal.la-on .la-arrows-to-axis-dashed-horizontal__dash-o2 { animation: la-arrows-to-axis-dashed-horizontal-seal-outer 1.15s .04s both; }
@keyframes la-arrows-to-axis-dashed-horizontal-press-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26% { transform: translateY(2px) scale(1.1, 0.85); animation-timing-function: ease-out; }
  32% { transform: translateY(1.7px) scale(1.04, 0.92); animation-timing-function: ease-in-out; }
  42% { transform: translateY(1.9px) scale(1.07, 0.88); animation-timing-function: ease-in-out; }
  54% { transform: translateY(1.7px) scale(1.04, 0.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translateY(-0.6px) scale(0.98, 1.03); animation-timing-function: ease-in-out; }
  74% { transform: translateY(0.3px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-dashed-horizontal-press-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26% { transform: translateY(-2px) scale(1.1, 0.85); animation-timing-function: ease-out; }
  32% { transform: translateY(-1.7px) scale(1.04, 0.92); animation-timing-function: ease-in-out; }
  42% { transform: translateY(-1.9px) scale(1.07, 0.88); animation-timing-function: ease-in-out; }
  54% { transform: translateY(-1.7px) scale(1.04, 0.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translateY(0.6px) scale(0.98, 1.03); animation-timing-function: ease-in-out; }
  74% { transform: translateY(-0.3px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-dashed-horizontal-seal-inner {
  0%, 26% { transform: none; animation-timing-function: ease-out; }
  38%, 54% { transform: scaleX(2.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61% { transform: scaleX(0.85); animation-timing-function: ease-in-out; }
  70% { transform: scaleX(1.08); animation-timing-function: ease-in-out; }
  79% { transform: scaleX(0.97); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-dashed-horizontal-seal-outer {
  0%, 26% { transform: none; animation-timing-function: ease-out; }
  38%, 54% { transform: scaleX(1.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61% { transform: scaleX(0.85); animation-timing-function: ease-in-out; }
  70% { transform: scaleX(1.08); animation-timing-function: ease-in-out; }
  79% { transform: scaleX(0.97); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-to-axis-dashed-horizontal .la-arrows-to-axis-dashed-horizontal__arrow-a, .la-arrows-to-axis-dashed-horizontal .la-arrows-to-axis-dashed-horizontal__arrow-b, .la-arrows-to-axis-dashed-horizontal .la-arrows-to-axis-dashed-horizontal__dash-i1, .la-arrows-to-axis-dashed-horizontal .la-arrows-to-axis-dashed-horizontal__dash-i2, .la-arrows-to-axis-dashed-horizontal .la-arrows-to-axis-dashed-horizontal__dash-o1, .la-arrows-to-axis-dashed-horizontal .la-arrows-to-axis-dashed-horizontal__dash-o2 { animation: none !important; } }
`

export function ArrowsToAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: ArrowsToAxisDashedHorizontalIconProps) {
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
      className={`la-arrows-to-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-to-axis-dashed-horizontal__dash-o1" d="M4 12H2" />
      <path className="la-arrows-to-axis-dashed-horizontal__dash-i1" d="M10 12H8" />
      <path className="la-arrows-to-axis-dashed-horizontal__dash-i2" d="M16 12h-2" />
      <path className="la-arrows-to-axis-dashed-horizontal__dash-o2" d="M22 12h-2" />
      <g className="la-arrows-to-axis-dashed-horizontal__arrow la-arrows-to-axis-dashed-horizontal__arrow-a">
        <path d="M12 8V2" />
        <path d="m15 5-3 3-3-3" />
      </g>
      <g className="la-arrows-to-axis-dashed-horizontal__arrow la-arrows-to-axis-dashed-horizontal__arrow-b">
        <path d="M12 22v-6" />
        <path d="m15 19-3-3-3 3" />
      </g>
    </svg>
  )
}

export default ArrowsToAxisDashedHorizontalIcon
