import { type SVGProps } from 'react'

export interface ArrowsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A lit fuse: the dashes burn down from both ends toward the centre while the arrows tremble, then it blows: the arrows are blasted out into the edges, squash and rebound, and the fuse grows back from the middle.
const css = `
.la-arrows-from-axis-dashed-horizontal__arrow-a { transform-box: fill-box; transform-origin: 50% 0%; }
.la-arrows-from-axis-dashed-horizontal__arrow-b { transform-box: fill-box; transform-origin: 50% 100%; }
.la-arrows-from-axis-dashed-horizontal__dash-o1, .la-arrows-from-axis-dashed-horizontal__dash-i1 { transform-box: fill-box; transform-origin: 100% 50%; }
.la-arrows-from-axis-dashed-horizontal__dash-o2, .la-arrows-from-axis-dashed-horizontal__dash-i2 { transform-box: fill-box; transform-origin: 0% 50%; }
.la-arrows-from-axis-dashed-horizontal__fx-spark, .la-arrows-from-axis-dashed-horizontal__fx-spark-a, .la-arrows-from-axis-dashed-horizontal__fx-spark-b, .la-arrows-from-axis-dashed-horizontal__fx-boom { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__arrow-a, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__arrow-a { animation: la-arrows-from-axis-dashed-horizontal-blast-a 1.15s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__arrow-b, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__arrow-b { animation: la-arrows-from-axis-dashed-horizontal-blast-b 1.15s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__dash-o1, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__dash-o1, .la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__dash-o2, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__dash-o2 { animation: la-arrows-from-axis-dashed-horizontal-burn-outer 1.15s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__dash-i1, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__dash-i1, .la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__dash-i2, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__dash-i2 { animation: la-arrows-from-axis-dashed-horizontal-burn-inner 1.15s both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__fx-spark-a, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__fx-spark-a { animation: la-arrows-from-axis-dashed-horizontal-spark-a 1.15s linear both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__fx-spark-b, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__fx-spark-b { animation: la-arrows-from-axis-dashed-horizontal-spark-b 1.15s linear both; }
.la-arrows-from-axis-dashed-horizontal:hover .la-arrows-from-axis-dashed-horizontal__fx-boom, .la-arrows-from-axis-dashed-horizontal.la-on .la-arrows-from-axis-dashed-horizontal__fx-boom { animation: la-arrows-from-axis-dashed-horizontal-boom 1.15s ease-out both; }
@keyframes la-arrows-from-axis-dashed-horizontal-blast-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translateY(0.35px); animation-timing-function: ease-in-out; }
  12% { transform: translateY(-0.25px); animation-timing-function: ease-in-out; }
  16% { transform: translateY(0.35px); animation-timing-function: ease-in-out; }
  20% { transform: translateY(-0.25px); animation-timing-function: ease-in-out; }
  24% { transform: translateY(0.35px); animation-timing-function: ease-in-out; }
  28% { transform: translateY(-0.25px); animation-timing-function: ease-in-out; }
  32% { transform: translateY(0.4px); animation-timing-function: ease-in-out; }
  36% { transform: translateY(0.7px); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  39% { transform: translateY(0.1px) scale(0.88, 1.22); animation-timing-function: linear; }
  43% { transform: translateY(-0.8px) scale(1.16, 0.72); animation-timing-function: ease-out; }
  55% { transform: translateY(1px) scale(0.97, 1.05); animation-timing-function: ease-in-out; }
  64% { transform: translateY(-0.4px) scale(1.02, 0.95); animation-timing-function: ease-in-out; }
  73% { transform: translateY(0.3px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-blast-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translateY(-0.35px); animation-timing-function: ease-in-out; }
  12% { transform: translateY(0.25px); animation-timing-function: ease-in-out; }
  16% { transform: translateY(-0.35px); animation-timing-function: ease-in-out; }
  20% { transform: translateY(0.25px); animation-timing-function: ease-in-out; }
  24% { transform: translateY(-0.35px); animation-timing-function: ease-in-out; }
  28% { transform: translateY(0.25px); animation-timing-function: ease-in-out; }
  32% { transform: translateY(-0.4px); animation-timing-function: ease-in-out; }
  36% { transform: translateY(-0.7px); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  39% { transform: translateY(-0.1px) scale(0.88, 1.22); animation-timing-function: linear; }
  43% { transform: translateY(0.8px) scale(1.16, 0.72); animation-timing-function: ease-out; }
  55% { transform: translateY(-1px) scale(0.97, 1.05); animation-timing-function: ease-in-out; }
  64% { transform: translateY(0.4px) scale(1.02, 0.95); animation-timing-function: ease-in-out; }
  73% { transform: translateY(-0.3px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-burn-outer {
  0%, 4% { transform: none; animation-timing-function: linear; }
  16%, 46% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: scaleX(1.25); animation-timing-function: ease-in-out; }
  68% { transform: scaleX(0.93); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-burn-inner {
  0%, 18% { transform: none; animation-timing-function: linear; }
  32%, 40% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: scaleX(1.25); animation-timing-function: ease-in-out; }
  60% { transform: scaleX(0.93); animation-timing-function: ease-in-out; }
  68%, 100% { transform: none; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-spark-a {
  0%, 4% { transform: scale(0.85); opacity: 0; }
  5% { transform: scale(1.25); opacity: 1; }
  16% { transform: translate(2px, 0px) scale(0.85); opacity: 1; }
  18% { transform: translate(6px, 0px) scale(1.25); opacity: 1; }
  32% { transform: translate(8px, 0px) scale(0.85); opacity: 1; }
  35% { transform: translate(7.2px, 0px) scale(1.25); opacity: 1; }
  37%, 100% { transform: translate(7.2px, 0px) scale(0.85); opacity: 0; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-spark-b {
  0%, 4% { transform: scale(0.85); opacity: 0; }
  5% { transform: scale(1.25); opacity: 1; }
  16% { transform: translate(-2px, 0px) scale(0.85); opacity: 1; }
  18% { transform: translate(-6px, 0px) scale(1.25); opacity: 1; }
  32% { transform: translate(-8px, 0px) scale(0.85); opacity: 1; }
  35% { transform: translate(-7.2px, 0px) scale(1.25); opacity: 1; }
  37%, 100% { transform: translate(-7.2px, 0px) scale(0.85); opacity: 0; }
}
@keyframes la-arrows-from-axis-dashed-horizontal-boom {
  0%, 34% { transform: scale(.3); opacity: 0; }
  37% { transform: scale(.5); opacity: 1; }
  56%, 100% { transform: scale(1.3); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__arrow-a, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__arrow-b, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__dash-i1, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__dash-i2, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__dash-o1, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__dash-o2, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__fx-boom, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__fx-spark-a, .la-arrows-from-axis-dashed-horizontal .la-arrows-from-axis-dashed-horizontal__fx-spark-b { animation: none !important; } }
`

