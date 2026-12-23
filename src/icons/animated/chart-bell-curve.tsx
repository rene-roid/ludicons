import type { SVGProps } from 'react'

export interface ChartBellCurveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Galton board: the curve lies flat, balls drop onto it one after another, most of them in the middle, and with every one that
// lands the pile grows until it is a bell.
// The curve is swapped for short stand-in segments, turned and dashed to length, so the stroke keeps its width; the right half
// is the left half mirrored.
const css = `
.la-chart-bell-curve .la-chart-bell-curve__fx-s0, .la-chart-bell-curve .la-chart-bell-curve__fx-s1, .la-chart-bell-curve .la-chart-bell-curve__fx-s2, .la-chart-bell-curve .la-chart-bell-curve__fx-s3, .la-chart-bell-curve .la-chart-bell-curve__fx-s4, .la-chart-bell-curve .la-chart-bell-curve__fx-s5, .la-chart-bell-curve .la-chart-bell-curve__fx-s6, .la-chart-bell-curve .la-chart-bell-curve__fx-s7, .la-chart-bell-curve .la-chart-bell-curve__fx-s8, .la-chart-bell-curve .la-chart-bell-curve__fx-b0, .la-chart-bell-curve .la-chart-bell-curve__fx-b1, .la-chart-bell-curve .la-chart-bell-curve__fx-b2, .la-chart-bell-curve .la-chart-bell-curve__fx-b3 { opacity: 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s0 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s1 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s2 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s3 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s4 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s5 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s6 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s7 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-s8 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-b0 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-b1 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-b2 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve .la-chart-bell-curve__fx-b3 { transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve:hover .la-chart-bell-curve__real, .la-chart-bell-curve.la-on .la-chart-bell-curve__real { animation: la-chart-bell-curve-hide 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s0, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s0 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s0 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s1, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s1 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s1 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s2, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s2 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s2 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s3, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s3 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s3 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s4, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s4 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s4 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s5, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s5 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s5 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s6, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s6 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s6 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s7, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s7 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s7 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s8, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s8 { animation: la-chart-bell-curve-seg 1.3s both, la-chart-bell-curve-s8 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-b0, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-b0 { animation: la-chart-bell-curve-b-on0 1.3s both, la-chart-bell-curve-drop-0 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-b1, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-b1 { animation: la-chart-bell-curve-b-on1 1.3s both, la-chart-bell-curve-drop-1 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-b2, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-b2 { animation: la-chart-bell-curve-b-on2 1.3s both, la-chart-bell-curve-drop-2 1.3s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-b3, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-b3 { animation: la-chart-bell-curve-b-on3 1.3s both, la-chart-bell-curve-drop-3 1.3s both; }
@keyframes la-chart-bell-curve-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  98% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-chart-bell-curve-seg {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  98% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-chart-bell-curve-s0 {
  0% { transform: translate(7px, 16px) rotate(-23.8deg); stroke-dasharray: 1.36 40; }
  2% { transform: translate(7px, 16px) rotate(-22.6deg); stroke-dasharray: 1.35 40; }
  4% { transform: translate(7px, 16px) rotate(-19deg); stroke-dasharray: 1.32 40; }
  6% { transform: translate(7px, 16px) rotate(-12.5deg); stroke-dasharray: 1.28 40; }
  8% { transform: translate(7px, 16px) rotate(-5.6deg); stroke-dasharray: 1.25 40; }
  10% { transform: translate(7px, 16px) rotate(-1.4deg); stroke-dasharray: 1.25 40; }
  12% { transform: translate(7px, 16px) rotate(0deg); stroke-dasharray: 1.25 40; }
  29% { transform: translate(7px, 16px) rotate(0deg); stroke-dasharray: 1.25 40; }
  30% { transform: translate(7px, 16px) rotate(-1.4deg); stroke-dasharray: 1.25 40; }
  32% { transform: translate(7px, 16px) rotate(-3.6deg); stroke-dasharray: 1.25 40; }
  34% { transform: translate(7px, 16px) rotate(-5deg); stroke-dasharray: 1.25 40; }
  36% { transform: translate(7px, 16px) rotate(-5.9deg); stroke-dasharray: 1.25 40; }
  38% { transform: translate(7px, 16px) rotate(-6.4deg); stroke-dasharray: 1.26 40; }
  40% { transform: translate(7px, 16px) rotate(-6.5deg); stroke-dasharray: 1.26 40; }
  42% { transform: translate(7px, 16px) rotate(-6.6deg); stroke-dasharray: 1.26 40; }
  45% { transform: translate(7px, 16px) rotate(-6.6deg); stroke-dasharray: 1.26 40; }
  46% { transform: translate(7px, 16px) rotate(-7.9deg); stroke-dasharray: 1.26 40; }
  48% { transform: translate(7px, 16px) rotate(-10.1deg); stroke-dasharray: 1.27 40; }
  50% { transform: translate(7px, 16px) rotate(-11.5deg); stroke-dasharray: 1.27 40; }
  52% { transform: translate(7px, 16px) rotate(-12.3deg); stroke-dasharray: 1.28 40; }
  54% { transform: translate(7px, 16px) rotate(-12.8deg); stroke-dasharray: 1.28 40; }
  56% { transform: translate(7px, 16px) rotate(-12.9deg); stroke-dasharray: 1.28 40; }
  61% { transform: translate(7px, 16px) rotate(-12.9deg); stroke-dasharray: 1.28 40; }
  62% { transform: translate(7px, 16px) rotate(-14.2deg); stroke-dasharray: 1.29 40; }
  64% { transform: translate(7px, 16px) rotate(-16.2deg); stroke-dasharray: 1.3 40; }
  66% { transform: translate(7px, 16px) rotate(-17.5deg); stroke-dasharray: 1.31 40; }
  68% { transform: translate(7px, 16px) rotate(-18.2deg); stroke-dasharray: 1.31 40; }
  70% { transform: translate(7px, 16px) rotate(-18.6deg); stroke-dasharray: 1.32 40; }
  72% { transform: translate(7px, 16px) rotate(-18.8deg); stroke-dasharray: 1.32 40; }
  77% { transform: translate(7px, 16px) rotate(-18.8deg); stroke-dasharray: 1.32 40; }
  78% { transform: translate(7px, 16px) rotate(-19.9deg); stroke-dasharray: 1.33 40; }
  80% { transform: translate(7px, 16px) rotate(-21.6deg); stroke-dasharray: 1.34 40; }
  82% { transform: translate(7px, 16px) rotate(-22.7deg); stroke-dasharray: 1.35 40; }
  84% { transform: translate(7px, 16px) rotate(-23.4deg); stroke-dasharray: 1.36 40; }
  86% { transform: translate(7px, 16px) rotate(-23.7deg); stroke-dasharray: 1.36 40; }
  88% { transform: translate(7px, 16px) rotate(-23.8deg); stroke-dasharray: 1.36 40; }
  100% { transform: translate(7px, 16px) rotate(-23.8deg); stroke-dasharray: 1.36 40; }
}
@keyframes la-chart-bell-curve-s1 {
  0% { transform: translate(8.25px, 15.45px) rotate(-57.3deg); stroke-dasharray: 1.37 40; }
  2% { transform: translate(8.25px, 15.48px) rotate(-55.8deg); stroke-dasharray: 1.32 40; }
  4% { transform: translate(8.25px, 15.57px) rotate(-50.5deg); stroke-dasharray: 1.16 40; }
  6% { transform: translate(8.25px, 15.72px) rotate(-37.9deg); stroke-dasharray: 0.94 40; }
  8% { transform: translate(8.25px, 15.88px) rotate(-19.1deg); stroke-dasharray: 0.78 40; }
  10% { transform: translate(8.25px, 15.97px) rotate(-4.9deg); stroke-dasharray: 0.74 40; }
  12% { transform: translate(8.25px, 16px) rotate(0deg); stroke-dasharray: 0.74 40; }
  29% { transform: translate(8.25px, 16px) rotate(0deg); stroke-dasharray: 0.74 40; }
  30% { transform: translate(8.25px, 15.97px) rotate(-4.9deg); stroke-dasharray: 0.74 40; }
  32% { transform: translate(8.25px, 15.92px) rotate(-12.4deg); stroke-dasharray: 0.76 40; }
  34% { transform: translate(8.25px, 15.89px) rotate(-17.3deg); stroke-dasharray: 0.78 40; }
  36% { transform: translate(8.25px, 15.87px) rotate(-20.1deg); stroke-dasharray: 0.79 40; }
  38% { transform: translate(8.25px, 15.86px) rotate(-21.5deg); stroke-dasharray: 0.8 40; }
  40% { transform: translate(8.25px, 15.86px) rotate(-22deg); stroke-dasharray: 0.8 40; }
  42% { transform: translate(8.25px, 15.86px) rotate(-22.1deg); stroke-dasharray: 0.8 40; }
  45% { transform: translate(8.25px, 15.86px) rotate(-22.1deg); stroke-dasharray: 0.8 40; }
  46% { transform: translate(8.25px, 15.83px) rotate(-26.2deg); stroke-dasharray: 0.83 40; }
  48% { transform: translate(8.25px, 15.78px) rotate(-32deg); stroke-dasharray: 0.87 40; }
  50% { transform: translate(8.25px, 15.75px) rotate(-35.6deg); stroke-dasharray: 0.91 40; }
  52% { transform: translate(8.25px, 15.73px) rotate(-37.6deg); stroke-dasharray: 0.93 40; }
  54% { transform: translate(8.25px, 15.72px) rotate(-38.6deg); stroke-dasharray: 0.95 40; }
  56% { transform: translate(8.25px, 15.71px) rotate(-39deg); stroke-dasharray: 0.95 40; }
  61% { transform: translate(8.25px, 15.71px) rotate(-39deg); stroke-dasharray: 0.95 40; }
  62% { transform: translate(8.25px, 15.68px) rotate(-41.8deg); stroke-dasharray: 0.99 40; }
  64% { transform: translate(8.25px, 15.64px) rotate(-45.6deg); stroke-dasharray: 1.06 40; }
  66% { transform: translate(8.25px, 15.61px) rotate(-48deg); stroke-dasharray: 1.11 40; }
  68% { transform: translate(8.25px, 15.59px) rotate(-49.3deg); stroke-dasharray: 1.14 40; }
  70% { transform: translate(8.25px, 15.58px) rotate(-49.9deg); stroke-dasharray: 1.15 40; }
  72% { transform: translate(8.25px, 15.58px) rotate(-50.2deg); stroke-dasharray: 1.16 40; }
  77% { transform: translate(8.25px, 15.58px) rotate(-50.2deg); stroke-dasharray: 1.16 40; }
  78% { transform: translate(8.25px, 15.55px) rotate(-51.9deg); stroke-dasharray: 1.2 40; }
  80% { transform: translate(8.25px, 15.51px) rotate(-54.4deg); stroke-dasharray: 1.27 40; }
  82% { transform: translate(8.25px, 15.48px) rotate(-55.9deg); stroke-dasharray: 1.32 40; }
  84% { transform: translate(8.25px, 15.46px) rotate(-56.7deg); stroke-dasharray: 1.35 40; }
  86% { transform: translate(8.25px, 15.45px) rotate(-57.1deg); stroke-dasharray: 1.36 40; }
  88% { transform: translate(8.25px, 15.45px) rotate(-57.3deg); stroke-dasharray: 1.37 40; }
  100% { transform: translate(8.25px, 15.45px) rotate(-57.3deg); stroke-dasharray: 1.37 40; }
}
@keyframes la-chart-bell-curve-s2 {
  0% { transform: translate(8.99px, 14.29px) rotate(-69.9deg); stroke-dasharray: 1.4 40; }
  2% { transform: translate(8.99px, 14.39px) rotate(-68.8deg); stroke-dasharray: 1.34 40; }
  4% { transform: translate(8.99px, 14.67px) rotate(-64.8deg); stroke-dasharray: 1.13 40; }
  6% { transform: translate(8.99px, 15.15px) rotate(-53.8deg); stroke-dasharray: 0.82 40; }
  8% { transform: translate(8.99px, 15.62px) rotate(-31.3deg); stroke-dasharray: 0.56 40; }
  10% { transform: translate(8.99px, 15.91px) rotate(-8.6deg); stroke-dasharray: 0.49 40; }
  12% { transform: translate(8.99px, 16px) rotate(0deg); stroke-dasharray: 0.48 40; }
  29% { transform: translate(8.99px, 16px) rotate(0deg); stroke-dasharray: 0.48 40; }
  30% { transform: translate(8.99px, 15.91px) rotate(-8.6deg); stroke-dasharray: 0.49 40; }
  32% { transform: translate(8.99px, 15.76px) rotate(-21.2deg); stroke-dasharray: 0.52 40; }
  34% { transform: translate(8.99px, 15.66px) rotate(-28.6deg); stroke-dasharray: 0.55 40; }
  36% { transform: translate(8.99px, 15.6px) rotate(-32.6deg); stroke-dasharray: 0.57 40; }
  38% { transform: translate(8.99px, 15.57px) rotate(-34.6deg); stroke-dasharray: 0.59 40; }
  40% { transform: translate(8.99px, 15.56px) rotate(-35.3deg); stroke-dasharray: 0.59 40; }
  42% { transform: translate(8.99px, 15.56px) rotate(-35.4deg); stroke-dasharray: 0.59 40; }
  45% { transform: translate(8.99px, 15.56px) rotate(-35.4deg); stroke-dasharray: 0.59 40; }
  46% { transform: translate(8.99px, 15.46px) rotate(-40.8deg); stroke-dasharray: 0.64 40; }
  48% { transform: translate(8.99px, 15.32px) rotate(-47.7deg); stroke-dasharray: 0.72 40; }
  50% { transform: translate(8.99px, 15.22px) rotate(-51.4deg); stroke-dasharray: 0.77 40; }
  52% { transform: translate(8.99px, 15.16px) rotate(-53.5deg); stroke-dasharray: 0.81 40; }
  54% { transform: translate(8.99px, 15.13px) rotate(-54.5deg); stroke-dasharray: 0.83 40; }
  56% { transform: translate(8.99px, 15.11px) rotate(-54.8deg); stroke-dasharray: 0.84 40; }
  58% { transform: translate(8.99px, 15.11px) rotate(-54.9deg); stroke-dasharray: 0.84 40; }
  61% { transform: translate(8.99px, 15.11px) rotate(-54.9deg); stroke-dasharray: 0.84 40; }
  62% { transform: translate(8.99px, 15.02px) rotate(-57.4deg); stroke-dasharray: 0.9 40; }
  64% { transform: translate(8.99px, 14.88px) rotate(-60.8deg); stroke-dasharray: 0.99 40; }
  66% { transform: translate(8.99px, 14.79px) rotate(-62.8deg); stroke-dasharray: 1.06 40; }
  68% { transform: translate(8.99px, 14.73px) rotate(-63.8deg); stroke-dasharray: 1.1 40; }
  70% { transform: translate(8.99px, 14.7px) rotate(-64.4deg); stroke-dasharray: 1.12 40; }
  72% { transform: translate(8.99px, 14.69px) rotate(-64.5deg); stroke-dasharray: 1.12 40; }
  74% { transform: translate(8.99px, 14.69px) rotate(-64.6deg); stroke-dasharray: 1.12 40; }
  77% { transform: translate(8.99px, 14.69px) rotate(-64.6deg); stroke-dasharray: 1.12 40; }
  78% { transform: translate(8.99px, 14.6px) rotate(-65.9deg); stroke-dasharray: 1.18 40; }
  80% { transform: translate(8.99px, 14.47px) rotate(-67.8deg); stroke-dasharray: 1.28 40; }
  82% { transform: translate(8.99px, 14.39px) rotate(-68.9deg); stroke-dasharray: 1.34 40; }
  84% { transform: translate(8.99px, 14.33px) rotate(-69.5deg); stroke-dasharray: 1.38 40; }
  86% { transform: translate(8.99px, 14.31px) rotate(-69.8deg); stroke-dasharray: 1.4 40; }
  88% { transform: translate(8.99px, 14.3px) rotate(-69.9deg); stroke-dasharray: 1.4 40; }
  90% { transform: translate(8.99px, 14.29px) rotate(-69.9deg); stroke-dasharray: 1.4 40; }
  100% { transform: translate(8.99px, 14.29px) rotate(-69.9deg); stroke-dasharray: 1.4 40; }
}
@keyframes la-chart-bell-curve-s3 {
  0% { transform: translate(9.47px, 12.98px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
  2% { transform: translate(9.47px, 13.14px) rotate(-73.8deg); stroke-dasharray: 1.32 40; }
  4% { transform: translate(9.47px, 13.65px) rotate(-70.5deg); stroke-dasharray: 1.11 40; }
  6% { transform: translate(9.47px, 14.49px) rotate(-61.2deg); stroke-dasharray: 0.76 40; }
  8% { transform: translate(9.47px, 15.33px) rotate(-39deg); stroke-dasharray: 0.47 40; }
  10% { transform: translate(9.47px, 15.83px) rotate(-11.4deg); stroke-dasharray: 0.38 40; }
  12% { transform: translate(9.47px, 16px) rotate(0deg); stroke-dasharray: 0.37 40; }
  29% { transform: translate(9.47px, 16px) rotate(0deg); stroke-dasharray: 0.37 40; }
  30% { transform: translate(9.47px, 15.83px) rotate(-11.4deg); stroke-dasharray: 0.38 40; }
  32% { transform: translate(9.47px, 15.57px) rotate(-27.3deg); stroke-dasharray: 0.41 40; }
  34% { transform: translate(9.47px, 15.4px) rotate(-36deg); stroke-dasharray: 0.46 40; }
  36% { transform: translate(9.47px, 15.29px) rotate(-40.5deg); stroke-dasharray: 0.48 40; }
  38% { transform: translate(9.47px, 15.24px) rotate(-42.6deg); stroke-dasharray: 0.5 40; }
  40% { transform: translate(9.47px, 15.22px) rotate(-43.3deg); stroke-dasharray: 0.51 40; }
  42% { transform: translate(9.47px, 15.21px) rotate(-43.4deg); stroke-dasharray: 0.51 40; }
  45% { transform: translate(9.47px, 15.21px) rotate(-43.4deg); stroke-dasharray: 0.51 40; }
  46% { transform: translate(9.47px, 15.05px) rotate(-48.9deg); stroke-dasharray: 0.56 40; }
  48% { transform: translate(9.47px, 14.79px) rotate(-55.6deg); stroke-dasharray: 0.65 40; }
  50% { transform: translate(9.47px, 14.61px) rotate(-59.1deg); stroke-dasharray: 0.72 40; }
  52% { transform: translate(9.47px, 14.5px) rotate(-60.9deg); stroke-dasharray: 0.76 40; }
  54% { transform: translate(9.47px, 14.45px) rotate(-61.8deg); stroke-dasharray: 0.78 40; }
  56% { transform: translate(9.47px, 14.43px) rotate(-62.1deg); stroke-dasharray: 0.79 40; }
  61% { transform: translate(9.47px, 14.43px) rotate(-62.1deg); stroke-dasharray: 0.79 40; }
  62% { transform: translate(9.47px, 14.27px) rotate(-64.4deg); stroke-dasharray: 0.85 40; }
  64% { transform: translate(9.47px, 14.02px) rotate(-67.3deg); stroke-dasharray: 0.95 40; }
  66% { transform: translate(9.47px, 13.85px) rotate(-68.9deg); stroke-dasharray: 1.02 40; }
  68% { transform: translate(9.47px, 13.75px) rotate(-69.8deg); stroke-dasharray: 1.06 40; }
  70% { transform: translate(9.47px, 13.69px) rotate(-70.2deg); stroke-dasharray: 1.09 40; }
  72% { transform: translate(9.47px, 13.67px) rotate(-70.3deg); stroke-dasharray: 1.09 40; }
  74% { transform: translate(9.47px, 13.67px) rotate(-70.4deg); stroke-dasharray: 1.1 40; }
  77% { transform: translate(9.47px, 13.67px) rotate(-70.4deg); stroke-dasharray: 1.1 40; }
  78% { transform: translate(9.47px, 13.52px) rotate(-71.4deg); stroke-dasharray: 1.16 40; }
  80% { transform: translate(9.47px, 13.29px) rotate(-72.9deg); stroke-dasharray: 1.25 40; }
  82% { transform: translate(9.47px, 13.14px) rotate(-73.8deg); stroke-dasharray: 1.32 40; }
  84% { transform: translate(9.47px, 13.04px) rotate(-74.3deg); stroke-dasharray: 1.36 40; }
  86% { transform: translate(9.47px, 13px) rotate(-74.5deg); stroke-dasharray: 1.38 40; }
  88% { transform: translate(9.47px, 12.98px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
  100% { transform: translate(9.47px, 12.98px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
}
@keyframes la-chart-bell-curve-s4 {
  0% { transform: translate(9.84px, 11.64px) rotate(-75.9deg); stroke-dasharray: 1.35 40; }
  2% { transform: translate(9.84px, 11.88px) rotate(-75.1deg); stroke-dasharray: 1.28 40; }
  4% { transform: translate(9.84px, 12.61px) rotate(-72.1deg); stroke-dasharray: 1.07 40; }
  6% { transform: translate(9.84px, 13.82px) rotate(-63.3deg); stroke-dasharray: 0.73 40; }
  8% { transform: translate(9.84px, 15.03px) rotate(-41.4deg); stroke-dasharray: 0.44 40; }
  10% { transform: translate(9.84px, 15.76px) rotate(-12.4deg); stroke-dasharray: 0.34 40; }
  12% { transform: translate(9.84px, 16px) rotate(0deg); stroke-dasharray: 0.33 40; }
  29% { transform: translate(9.84px, 16px) rotate(0deg); stroke-dasharray: 0.33 40; }
  30% { transform: translate(9.84px, 15.76px) rotate(-12.4deg); stroke-dasharray: 0.34 40; }
  32% { transform: translate(9.84px, 15.38px) rotate(-29.4deg); stroke-dasharray: 0.38 40; }
  34% { transform: translate(9.84px, 15.13px) rotate(-38.4deg); stroke-dasharray: 0.42 40; }
  36% { transform: translate(9.84px, 14.98px) rotate(-43deg); stroke-dasharray: 0.45 40; }
  38% { transform: translate(9.84px, 14.9px) rotate(-45.1deg); stroke-dasharray: 0.47 40; }
  40% { transform: translate(9.84px, 14.87px) rotate(-45.8deg); stroke-dasharray: 0.47 40; }
  42% { transform: translate(9.84px, 14.87px) rotate(-45.9deg); stroke-dasharray: 0.47 40; }
  45% { transform: translate(9.84px, 14.87px) rotate(-45.9deg); stroke-dasharray: 0.47 40; }
  46% { transform: translate(9.84px, 14.62px) rotate(-51.4deg); stroke-dasharray: 0.53 40; }
  48% { transform: translate(9.84px, 14.25px) rotate(-57.9deg); stroke-dasharray: 0.62 40; }
  50% { transform: translate(9.84px, 14px) rotate(-61.3deg); stroke-dasharray: 0.69 40; }
  52% { transform: translate(9.84px, 13.84px) rotate(-63deg); stroke-dasharray: 0.73 40; }
  54% { transform: translate(9.84px, 13.76px) rotate(-63.8deg); stroke-dasharray: 0.75 40; }
  56% { transform: translate(9.84px, 13.73px) rotate(-64.1deg); stroke-dasharray: 0.76 40; }
  58% { transform: translate(9.84px, 13.73px) rotate(-64.2deg); stroke-dasharray: 0.76 40; }
  61% { transform: translate(9.84px, 13.73px) rotate(-64.2deg); stroke-dasharray: 0.76 40; }
  62% { transform: translate(9.84px, 13.5px) rotate(-66.3deg); stroke-dasharray: 0.82 40; }
  64% { transform: translate(9.84px, 13.14px) rotate(-69deg); stroke-dasharray: 0.92 40; }
  66% { transform: translate(9.84px, 12.89px) rotate(-70.5deg); stroke-dasharray: 0.99 40; }
  68% { transform: translate(9.84px, 12.75px) rotate(-71.3deg); stroke-dasharray: 1.03 40; }
  70% { transform: translate(9.84px, 12.67px) rotate(-71.7deg); stroke-dasharray: 1.05 40; }
  72% { transform: translate(9.84px, 12.64px) rotate(-71.9deg); stroke-dasharray: 1.06 40; }
  77% { transform: translate(9.84px, 12.64px) rotate(-71.9deg); stroke-dasharray: 1.06 40; }
  78% { transform: translate(9.84px, 12.43px) rotate(-72.9deg); stroke-dasharray: 1.12 40; }
  80% { transform: translate(9.84px, 12.09px) rotate(-74.3deg); stroke-dasharray: 1.22 40; }
  82% { transform: translate(9.84px, 11.87px) rotate(-75.1deg); stroke-dasharray: 1.28 40; }
  84% { transform: translate(9.84px, 11.73px) rotate(-75.6deg); stroke-dasharray: 1.32 40; }
  86% { transform: translate(9.84px, 11.67px) rotate(-75.8deg); stroke-dasharray: 1.34 40; }
  88% { transform: translate(9.84px, 11.64px) rotate(-75.9deg); stroke-dasharray: 1.35 40; }
  100% { transform: translate(9.84px, 11.64px) rotate(-75.9deg); stroke-dasharray: 1.35 40; }
}
@keyframes la-chart-bell-curve-s5 {
  0% { transform: translate(10.17px, 10.33px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
  2% { transform: translate(10.17px, 10.64px) rotate(-73.7deg); stroke-dasharray: 1.32 40; }
  4% { transform: translate(10.17px, 11.59px) rotate(-70.4deg); stroke-dasharray: 1.1 40; }
  6% { transform: translate(10.17px, 13.16px) rotate(-61.1deg); stroke-dasharray: 0.76 40; }
  8% { transform: translate(10.17px, 14.74px) rotate(-38.8deg); stroke-dasharray: 0.47 40; }
  10% { transform: translate(10.17px, 15.68px) rotate(-11.4deg); stroke-dasharray: 0.38 40; }
  12% { transform: translate(10.17px, 16px) rotate(0deg); stroke-dasharray: 0.37 40; }
  29% { transform: translate(10.17px, 16px) rotate(0deg); stroke-dasharray: 0.37 40; }
  30% { transform: translate(10.17px, 15.69px) rotate(-11.4deg); stroke-dasharray: 0.38 40; }
  32% { transform: translate(10.17px, 15.2px) rotate(-27.1deg); stroke-dasharray: 0.42 40; }
  34% { transform: translate(10.17px, 14.87px) rotate(-35.8deg); stroke-dasharray: 0.46 40; }
  36% { transform: translate(10.17px, 14.67px) rotate(-40.3deg); stroke-dasharray: 0.48 40; }
  38% { transform: translate(10.17px, 14.57px) rotate(-42.4deg); stroke-dasharray: 0.5 40; }
  40% { transform: translate(10.17px, 14.53px) rotate(-43.2deg); stroke-dasharray: 0.51 40; }
  42% { transform: translate(10.17px, 14.52px) rotate(-43.3deg); stroke-dasharray: 0.51 40; }
  45% { transform: translate(10.17px, 14.52px) rotate(-43.3deg); stroke-dasharray: 0.51 40; }
  46% { transform: translate(10.17px, 14.21px) rotate(-48.8deg); stroke-dasharray: 0.56 40; }
  48% { transform: translate(10.17px, 13.72px) rotate(-55.5deg); stroke-dasharray: 0.65 40; }
  50% { transform: translate(10.17px, 13.39px) rotate(-59deg); stroke-dasharray: 0.72 40; }
  52% { transform: translate(10.17px, 13.19px) rotate(-60.8deg); stroke-dasharray: 0.76 40; }
  54% { transform: translate(10.17px, 13.09px) rotate(-61.7deg); stroke-dasharray: 0.78 40; }
  56% { transform: translate(10.17px, 13.06px) rotate(-62deg); stroke-dasharray: 0.79 40; }
  58% { transform: translate(10.17px, 13.05px) rotate(-62deg); stroke-dasharray: 0.79 40; }
  61% { transform: translate(10.17px, 13.05px) rotate(-62deg); stroke-dasharray: 0.79 40; }
  62% { transform: translate(10.17px, 12.75px) rotate(-64.3deg); stroke-dasharray: 0.85 40; }
  64% { transform: translate(10.17px, 12.28px) rotate(-67.2deg); stroke-dasharray: 0.95 40; }
  66% { transform: translate(10.17px, 11.96px) rotate(-68.8deg); stroke-dasharray: 1.02 40; }
  68% { transform: translate(10.17px, 11.77px) rotate(-69.7deg); stroke-dasharray: 1.06 40; }
  70% { transform: translate(10.17px, 11.67px) rotate(-70.1deg); stroke-dasharray: 1.08 40; }
  72% { transform: translate(10.17px, 11.64px) rotate(-70.2deg); stroke-dasharray: 1.09 40; }
  74% { transform: translate(10.17px, 11.63px) rotate(-70.3deg); stroke-dasharray: 1.09 40; }
  77% { transform: translate(10.17px, 11.63px) rotate(-70.3deg); stroke-dasharray: 1.09 40; }
  78% { transform: translate(10.17px, 11.35px) rotate(-71.4deg); stroke-dasharray: 1.16 40; }
  80% { transform: translate(10.17px, 10.92px) rotate(-72.9deg); stroke-dasharray: 1.25 40; }
  82% { transform: translate(10.17px, 10.63px) rotate(-73.7deg); stroke-dasharray: 1.32 40; }
  84% { transform: translate(10.17px, 10.46px) rotate(-74.2deg); stroke-dasharray: 1.36 40; }
  86% { transform: translate(10.17px, 10.36px) rotate(-74.5deg); stroke-dasharray: 1.38 40; }
  88% { transform: translate(10.17px, 10.33px) rotate(-74.5deg); stroke-dasharray: 1.39 40; }
  90% { transform: translate(10.17px, 10.33px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
  100% { transform: translate(10.17px, 10.33px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
}
@keyframes la-chart-bell-curve-s6 {
  0% { transform: translate(10.54px, 8.99px) rotate(-69.7deg); stroke-dasharray: 1.4 40; }
  2% { transform: translate(10.54px, 9.38px) rotate(-68.6deg); stroke-dasharray: 1.33 40; }
  4% { transform: translate(10.54px, 10.55px) rotate(-64.6deg); stroke-dasharray: 1.13 40; }
  6% { transform: translate(10.54px, 12.49px) rotate(-53.5deg); stroke-dasharray: 0.82 40; }
  8% { transform: translate(10.54px, 14.44px) rotate(-31deg); stroke-dasharray: 0.57 40; }
  10% { transform: translate(10.54px, 15.61px) rotate(-8.5deg); stroke-dasharray: 0.49 40; }
  12% { transform: translate(10.54px, 16px) rotate(0deg); stroke-dasharray: 0.49 40; }
  29% { transform: translate(10.54px, 16px) rotate(0deg); stroke-dasharray: 0.49 40; }
  30% { transform: translate(10.54px, 15.61px) rotate(-8.5deg); stroke-dasharray: 0.49 40; }
  32% { transform: translate(10.54px, 15.01px) rotate(-21deg); stroke-dasharray: 0.52 40; }
  34% { transform: translate(10.54px, 14.6px) rotate(-28.3deg); stroke-dasharray: 0.55 40; }
  36% { transform: translate(10.54px, 14.36px) rotate(-32.4deg); stroke-dasharray: 0.57 40; }
  38% { transform: translate(10.54px, 14.23px) rotate(-34.3deg); stroke-dasharray: 0.59 40; }
  40% { transform: translate(10.54px, 14.18px) rotate(-35deg); stroke-dasharray: 0.59 40; }
  42% { transform: translate(10.54px, 14.18px) rotate(-35.1deg); stroke-dasharray: 0.59 40; }
  45% { transform: translate(10.54px, 14.18px) rotate(-35.1deg); stroke-dasharray: 0.59 40; }
  46% { transform: translate(10.54px, 13.79px) rotate(-40.5deg); stroke-dasharray: 0.64 40; }
  48% { transform: translate(10.54px, 13.18px) rotate(-47.4deg); stroke-dasharray: 0.72 40; }
  50% { transform: translate(10.54px, 12.78px) rotate(-51.2deg); stroke-dasharray: 0.77 40; }
  52% { transform: translate(10.54px, 12.53px) rotate(-53.2deg); stroke-dasharray: 0.81 40; }
  54% { transform: translate(10.54px, 12.41px) rotate(-54.2deg); stroke-dasharray: 0.83 40; }
  56% { transform: translate(10.54px, 12.36px) rotate(-54.5deg); stroke-dasharray: 0.84 40; }
  58% { transform: translate(10.54px, 12.35px) rotate(-54.6deg); stroke-dasharray: 0.84 40; }
  61% { transform: translate(10.54px, 12.35px) rotate(-54.6deg); stroke-dasharray: 0.84 40; }
  62% { transform: translate(10.54px, 11.98px) rotate(-57.2deg); stroke-dasharray: 0.9 40; }
  64% { transform: translate(10.54px, 11.4px) rotate(-60.6deg); stroke-dasharray: 0.99 40; }
  66% { transform: translate(10.54px, 11.01px) rotate(-62.6deg); stroke-dasharray: 1.05 40; }
  68% { transform: translate(10.54px, 10.77px) rotate(-63.6deg); stroke-dasharray: 1.09 40; }
  70% { transform: translate(10.54px, 10.65px) rotate(-64.1deg); stroke-dasharray: 1.11 40; }
  72% { transform: translate(10.54px, 10.61px) rotate(-64.3deg); stroke-dasharray: 1.12 40; }
  74% { transform: translate(10.54px, 10.6px) rotate(-64.4deg); stroke-dasharray: 1.12 40; }
  77% { transform: translate(10.54px, 10.6px) rotate(-64.4deg); stroke-dasharray: 1.12 40; }
  78% { transform: translate(10.54px, 10.26px) rotate(-65.7deg); stroke-dasharray: 1.18 40; }
  80% { transform: translate(10.54px, 9.72px) rotate(-67.6deg); stroke-dasharray: 1.27 40; }
  82% { transform: translate(10.54px, 9.37px) rotate(-68.7deg); stroke-dasharray: 1.33 40; }
  84% { transform: translate(10.54px, 9.15px) rotate(-69.3deg); stroke-dasharray: 1.37 40; }
  86% { transform: translate(10.54px, 9.04px) rotate(-69.6deg); stroke-dasharray: 1.39 40; }
  88% { transform: translate(10.54px, 9px) rotate(-69.7deg); stroke-dasharray: 1.4 40; }
  90% { transform: translate(10.54px, 8.99px) rotate(-69.7deg); stroke-dasharray: 1.4 40; }
  100% { transform: translate(10.54px, 8.99px) rotate(-69.7deg); stroke-dasharray: 1.4 40; }
}
@keyframes la-chart-bell-curve-s7 {
  0% { transform: translate(11.02px, 7.68px) rotate(-56.9deg); stroke-dasharray: 1.36 40; }
  2% { transform: translate(11.02px, 8.14px) rotate(-55.4deg); stroke-dasharray: 1.31 40; }
  4% { transform: translate(11.02px, 9.53px) rotate(-50deg); stroke-dasharray: 1.16 40; }
  6% { transform: translate(11.02px, 11.84px) rotate(-37.5deg); stroke-dasharray: 0.94 40; }
  8% { transform: translate(11.02px, 14.15px) rotate(-18.8deg); stroke-dasharray: 0.79 40; }
  10% { transform: translate(11.02px, 15.54px) rotate(-4.9deg); stroke-dasharray: 0.75 40; }
  12% { transform: translate(11.02px, 16px) rotate(0deg); stroke-dasharray: 0.75 40; }
  29% { transform: translate(11.02px, 16px) rotate(0deg); stroke-dasharray: 0.75 40; }
  30% { transform: translate(11.02px, 15.54px) rotate(-4.9deg); stroke-dasharray: 0.75 40; }
  32% { transform: translate(11.02px, 14.82px) rotate(-12.3deg); stroke-dasharray: 0.76 40; }
  34% { transform: translate(11.02px, 14.34px) rotate(-17deg); stroke-dasharray: 0.78 40; }
  36% { transform: translate(11.02px, 14.05px) rotate(-19.8deg); stroke-dasharray: 0.79 40; }
  38% { transform: translate(11.02px, 13.9px) rotate(-21.2deg); stroke-dasharray: 0.8 40; }
  40% { transform: translate(11.02px, 13.84px) rotate(-21.7deg); stroke-dasharray: 0.8 40; }
  45% { transform: translate(11.02px, 13.84px) rotate(-21.7deg); stroke-dasharray: 0.8 40; }
  46% { transform: translate(11.02px, 13.37px) rotate(-25.8deg); stroke-dasharray: 0.83 40; }
  48% { transform: translate(11.02px, 12.66px) rotate(-31.6deg); stroke-dasharray: 0.88 40; }
  50% { transform: translate(11.02px, 12.18px) rotate(-35.2deg); stroke-dasharray: 0.91 40; }
  52% { transform: translate(11.02px, 11.88px) rotate(-37.2deg); stroke-dasharray: 0.94 40; }
  54% { transform: translate(11.02px, 11.73px) rotate(-38.2deg); stroke-dasharray: 0.95 40; }
  56% { transform: translate(11.02px, 11.68px) rotate(-38.5deg); stroke-dasharray: 0.95 40; }
  58% { transform: translate(11.02px, 11.67px) rotate(-38.6deg); stroke-dasharray: 0.95 40; }
  61% { transform: translate(11.02px, 11.67px) rotate(-38.6deg); stroke-dasharray: 0.95 40; }
  62% { transform: translate(11.02px, 11.23px) rotate(-41.3deg); stroke-dasharray: 0.99 40; }
  64% { transform: translate(11.02px, 10.54px) rotate(-45.2deg); stroke-dasharray: 1.06 40; }
  66% { transform: translate(11.02px, 10.08px) rotate(-47.5deg); stroke-dasharray: 1.1 40; }
  68% { transform: translate(11.02px, 9.8px) rotate(-48.8deg); stroke-dasharray: 1.13 40; }
  70% { transform: translate(11.02px, 9.65px) rotate(-49.5deg); stroke-dasharray: 1.15 40; }
  72% { transform: translate(11.02px, 9.6px) rotate(-49.7deg); stroke-dasharray: 1.15 40; }
  74% { transform: translate(11.02px, 9.59px) rotate(-49.7deg); stroke-dasharray: 1.15 40; }
  77% { transform: translate(11.02px, 9.59px) rotate(-49.7deg); stroke-dasharray: 1.15 40; }
  78% { transform: translate(11.02px, 9.18px) rotate(-51.5deg); stroke-dasharray: 1.2 40; }
  80% { transform: translate(11.02px, 8.55px) rotate(-53.9deg); stroke-dasharray: 1.27 40; }
  82% { transform: translate(11.02px, 8.12px) rotate(-55.4deg); stroke-dasharray: 1.31 40; }
  84% { transform: translate(11.02px, 7.86px) rotate(-56.3deg); stroke-dasharray: 1.34 40; }
  86% { transform: translate(11.02px, 7.73px) rotate(-56.7deg); stroke-dasharray: 1.36 40; }
  88% { transform: translate(11.02px, 7.68px) rotate(-56.9deg); stroke-dasharray: 1.36 40; }
  100% { transform: translate(11.02px, 7.68px) rotate(-56.9deg); stroke-dasharray: 1.36 40; }
}
@keyframes la-chart-bell-curve-s8 {
  0% { transform: translate(11.77px, 6.53px) rotate(-23.4deg); stroke-dasharray: 1.34 40; }
  2% { transform: translate(11.77px, 7.06px) rotate(-22.3deg); stroke-dasharray: 1.33 40; }
  4% { transform: translate(11.77px, 8.64px) rotate(-18.6deg); stroke-dasharray: 1.3 40; }
  6% { transform: translate(11.77px, 11.27px) rotate(-12.2deg); stroke-dasharray: 1.26 40; }
  8% { transform: translate(11.77px, 13.9px) rotate(-5.5deg); stroke-dasharray: 1.24 40; }
  10% { transform: translate(11.77px, 15.47px) rotate(-1.4deg); stroke-dasharray: 1.23 40; }
  12% { transform: translate(11.77px, 16px) rotate(0deg); stroke-dasharray: 1.23 40; }
  29% { transform: translate(11.77px, 16px) rotate(0deg); stroke-dasharray: 1.23 40; }
  30% { transform: translate(11.77px, 15.47px) rotate(-1.4deg); stroke-dasharray: 1.23 40; }
  32% { transform: translate(11.77px, 14.66px) rotate(-3.5deg); stroke-dasharray: 1.23 40; }
  34% { transform: translate(11.77px, 14.11px) rotate(-4.9deg); stroke-dasharray: 1.23 40; }
  36% { transform: translate(11.77px, 13.78px) rotate(-5.8deg); stroke-dasharray: 1.24 40; }
  38% { transform: translate(11.77px, 13.61px) rotate(-6.2deg); stroke-dasharray: 1.24 40; }
  40% { transform: translate(11.77px, 13.55px) rotate(-6.4deg); stroke-dasharray: 1.24 40; }
  42% { transform: translate(11.77px, 13.54px) rotate(-6.4deg); stroke-dasharray: 1.24 40; }
  45% { transform: translate(11.77px, 13.54px) rotate(-6.4deg); stroke-dasharray: 1.24 40; }
  46% { transform: translate(11.77px, 13.01px) rotate(-7.8deg); stroke-dasharray: 1.24 40; }
  48% { transform: translate(11.77px, 12.2px) rotate(-9.9deg); stroke-dasharray: 1.25 40; }
  50% { transform: translate(11.77px, 11.65px) rotate(-11.3deg); stroke-dasharray: 1.25 40; }
  52% { transform: translate(11.77px, 11.32px) rotate(-12.1deg); stroke-dasharray: 1.26 40; }
  54% { transform: translate(11.77px, 11.15px) rotate(-12.5deg); stroke-dasharray: 1.26 40; }
  56% { transform: translate(11.77px, 11.09px) rotate(-12.7deg); stroke-dasharray: 1.26 40; }
  58% { transform: translate(11.77px, 11.08px) rotate(-12.7deg); stroke-dasharray: 1.26 40; }
  61% { transform: translate(11.77px, 11.08px) rotate(-12.7deg); stroke-dasharray: 1.26 40; }
  62% { transform: translate(11.77px, 10.57px) rotate(-14deg); stroke-dasharray: 1.27 40; }
  64% { transform: translate(11.77px, 9.79px) rotate(-15.9deg); stroke-dasharray: 1.28 40; }
  66% { transform: translate(11.77px, 9.26px) rotate(-17.1deg); stroke-dasharray: 1.29 40; }
  68% { transform: translate(11.77px, 8.94px) rotate(-17.9deg); stroke-dasharray: 1.29 40; }
  70% { transform: translate(11.77px, 8.78px) rotate(-18.3deg); stroke-dasharray: 1.3 40; }
  72% { transform: translate(11.77px, 8.72px) rotate(-18.4deg); stroke-dasharray: 1.3 40; }
  74% { transform: translate(11.77px, 8.71px) rotate(-18.5deg); stroke-dasharray: 1.3 40; }
  77% { transform: translate(11.77px, 8.71px) rotate(-18.5deg); stroke-dasharray: 1.3 40; }
  78% { transform: translate(11.77px, 8.25px) rotate(-19.5deg); stroke-dasharray: 1.31 40; }
  80% { transform: translate(11.77px, 7.52px) rotate(-21.2deg); stroke-dasharray: 1.32 40; }
  82% { transform: translate(11.77px, 7.04px) rotate(-22.3deg); stroke-dasharray: 1.33 40; }
  84% { transform: translate(11.77px, 6.75px) rotate(-23deg); stroke-dasharray: 1.34 40; }
  86% { transform: translate(11.77px, 6.6px) rotate(-23.3deg); stroke-dasharray: 1.34 40; }
  88% { transform: translate(11.77px, 6.54px) rotate(-23.4deg); stroke-dasharray: 1.34 40; }
  90% { transform: translate(11.77px, 6.53px) rotate(-23.4deg); stroke-dasharray: 1.34 40; }
  100% { transform: translate(11.77px, 6.53px) rotate(-23.4deg); stroke-dasharray: 1.34 40; }
}
@keyframes la-chart-bell-curve-b-on0 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-chart-bell-curve-drop-0 {
  0%, 12% { transform: translate(13px, 3.4px) scale(.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { transform: translate(13px, 3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29% { transform: translate(13px, 12.9px); animation-timing-function: linear; }
  32%, 100% { transform: translate(13px, 14.9px) scale(.5); }
}
@keyframes la-chart-bell-curve-b-on1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  28% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-chart-bell-curve-drop-1 {
  0%, 28% { transform: translate(10.8px, 3.4px) scale(.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: translate(10.8px, 3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: translate(10.8px, 10.87px); animation-timing-function: linear; }
  48%, 100% { transform: translate(10.8px, 12.87px) scale(.5); }
}
@keyframes la-chart-bell-curve-b-on2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  64% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-chart-bell-curve-drop-2 {
  0%, 44% { transform: translate(15.2px, 3.4px) scale(.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: translate(15.2px, 3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61% { transform: translate(15.2px, 8.84px); animation-timing-function: linear; }
  64%, 100% { transform: translate(15.2px, 10.84px) scale(.5); }
}
@keyframes la-chart-bell-curve-b-on3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  60% { opacity: 1; animation-timing-function: steps(1, end); }
  80% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-chart-bell-curve-drop-3 {
  0%, 60% { transform: translate(13px, 3.4px) scale(.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { transform: translate(13px, 3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77% { transform: translate(13px, 5.2px); animation-timing-function: linear; }
  80%, 100% { transform: translate(13px, 7.2px) scale(.5); }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bell-curve .la-chart-bell-curve__real, .la-chart-bell-curve .la-chart-bell-curve__fx-s0, .la-chart-bell-curve .la-chart-bell-curve__fx-s1, .la-chart-bell-curve .la-chart-bell-curve__fx-s2, .la-chart-bell-curve .la-chart-bell-curve__fx-s3, .la-chart-bell-curve .la-chart-bell-curve__fx-s4, .la-chart-bell-curve .la-chart-bell-curve__fx-s5, .la-chart-bell-curve .la-chart-bell-curve__fx-s6, .la-chart-bell-curve .la-chart-bell-curve__fx-s7, .la-chart-bell-curve .la-chart-bell-curve__fx-s8, .la-chart-bell-curve .la-chart-bell-curve__fx-b0, .la-chart-bell-curve .la-chart-bell-curve__fx-b1, .la-chart-bell-curve .la-chart-bell-curve__fx-b2, .la-chart-bell-curve .la-chart-bell-curve__fx-b3 { animation: none !important; } }
`

export function ChartBellCurveIcon({ size = 24, animate, className, ...props }: ChartBellCurveIconProps) {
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
      className={`la-chart-bell-curve${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-bell-curve__real" d="M7 16c3.5 0 2.5-10 6-10s2.5 10 6 10" />
      <g>
        <path className="la-chart-bell-curve__fx-s0" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s1" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s2" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s3" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s4" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s5" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s6" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s7" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s8" d="M0 0h20" />
      </g>
      <g transform="matrix(-1 0 0 1 26 0)">
        <path className="la-chart-bell-curve__fx-s0" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s1" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s2" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s3" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s4" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s5" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s6" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s7" d="M0 0h20" />
        <path className="la-chart-bell-curve__fx-s8" d="M0 0h20" />
      </g>
      <circle className="la-chart-bell-curve__fx-b0" r="2.1" fill="currentColor" stroke="none" />
      <circle className="la-chart-bell-curve__fx-b1" r="2.1" fill="currentColor" stroke="none" />
      <circle className="la-chart-bell-curve__fx-b2" r="2.1" fill="currentColor" stroke="none" />
      <circle className="la-chart-bell-curve__fx-b3" r="2.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ChartBellCurveIcon
