import type { SVGProps } from 'react'

export interface WheatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A gust strips the ear: every grain comes loose, turns solid and streams away up both sides of the stalk and off its tip,
// leaving it bare; then new grains sprout pair by pair from the bottom up, ripe and solid, and lighten to their outlines.
const css = `
.la-wheat .la-wheat__fx-grain-l1, .la-wheat .la-wheat__fx-grain-r1 { opacity: 0; transform-box: view-box; transform-origin: 5px 19px; }
.la-wheat .la-wheat__fx-grain-l2, .la-wheat .la-wheat__fx-grain-r2 { opacity: 0; transform-box: view-box; transform-origin: 9px 15px; }
.la-wheat .la-wheat__fx-grain-l3, .la-wheat .la-wheat__fx-grain-r3 { opacity: 0; transform-box: view-box; transform-origin: 13px 11px; }
.la-wheat .la-wheat__fx-grain-top { opacity: 0; transform-box: view-box; transform-origin: 16px 8px; }
.la-wheat:hover .la-wheat__fx-grain-l1, .la-wheat.la-on .la-wheat__fx-grain-l1 { animation: la-wheat-fx-grain-l1 1.2s both; }
.la-wheat:hover .la-wheat__fx-grain-r1, .la-wheat.la-on .la-wheat__fx-grain-r1 { animation: la-wheat-fx-grain-r1 1.2s both; }
.la-wheat:hover .la-wheat__fx-grain-l2, .la-wheat.la-on .la-wheat__fx-grain-l2 { animation: la-wheat-fx-grain-l2 1.2s both; }
.la-wheat:hover .la-wheat__fx-grain-r2, .la-wheat.la-on .la-wheat__fx-grain-r2 { animation: la-wheat-fx-grain-r2 1.2s both; }
.la-wheat:hover .la-wheat__fx-grain-l3, .la-wheat.la-on .la-wheat__fx-grain-l3 { animation: la-wheat-fx-grain-l3 1.2s both; }
.la-wheat:hover .la-wheat__fx-grain-r3, .la-wheat.la-on .la-wheat__fx-grain-r3 { animation: la-wheat-fx-grain-r3 1.2s both; }
.la-wheat:hover .la-wheat__fx-grain-top, .la-wheat.la-on .la-wheat__fx-grain-top { animation: la-wheat-fx-grain-top 1.2s both; }
.la-wheat:hover .la-wheat__ear, .la-wheat.la-on .la-wheat__ear { animation: la-wheat-ear 1.2s both; }
@keyframes la-wheat-fx-grain-l1 {
  0% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  9.29% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0.57px, -0.57px); animation-timing-function: linear; }
  14.57% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(1.85px, -1.85px); animation-timing-function: linear; }
  19.86% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(3.69px, -3.69px); animation-timing-function: linear; }
  25.15% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(6.02px, -6.02px); animation-timing-function: linear; }
  30.44% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(8.8px, -9.44px) scale(0.84); animation-timing-function: linear; }
  35.72% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(12px, -15.2px) scale(0.2); animation-timing-function: steps(1, end); }
  35.82% { fill: currentColor; stroke-width: .6; opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  42% { fill: currentColor; stroke-width: .6; opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { fill: currentColor; stroke-width: .6; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80% { fill: none; stroke-width: 2; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { fill: none; stroke-width: 2; opacity: 0; transform: none; }
}
@keyframes la-wheat-fx-grain-r1 {
  0% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  9.29% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0.57px, -0.57px); animation-timing-function: linear; }
  14.57% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(1.85px, -1.85px); animation-timing-function: linear; }
  19.86% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(3.69px, -3.69px); animation-timing-function: linear; }
  25.15% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(6.02px, -6.02px); animation-timing-function: linear; }
  30.44% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(9.44px, -8.8px) scale(0.84); animation-timing-function: linear; }
  35.72% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(15.2px, -12px) scale(0.2); animation-timing-function: steps(1, end); }
  35.82% { fill: currentColor; stroke-width: .6; opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  42% { fill: currentColor; stroke-width: .6; opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { fill: currentColor; stroke-width: .6; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80% { fill: none; stroke-width: 2; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { fill: none; stroke-width: 2; opacity: 0; transform: none; }
}
@keyframes la-wheat-fx-grain-l2 {
  0% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  8.17% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0.38px, -0.38px); animation-timing-function: linear; }
  12.33% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(1.24px, -1.24px); animation-timing-function: linear; }
  16.5% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(2.46px, -2.46px); animation-timing-function: linear; }
  20.66% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(4.02px, -4.03px) scale(1); animation-timing-function: linear; }
  24.83% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(5.87px, -7.36px) scale(0.63); animation-timing-function: linear; }
  28.99% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(8px, -11.2px) scale(0.2); animation-timing-function: steps(1, end); }
  29.09% { fill: currentColor; stroke-width: .6; opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  49% { fill: currentColor; stroke-width: .6; opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { fill: currentColor; stroke-width: .6; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83% { fill: none; stroke-width: 2; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { fill: none; stroke-width: 2; opacity: 0; transform: none; }
}
@keyframes la-wheat-fx-grain-r2 {
  0% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  8.17% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0.38px, -0.38px); animation-timing-function: linear; }
  12.33% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(1.24px, -1.24px); animation-timing-function: linear; }
  16.5% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(2.46px, -2.46px); animation-timing-function: linear; }
  20.66% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(4.03px, -4.02px) scale(1); animation-timing-function: linear; }
  24.83% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(7.36px, -5.87px) scale(0.63); animation-timing-function: linear; }
  28.99% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(11.2px, -8px) scale(0.2); animation-timing-function: steps(1, end); }
  29.09% { fill: currentColor; stroke-width: .6; opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  49% { fill: currentColor; stroke-width: .6; opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { fill: currentColor; stroke-width: .6; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83% { fill: none; stroke-width: 2; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { fill: none; stroke-width: 2; opacity: 0; transform: none; }
}
@keyframes la-wheat-fx-grain-l3 {
  0% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  6.77% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0.19px, -0.19px); animation-timing-function: linear; }
  9.54% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0.62px, -0.81px) scale(0.95); animation-timing-function: linear; }
  12.31% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(1.23px, -2.22px) scale(0.75); animation-timing-function: linear; }
  15.08% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(2.01px, -3.61px) scale(0.6); animation-timing-function: linear; }
  17.85% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(2.93px, -5.28px) scale(0.41); animation-timing-function: linear; }
  20.62% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(4px, -7.2px) scale(0.2); animation-timing-function: steps(1, end); }
  20.72% { fill: currentColor; stroke-width: .6; opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  56% { fill: currentColor; stroke-width: .6; opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { fill: currentColor; stroke-width: .6; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  86% { fill: none; stroke-width: 2; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { fill: none; stroke-width: 2; opacity: 0; transform: none; }
}
@keyframes la-wheat-fx-grain-r3 {
  0% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  6.77% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0.19px, -0.19px); animation-timing-function: linear; }
  9.54% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0.81px, -0.62px) scale(0.95); animation-timing-function: linear; }
  12.31% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(2.22px, -1.23px) scale(0.75); animation-timing-function: linear; }
  15.08% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(3.61px, -2.01px) scale(0.6); animation-timing-function: linear; }
  17.85% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(5.28px, -2.93px) scale(0.41); animation-timing-function: linear; }
  20.62% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(7.2px, -4px) scale(0.2); animation-timing-function: steps(1, end); }
  20.72% { fill: currentColor; stroke-width: .6; opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  56% { fill: currentColor; stroke-width: .6; opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { fill: currentColor; stroke-width: .6; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  86% { fill: none; stroke-width: 2; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { fill: none; stroke-width: 2; opacity: 0; transform: none; }
}
@keyframes la-wheat-fx-grain-top {
  0% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  8.09% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(1.14px, -1.14px) scale(0.74); animation-timing-function: linear; }
  12.19% { fill: currentColor; stroke-width: .6; opacity: 1; transform: translate(3.6px, -3.6px) scale(0.2); animation-timing-function: steps(1, end); }
  12.29% { fill: currentColor; stroke-width: .6; opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  63% { fill: currentColor; stroke-width: .6; opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76% { fill: currentColor; stroke-width: .6; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  89% { fill: none; stroke-width: 2; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93% { fill: none; stroke-width: 2; opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { fill: none; stroke-width: 2; opacity: 0; transform: none; }
}
@keyframes la-wheat-ear {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  92% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-wheat .la-wheat__fx-grain-l1, .la-wheat .la-wheat__fx-grain-r1, .la-wheat .la-wheat__fx-grain-l2, .la-wheat .la-wheat__fx-grain-r2, .la-wheat .la-wheat__fx-grain-l3, .la-wheat .la-wheat__fx-grain-r3, .la-wheat .la-wheat__fx-grain-top, .la-wheat .la-wheat__ear { animation: none !important; } }
`

export function WheatIcon({ size = 24, animate, className, ...props }: WheatIconProps) {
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
      className={`la-wheat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 22 16 8" />
      <g className="la-wheat__ear">
        <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
        <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
        <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
        <path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
        <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
        <path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
        <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
      </g>
      <path className="la-wheat__fx-grain-l1" d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
      <path className="la-wheat__fx-grain-r1" d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
      <path className="la-wheat__fx-grain-l2" d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
      <path className="la-wheat__fx-grain-r2" d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
      <path className="la-wheat__fx-grain-l3" d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
      <path className="la-wheat__fx-grain-r3" d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
      <path className="la-wheat__fx-grain-top" d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
    </svg>
  )
}

export default WheatIcon