export function ArrowsFromAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: ArrowsFromAxisDashedHorizontalIconProps) {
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
      className={`la-arrows-from-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-arrows-from-axis-dashed-horizontal__fx-spark la-arrows-from-axis-dashed-horizontal__fx-spark-a" cx="2" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle className="la-arrows-from-axis-dashed-horizontal__fx-spark la-arrows-from-axis-dashed-horizontal__fx-spark-b" cx="22" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle className="la-arrows-from-axis-dashed-horizontal__fx-boom" cx="12" cy="12" r="1.5" strokeWidth={1.5} />
      <path className="la-arrows-from-axis-dashed-horizontal__dash-o1" d="M4 12H2" />
      <path className="la-arrows-from-axis-dashed-horizontal__dash-i1" d="M10 12H8" />
      <path className="la-arrows-from-axis-dashed-horizontal__dash-i2" d="M16 12h-2" />
      <path className="la-arrows-from-axis-dashed-horizontal__dash-o2" d="M22 12h-2" />
      <g className="la-arrows-from-axis-dashed-horizontal__arrow la-arrows-from-axis-dashed-horizontal__arrow-a">
        <path d="M12 2v6" />
        <path d="m9 5 3-3 3 3" />
      </g>
      <g className="la-arrows-from-axis-dashed-horizontal__arrow la-arrows-from-axis-dashed-horizontal__arrow-b">
        <path d="M12 16v6" />
        <path d="m9 19 3 3 3-3" />
      </g>
    </svg>
  )
}

export default ArrowsFromAxisDashedHorizontalIcon
