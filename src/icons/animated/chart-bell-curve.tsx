import type { SVGProps } from 'react'

export interface ChartBellCurveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The spread changes: the bell sags into a low, wide mound as the data scatters, then the samples pull together and it shoots up
// into a tall, narrow peak, holds, and eases back to normal.
// The curve is swapped for short stand-in segments, turned and dashed to length, so the stroke keeps its width.
// The right half is the left half mirrored.
const css = `
.la-chart-bell-curve .la-chart-bell-curve__fx-s0, .la-chart-bell-curve .la-chart-bell-curve__fx-s1, .la-chart-bell-curve .la-chart-bell-curve__fx-s2, .la-chart-bell-curve .la-chart-bell-curve__fx-s3, .la-chart-bell-curve .la-chart-bell-curve__fx-s4, .la-chart-bell-curve .la-chart-bell-curve__fx-s5, .la-chart-bell-curve .la-chart-bell-curve__fx-s6, .la-chart-bell-curve .la-chart-bell-curve__fx-s7, .la-chart-bell-curve .la-chart-bell-curve__fx-s8 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-chart-bell-curve:hover .la-chart-bell-curve__real, .la-chart-bell-curve.la-on .la-chart-bell-curve__real { animation: la-chart-bell-curve-off 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s0, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s0 { animation: la-chart-bell-curve-s0 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s1, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s1 { animation: la-chart-bell-curve-s1 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s2, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s2 { animation: la-chart-bell-curve-s2 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s3, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s3 { animation: la-chart-bell-curve-s3 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s4, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s4 { animation: la-chart-bell-curve-s4 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s5, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s5 { animation: la-chart-bell-curve-s5 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s6, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s6 { animation: la-chart-bell-curve-s6 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s7, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s7 { animation: la-chart-bell-curve-s7 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-s8, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-s8 { animation: la-chart-bell-curve-s8 1.1s linear both, la-chart-bell-curve-on 1.1s both; }
@keyframes la-chart-bell-curve-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.5% { opacity: 0; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 1; }
}
@keyframes la-chart-bell-curve-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.5% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-chart-bell-curve-s0 {
  0% { transform: translate(7px, 16px) rotate(-23.8deg); stroke-dasharray: 1.36 40; }
  3.6% { transform: translate(6.98px, 16px) rotate(-23.4deg); stroke-dasharray: 1.36 40; }
  7.1% { transform: translate(6.92px, 16px) rotate(-21.8deg); stroke-dasharray: 1.36 40; }
  10.7% { transform: translate(6.82px, 16px) rotate(-19.1deg); stroke-dasharray: 1.36 40; }
  14.3% { transform: translate(6.67px, 16px) rotate(-15.3deg); stroke-dasharray: 1.36 40; }
  17.9% { transform: translate(6.52px, 16px) rotate(-11.3deg); stroke-dasharray: 1.38 40; }
  21.4% { transform: translate(6.4px, 16px) rotate(-8.3deg); stroke-dasharray: 1.39 40; }
  25% { transform: translate(6.32px, 16px) rotate(-6.3deg); stroke-dasharray: 1.4 40; }
  28.6% { transform: translate(6.28px, 16px) rotate(-5.5deg); stroke-dasharray: 1.4 40; }
  32.1%, 35.7% { transform: translate(6.28px, 16px) rotate(-5.4deg); stroke-dasharray: 1.4 40; }
  39.3% { transform: translate(6.37px, 16px) rotate(-6.5deg); stroke-dasharray: 1.39 40; }
  42.9% { transform: translate(6.93px, 16px) rotate(-13.3deg); stroke-dasharray: 1.3 40; }
  46.4% { transform: translate(7.88px, 16px) rotate(-26.9deg); stroke-dasharray: 1.2 40; }
  50% { transform: translate(8.32px, 16px) rotate(-34deg); stroke-dasharray: 1.17 40; }
  53.6% { transform: translate(8.5px, 16px) rotate(-36.9deg); stroke-dasharray: 1.17 40; }
  57.1%, 67.9% { transform: translate(8.56px, 16px) rotate(-37.8deg); stroke-dasharray: 1.17 40; }
  71.4% { transform: translate(8.52px, 16px) rotate(-37.4deg); stroke-dasharray: 1.17 40; }
  75% { transform: translate(8.37px, 16px) rotate(-35.9deg); stroke-dasharray: 1.19 40; }
  78.6% { transform: translate(8.11px, 16px) rotate(-33.3deg); stroke-dasharray: 1.22 40; }
  82.1% { transform: translate(7.77px, 16px) rotate(-30.2deg); stroke-dasharray: 1.26 40; }
  85.7% { transform: translate(7.42px, 16px) rotate(-27.2deg); stroke-dasharray: 1.3 40; }
  89.3% { transform: translate(7.17px, 16px) rotate(-25.2deg); stroke-dasharray: 1.34 40; }
  92.9% { transform: translate(7.03px, 16px) rotate(-24.1deg); stroke-dasharray: 1.36 40; }
  96.4%, 100% { transform: translate(7px, 16px) rotate(-23.8deg); stroke-dasharray: 1.36 40; }
}
@keyframes la-chart-bell-curve-s1 {
  0% { transform: translate(8.25px, 15.45px) rotate(-57.3deg); stroke-dasharray: 1.37 40; }
  3.6% { transform: translate(8.23px, 15.46px) rotate(-56.7deg); stroke-dasharray: 1.35 40; }
  7.1% { transform: translate(8.19px, 15.49px) rotate(-54.7deg); stroke-dasharray: 1.3 40; }
  10.7% { transform: translate(8.1px, 15.56px) rotate(-50.6deg); stroke-dasharray: 1.2 40; }
  14.3% { transform: translate(7.99px, 15.64px) rotate(-43.9deg); stroke-dasharray: 1.08 40; }
  17.9% { transform: translate(7.87px, 15.73px) rotate(-35.3deg); stroke-dasharray: 0.98 40; }
  21.4% { transform: translate(7.77px, 15.8px) rotate(-27.1deg); stroke-dasharray: 0.92 40; }
  25% { transform: translate(7.71px, 15.85px) rotate(-21.3deg); stroke-dasharray: 0.89 40; }
  28.6% { transform: translate(7.68px, 15.87px) rotate(-18.7deg); stroke-dasharray: 0.88 40; }
  32.1%, 35.7% { transform: translate(7.68px, 15.87px) rotate(-18.5deg); stroke-dasharray: 0.87 40; }
  39.3% { transform: translate(7.75px, 15.84px) rotate(-21.8deg); stroke-dasharray: 0.88 40; }
  42.9% { transform: translate(8.19px, 15.7px) rotate(-39.9deg); stroke-dasharray: 0.98 40; }
  46.4% { transform: translate(8.94px, 15.46px) rotate(-60.8deg); stroke-dasharray: 1.3 40; }
  50% { transform: translate(9.3px, 15.34px) rotate(-67.2deg); stroke-dasharray: 1.49 40; }
  53.6% { transform: translate(9.44px, 15.3px) rotate(-69.3deg); stroke-dasharray: 1.57 40; }
  57.1%, 67.9% { transform: translate(9.48px, 15.28px) rotate(-69.9deg); stroke-dasharray: 1.6 40; }
  71.4% { transform: translate(9.45px, 15.29px) rotate(-69.6deg); stroke-dasharray: 1.59 40; }
  75% { transform: translate(9.34px, 15.3px) rotate(-68.6deg); stroke-dasharray: 1.57 40; }
  78.6% { transform: translate(9.13px, 15.33px) rotate(-66.7deg); stroke-dasharray: 1.52 40; }
  82.1% { transform: translate(8.86px, 15.37px) rotate(-64deg); stroke-dasharray: 1.47 40; }
  85.7% { transform: translate(8.58px, 15.4px) rotate(-61.1deg); stroke-dasharray: 1.43 40; }
  89.3% { transform: translate(8.38px, 15.43px) rotate(-58.9deg); stroke-dasharray: 1.39 40; }
  92.9% { transform: translate(8.27px, 15.45px) rotate(-57.6deg); stroke-dasharray: 1.38 40; }
  96.4%, 100% { transform: translate(8.25px, 15.45px) rotate(-57.3deg); stroke-dasharray: 1.37 40; }
}
@keyframes la-chart-bell-curve-s2 {
  0% { transform: translate(8.99px, 14.29px) rotate(-69.9deg); stroke-dasharray: 1.4 40; }
  3.6% { transform: translate(8.98px, 14.33px) rotate(-69.5deg); stroke-dasharray: 1.38 40; }
  7.1% { transform: translate(8.94px, 14.43px) rotate(-68deg); stroke-dasharray: 1.31 40; }
  10.7% { transform: translate(8.87px, 14.63px) rotate(-64.9deg); stroke-dasharray: 1.17 40; }
  14.3% { transform: translate(8.77px, 14.89px) rotate(-59.4deg); stroke-dasharray: 1 40; }
  17.9% { transform: translate(8.67px, 15.16px) rotate(-51.1deg); stroke-dasharray: 0.83 40; }
  21.4% { transform: translate(8.58px, 15.38px) rotate(-42deg); stroke-dasharray: 0.71 40; }
  25% { transform: translate(8.53px, 15.52px) rotate(-34.4deg); stroke-dasharray: 0.65 40; }
  28.6% { transform: translate(8.51px, 15.59px) rotate(-30.6deg); stroke-dasharray: 0.63 40; }
  32.1%, 35.7% { transform: translate(8.51px, 15.59px) rotate(-30.3deg); stroke-dasharray: 0.63 40; }
  39.3% { transform: translate(8.57px, 15.52px) rotate(-35deg); stroke-dasharray: 0.65 40; }
  42.9% { transform: translate(8.94px, 15.08px) rotate(-55.6deg); stroke-dasharray: 0.87 40; }
  46.4% { transform: translate(9.57px, 14.32px) rotate(-72.3deg); stroke-dasharray: 1.36 40; }
  50% { transform: translate(9.87px, 13.97px) rotate(-76.5deg); stroke-dasharray: 1.61 40; }
  53.6% { transform: translate(9.99px, 13.83px) rotate(-77.8deg); stroke-dasharray: 1.72 40; }
  57.1%, 67.9% { transform: translate(10.03px, 13.78px) rotate(-78.2deg); stroke-dasharray: 1.75 40; }
  71.4% { transform: translate(10px, 13.8px) rotate(-78.1deg); stroke-dasharray: 1.74 40; }
  75% { transform: translate(9.91px, 13.84px) rotate(-77.4deg); stroke-dasharray: 1.71 40; }
  78.6% { transform: translate(9.73px, 13.93px) rotate(-76.2deg); stroke-dasharray: 1.65 40; }
  82.1% { transform: translate(9.5px, 14.04px) rotate(-74.5deg); stroke-dasharray: 1.57 40; }
  85.7% { transform: translate(9.27px, 14.16px) rotate(-72.5deg); stroke-dasharray: 1.5 40; }
  89.3% { transform: translate(9.1px, 14.24px) rotate(-71deg); stroke-dasharray: 1.44 40; }
  92.9% { transform: translate(9.01px, 14.28px) rotate(-70.1deg); stroke-dasharray: 1.41 40; }
  96.4%, 100% { transform: translate(8.99px, 14.29px) rotate(-69.9deg); stroke-dasharray: 1.4 40; }
}
@keyframes la-chart-bell-curve-s3 {
  0% { transform: translate(9.47px, 12.98px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
  3.6% { transform: translate(9.46px, 13.03px) rotate(-74.3deg); stroke-dasharray: 1.36 40; }
  7.1% { transform: translate(9.43px, 13.22px) rotate(-73.1deg); stroke-dasharray: 1.29 40; }
  10.7% { transform: translate(9.36px, 13.56px) rotate(-70.6deg); stroke-dasharray: 1.14 40; }
  14.3% { transform: translate(9.28px, 14.03px) rotate(-66deg); stroke-dasharray: 0.96 40; }
  17.9% { transform: translate(9.19px, 14.52px) rotate(-58.8deg); stroke-dasharray: 0.77 40; }
  21.4% { transform: translate(9.12px, 14.9px) rotate(-50.1deg); stroke-dasharray: 0.63 40; }
  25% { transform: translate(9.07px, 15.16px) rotate(-42.3deg); stroke-dasharray: 0.55 40; }
  28.6% { transform: translate(9.05px, 15.27px) rotate(-38.3deg); stroke-dasharray: 0.53 40; }
  32.1%, 35.7% { transform: translate(9.05px, 15.27px) rotate(-37.9deg); stroke-dasharray: 0.52 40; }
  39.3% { transform: translate(9.1px, 15.14px) rotate(-43deg); stroke-dasharray: 0.56 40; }
  42.9% { transform: translate(9.43px, 14.36px) rotate(-62.8deg); stroke-dasharray: 0.82 40; }
  46.4% { transform: translate(9.99px, 13.03px) rotate(-76.6deg); stroke-dasharray: 1.35 40; }
  50% { transform: translate(10.25px, 12.4px) rotate(-79.8deg); stroke-dasharray: 1.62 40; }
  53.6% { transform: translate(10.35px, 12.15px) rotate(-80.8deg); stroke-dasharray: 1.73 40; }
  57.1%, 67.9% { transform: translate(10.39px, 12.07px) rotate(-81.1deg); stroke-dasharray: 1.76 40; }
  71.4% { transform: translate(10.36px, 12.09px) rotate(-81deg); stroke-dasharray: 1.75 40; }
  75% { transform: translate(10.28px, 12.18px) rotate(-80.5deg); stroke-dasharray: 1.72 40; }
  78.6% { transform: translate(10.12px, 12.33px) rotate(-79.5deg); stroke-dasharray: 1.65 40; }
  82.1% { transform: translate(9.92px, 12.53px) rotate(-78.2deg); stroke-dasharray: 1.57 40; }
  85.7% { transform: translate(9.72px, 12.73px) rotate(-76.7deg); stroke-dasharray: 1.49 40; }
  89.3% { transform: translate(9.57px, 12.88px) rotate(-75.5deg); stroke-dasharray: 1.43 40; }
  92.9% { transform: translate(9.49px, 12.96px) rotate(-74.8deg); stroke-dasharray: 1.4 40; }
  96.4%, 100% { transform: translate(9.47px, 12.98px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
}
@keyframes la-chart-bell-curve-s4 {
  0% { transform: translate(9.84px, 11.64px) rotate(-75.9deg); stroke-dasharray: 1.35 40; }
  3.6% { transform: translate(9.83px, 11.72px) rotate(-75.6deg); stroke-dasharray: 1.33 40; }
  7.1% { transform: translate(9.8px, 11.99px) rotate(-74.5deg); stroke-dasharray: 1.25 40; }
  10.7% { transform: translate(9.74px, 12.48px) rotate(-72.2deg); stroke-dasharray: 1.11 40; }
  14.3% { transform: translate(9.67px, 13.15px) rotate(-67.8deg); stroke-dasharray: 0.92 40; }
  17.9% { transform: translate(9.59px, 13.86px) rotate(-61deg); stroke-dasharray: 0.73 40; }
  21.4% { transform: translate(9.52px, 14.42px) rotate(-52.6deg); stroke-dasharray: 0.6 40; }
  25% { transform: translate(9.48px, 14.78px) rotate(-44.8deg); stroke-dasharray: 0.52 40; }
  28.6% { transform: translate(9.46px, 14.94px) rotate(-40.7deg); stroke-dasharray: 0.49 40; }
  32.1%, 35.7% { transform: translate(9.46px, 14.95px) rotate(-40.4deg); stroke-dasharray: 0.48 40; }
  39.3% { transform: translate(9.51px, 14.77px) rotate(-45.5deg); stroke-dasharray: 0.52 40; }
  42.9% { transform: translate(9.8px, 13.63px) rotate(-64.8deg); stroke-dasharray: 0.78 40; }
  46.4% { transform: translate(10.3px, 11.71px) rotate(-77.7deg); stroke-dasharray: 1.32 40; }
  50% { transform: translate(10.54px, 10.81px) rotate(-80.6deg); stroke-dasharray: 1.58 40; }
  53.6% { transform: translate(10.63px, 10.44px) rotate(-81.6deg); stroke-dasharray: 1.68 40; }
  57.1%, 67.9% { transform: translate(10.66px, 10.33px) rotate(-81.8deg); stroke-dasharray: 1.72 40; }
  71.4% { transform: translate(10.64px, 10.36px) rotate(-81.7deg); stroke-dasharray: 1.71 40; }
  75% { transform: translate(10.56px, 10.48px) rotate(-81.3deg); stroke-dasharray: 1.67 40; }
  78.6% { transform: translate(10.42px, 10.71px) rotate(-80.4deg); stroke-dasharray: 1.61 40; }
  82.1% { transform: translate(10.25px, 10.99px) rotate(-79.2deg); stroke-dasharray: 1.53 40; }
  85.7% { transform: translate(10.06px, 11.28px) rotate(-77.8deg); stroke-dasharray: 1.45 40; }
  89.3% { transform: translate(9.93px, 11.49px) rotate(-76.7deg); stroke-dasharray: 1.39 40; }
  92.9% { transform: translate(9.86px, 11.61px) rotate(-76deg); stroke-dasharray: 1.36 40; }
  96.4%, 100% { transform: translate(9.84px, 11.64px) rotate(-75.9deg); stroke-dasharray: 1.35 40; }
}
@keyframes la-chart-bell-curve-s5 {
  0% { transform: translate(10.17px, 10.33px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
  3.6% { transform: translate(10.16px, 10.44px) rotate(-74.2deg); stroke-dasharray: 1.36 40; }
  7.1% { transform: translate(10.13px, 10.79px) rotate(-73.1deg); stroke-dasharray: 1.28 40; }
  10.7% { transform: translate(10.08px, 11.43px) rotate(-70.5deg); stroke-dasharray: 1.14 40; }
  14.3% { transform: translate(10.01px, 12.3px) rotate(-65.9deg); stroke-dasharray: 0.96 40; }
  17.9% { transform: translate(9.94px, 13.22px) rotate(-58.7deg); stroke-dasharray: 0.77 40; }
  21.4% { transform: translate(9.88px, 13.95px) rotate(-50deg); stroke-dasharray: 0.63 40; }
  25% { transform: translate(9.85px, 14.42px) rotate(-42.2deg); stroke-dasharray: 0.56 40; }
  28.6% { transform: translate(9.83px, 14.62px) rotate(-38.1deg); stroke-dasharray: 0.53 40; }
  32.1%, 35.7% { transform: translate(9.83px, 14.64px) rotate(-37.8deg); stroke-dasharray: 0.52 40; }
  39.3% { transform: translate(9.87px, 14.39px) rotate(-42.8deg); stroke-dasharray: 0.56 40; }
  42.9% { transform: translate(10.14px, 12.93px) rotate(-62.7deg); stroke-dasharray: 0.82 40; }
  46.4% { transform: translate(10.58px, 10.43px) rotate(-76.5deg); stroke-dasharray: 1.35 40; }
  50% { transform: translate(10.79px, 9.25px) rotate(-79.7deg); stroke-dasharray: 1.62 40; }
  53.6% { transform: translate(10.88px, 8.78px) rotate(-80.8deg); stroke-dasharray: 1.72 40; }
  57.1% { transform: translate(10.9px, 8.63px) rotate(-81.1deg); stroke-dasharray: 1.76 40; }
  60.7%, 67.9% { transform: translate(10.91px, 8.62px) rotate(-81.1deg); stroke-dasharray: 1.76 40; }
  71.4% { transform: translate(10.89px, 8.67px) rotate(-80.9deg); stroke-dasharray: 1.75 40; }
  75% { transform: translate(10.82px, 8.83px) rotate(-80.4deg); stroke-dasharray: 1.71 40; }
  78.6% { transform: translate(10.69px, 9.12px) rotate(-79.5deg); stroke-dasharray: 1.65 40; }
  82.1% { transform: translate(10.53px, 9.49px) rotate(-78.2deg); stroke-dasharray: 1.57 40; }
  85.7% { transform: translate(10.37px, 9.86px) rotate(-76.7deg); stroke-dasharray: 1.49 40; }
  89.3% { transform: translate(10.25px, 10.14px) rotate(-75.4deg); stroke-dasharray: 1.43 40; }
  92.9% { transform: translate(10.19px, 10.29px) rotate(-74.7deg); stroke-dasharray: 1.4 40; }
  96.4%, 100% { transform: translate(10.17px, 10.33px) rotate(-74.6deg); stroke-dasharray: 1.39 40; }
}
@keyframes la-chart-bell-curve-s6 {
  0% { transform: translate(10.54px, 8.99px) rotate(-69.7deg); stroke-dasharray: 1.4 40; }
  3.6% { transform: translate(10.53px, 9.13px) rotate(-69.3deg); stroke-dasharray: 1.38 40; }
  7.1% { transform: translate(10.51px, 9.56px) rotate(-67.8deg); stroke-dasharray: 1.3 40; }
  10.7% { transform: translate(10.46px, 10.35px) rotate(-64.7deg); stroke-dasharray: 1.17 40; }
  14.3% { transform: translate(10.4px, 11.43px) rotate(-59.1deg); stroke-dasharray: 1 40; }
  17.9% { transform: translate(10.34px, 12.56px) rotate(-50.8deg); stroke-dasharray: 0.83 40; }
  21.4% { transform: translate(10.29px, 13.46px) rotate(-41.7deg); stroke-dasharray: 0.72 40; }
  25% { transform: translate(10.26px, 14.05px) rotate(-34.1deg); stroke-dasharray: 0.65 40; }
  28.6% { transform: translate(10.24px, 14.3px) rotate(-30.4deg); stroke-dasharray: 0.63 40; }
  32.1%, 35.7% { transform: translate(10.24px, 14.32px) rotate(-30.1deg); stroke-dasharray: 0.63 40; }
  39.3% { transform: translate(10.28px, 14.02px) rotate(-34.7deg); stroke-dasharray: 0.65 40; }
  42.9% { transform: translate(10.51px, 12.2px) rotate(-55.4deg); stroke-dasharray: 0.86 40; }
  46.4% { transform: translate(10.9px, 9.11px) rotate(-72.2deg); stroke-dasharray: 1.35 40; }
  50% { transform: translate(11.08px, 7.66px) rotate(-76.4deg); stroke-dasharray: 1.61 40; }
  53.6% { transform: translate(11.16px, 7.08px) rotate(-77.7deg); stroke-dasharray: 1.71 40; }
  57.1%, 67.9% { transform: translate(11.18px, 6.89px) rotate(-78.1deg); stroke-dasharray: 1.74 40; }
  71.4% { transform: translate(11.16px, 6.94px) rotate(-77.9deg); stroke-dasharray: 1.73 40; }
  75% { transform: translate(11.1px, 7.14px) rotate(-77.3deg); stroke-dasharray: 1.7 40; }
  78.6% { transform: translate(10.99px, 7.49px) rotate(-76.1deg); stroke-dasharray: 1.64 40; }
  82.1% { transform: translate(10.85px, 7.95px) rotate(-74.3deg); stroke-dasharray: 1.57 40; }
  85.7% { transform: translate(10.71px, 8.42px) rotate(-72.4deg); stroke-dasharray: 1.49 40; }
  89.3% { transform: translate(10.61px, 8.76px) rotate(-70.8deg); stroke-dasharray: 1.44 40; }
  92.9% { transform: translate(10.55px, 8.94px) rotate(-69.9deg); stroke-dasharray: 1.41 40; }
  96.4%, 100% { transform: translate(10.54px, 8.99px) rotate(-69.7deg); stroke-dasharray: 1.4 40; }
}
@keyframes la-chart-bell-curve-s7 {
  0% { transform: translate(11.02px, 7.68px) rotate(-56.9deg); stroke-dasharray: 1.36 40; }
  3.6% { transform: translate(11.02px, 7.84px) rotate(-56.3deg); stroke-dasharray: 1.35 40; }
  7.1% { transform: translate(11px, 8.35px) rotate(-54.3deg); stroke-dasharray: 1.29 40; }
  10.7% { transform: translate(10.96px, 9.29px) rotate(-50.2deg); stroke-dasharray: 1.2 40; }
  14.3% { transform: translate(10.92px, 10.57px) rotate(-43.5deg); stroke-dasharray: 1.08 40; }
  17.9% { transform: translate(10.87px, 11.92px) rotate(-34.8deg); stroke-dasharray: 0.98 40; }
  21.4% { transform: translate(10.83px, 12.99px) rotate(-26.8deg); stroke-dasharray: 0.92 40; }
  25% { transform: translate(10.8px, 13.68px) rotate(-21deg); stroke-dasharray: 0.89 40; }
  28.6% { transform: translate(10.79px, 13.98px) rotate(-18.4deg); stroke-dasharray: 0.88 40; }
  32.1%, 35.7% { transform: translate(10.79px, 14px) rotate(-18.2deg); stroke-dasharray: 0.88 40; }
  39.3% { transform: translate(10.82px, 13.64px) rotate(-21.5deg); stroke-dasharray: 0.88 40; }
  42.9% { transform: translate(11px, 11.49px) rotate(-39.4deg); stroke-dasharray: 0.98 40; }
  46.4% { transform: translate(11.31px, 7.82px) rotate(-60.5deg); stroke-dasharray: 1.29 40; }
  50% { transform: translate(11.46px, 6.1px) rotate(-66.9deg); stroke-dasharray: 1.48 40; }
  53.6% { transform: translate(11.52px, 5.4px) rotate(-69deg); stroke-dasharray: 1.56 40; }
  57.1% { transform: translate(11.54px, 5.19px) rotate(-69.6deg); stroke-dasharray: 1.58 40; }
  60.7%, 67.9% { transform: translate(11.54px, 5.18px) rotate(-69.6deg); stroke-dasharray: 1.59 40; }
  71.4% { transform: translate(11.52px, 5.25px) rotate(-69.4deg); stroke-dasharray: 1.58 40; }
  75% { transform: translate(11.48px, 5.48px) rotate(-68.3deg); stroke-dasharray: 1.56 40; }
  78.6% { transform: translate(11.39px, 5.9px) rotate(-66.3deg); stroke-dasharray: 1.51 40; }
  82.1% { transform: translate(11.28px, 6.44px) rotate(-63.7deg); stroke-dasharray: 1.46 40; }
  85.7% { transform: translate(11.16px, 7px) rotate(-60.7deg); stroke-dasharray: 1.42 40; }
  89.3% { transform: translate(11.08px, 7.4px) rotate(-58.5deg); stroke-dasharray: 1.39 40; }
  92.9% { transform: translate(11.04px, 7.62px) rotate(-57.2deg); stroke-dasharray: 1.37 40; }
  96.4%, 100% { transform: translate(11.02px, 7.68px) rotate(-56.9deg); stroke-dasharray: 1.36 40; }
}
@keyframes la-chart-bell-curve-s8 {
  0% { transform: translate(11.77px, 6.53px) rotate(-23.4deg); stroke-dasharray: 1.34 40; }
  3.6% { transform: translate(11.77px, 6.72px) rotate(-23deg); stroke-dasharray: 1.34 40; }
  7.1% { transform: translate(11.75px, 7.3px) rotate(-21.5deg); stroke-dasharray: 1.34 40; }
  10.7% { transform: translate(11.73px, 8.37px) rotate(-18.7deg); stroke-dasharray: 1.34 40; }
  14.3% { transform: translate(11.7px, 9.83px) rotate(-15deg); stroke-dasharray: 1.34 40; }
  17.9% { transform: translate(11.67px, 11.36px) rotate(-11.1deg); stroke-dasharray: 1.35 40; }
  21.4% { transform: translate(11.65px, 12.57px) rotate(-8.1deg); stroke-dasharray: 1.37 40; }
  25% { transform: translate(11.63px, 13.36px) rotate(-6.2deg); stroke-dasharray: 1.38 40; }
  28.6% { transform: translate(11.62px, 13.7px) rotate(-5.4deg); stroke-dasharray: 1.38 40; }
  32.1%, 35.7% { transform: translate(11.62px, 13.73px) rotate(-5.3deg); stroke-dasharray: 1.38 40; }
  39.3% { transform: translate(11.64px, 13.32px) rotate(-6.3deg); stroke-dasharray: 1.37 40; }
  42.9% { transform: translate(11.76px, 10.87px) rotate(-13.1deg); stroke-dasharray: 1.28 40; }
  46.4% { transform: translate(11.95px, 6.7px) rotate(-26.5deg); stroke-dasharray: 1.17 40; }
  50% { transform: translate(12.04px, 4.74px) rotate(-33.5deg); stroke-dasharray: 1.15 40; }
  53.6% { transform: translate(12.08px, 3.95px) rotate(-36.4deg); stroke-dasharray: 1.14 40; }
  57.1% { transform: translate(12.09px, 3.7px) rotate(-37.3deg); stroke-dasharray: 1.14 40; }
  60.7%, 67.9% { transform: translate(12.09px, 3.69px) rotate(-37.3deg); stroke-dasharray: 1.14 40; }
  71.4% { transform: translate(12.08px, 3.77px) rotate(-36.9deg); stroke-dasharray: 1.15 40; }
  75% { transform: translate(12.05px, 4.03px) rotate(-35.4deg); stroke-dasharray: 1.16 40; }
  78.6% { transform: translate(12px, 4.51px) rotate(-32.8deg); stroke-dasharray: 1.19 40; }
  82.1% { transform: translate(11.93px, 5.13px) rotate(-29.7deg); stroke-dasharray: 1.23 40; }
  85.7% { transform: translate(11.86px, 5.76px) rotate(-26.8deg); stroke-dasharray: 1.28 40; }
  89.3% { transform: translate(11.8px, 6.22px) rotate(-24.7deg); stroke-dasharray: 1.32 40; }
  92.9% { transform: translate(11.78px, 6.47px) rotate(-23.7deg); stroke-dasharray: 1.34 40; }
  96.4%, 100% { transform: translate(11.77px, 6.53px) rotate(-23.4deg); stroke-dasharray: 1.34 40; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bell-curve .la-chart-bell-curve__real, .la-chart-bell-curve .la-chart-bell-curve__fx-s0, .la-chart-bell-curve .la-chart-bell-curve__fx-s1, .la-chart-bell-curve .la-chart-bell-curve__fx-s2, .la-chart-bell-curve .la-chart-bell-curve__fx-s3, .la-chart-bell-curve .la-chart-bell-curve__fx-s4, .la-chart-bell-curve .la-chart-bell-curve__fx-s5, .la-chart-bell-curve .la-chart-bell-curve__fx-s6, .la-chart-bell-curve .la-chart-bell-curve__fx-s7, .la-chart-bell-curve .la-chart-bell-curve__fx-s8 { animation: none !important; } }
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
    </svg>
  )
}

export default ChartBellCurveIcon
