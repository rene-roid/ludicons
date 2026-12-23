import type { SVGProps } from 'react'

export interface TangentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A bezier point at work: both handles are pulled into the curve and become one solid point, which runs down the curve, races
// back up and, where it lets go, shoots the two handles out along the tangent. They land solid, then open into rings.
const css = `
.la-tangent .la-tangent__fx-point { opacity: 0; }
.la-tangent:hover .la-tangent__up, .la-tangent.la-on .la-tangent__up { animation: la-tangent-up 1.1s linear both, la-tangent-solid 1.1s step-end both; }
.la-tangent:hover .la-tangent__down, .la-tangent.la-on .la-tangent__down { animation: la-tangent-down 1.1s linear both, la-tangent-solid 1.1s step-end both; }
.la-tangent:hover .la-tangent__line, .la-tangent.la-on .la-tangent__line { animation: la-tangent-line 1.1s linear both; }
.la-tangent:hover .la-tangent__fx-point, .la-tangent.la-on .la-tangent__fx-point { animation: la-tangent-run 1.1s linear both; }
@keyframes la-tangent-up {
  0% { transform: none; }
  2.86% { transform: translate(-0.2px, 0.2px); }
  5.71% { transform: translate(-0.68px, 0.68px); }
  8.57% { transform: translate(-1.41px, 1.41px); }
  11.43% { transform: translate(-2.37px, 2.37px); }
  14.29% { transform: translate(-3.55px, 3.55px); }
  17.14% { transform: translate(-4.93px, 4.93px); }
  20% { transform: translate(-6.5px, 6.5px); }
  62% { transform: translate(-6.5px, 6.5px); }
  64.57% { transform: translate(-4.09px, 4.09px); }
  67.14% { transform: translate(-2.37px, 2.37px); }
  69.71% { transform: translate(-1.21px, 1.21px); }
  72.29% { transform: translate(-0.51px, 0.51px); }
  74.86% { transform: translate(-0.15px, 0.15px); }
  77.43% { transform: translate(-0.02px, 0.02px); }
  80%, 100% { transform: none; }
}
@keyframes la-tangent-down {
  0% { transform: none; }
  2.86% { transform: translate(0.2px, -0.2px); }
  5.71% { transform: translate(0.68px, -0.68px); }
  8.57% { transform: translate(1.41px, -1.41px); }
  11.43% { transform: translate(2.37px, -2.37px); }
  14.29% { transform: translate(3.55px, -3.55px); }
  17.14% { transform: translate(4.93px, -4.93px); }
  20% { transform: translate(6.5px, -6.5px); }
  62% { transform: translate(6.5px, -6.5px); }
  64.57% { transform: translate(4.09px, -4.09px); }
  67.14% { transform: translate(2.37px, -2.37px); }
  69.71% { transform: translate(1.21px, -1.21px); }
  72.29% { transform: translate(0.51px, -0.51px); }
  74.86% { transform: translate(0.15px, -0.15px); }
  77.43% { transform: translate(0.02px, -0.02px); }
  80%, 100% { transform: none; }
}
@keyframes la-tangent-solid {
  0% { fill: none; }
  14% { fill: currentColor; visibility: visible; }
  20% { fill: currentColor; visibility: hidden; }
  62% { fill: currentColor; visibility: visible; }
  90%, 100% { fill: none; visibility: visible; }
}
@keyframes la-tangent-line {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  2.86% { opacity: 1; stroke-dasharray: 0.962 2; stroke-dashoffset: -0.019; }
  5.71% { opacity: 1; stroke-dasharray: 0.866 2; stroke-dashoffset: -0.067; }
  8.57% { opacity: 1; stroke-dasharray: 0.722 2; stroke-dashoffset: -0.139; }
  11.43% { opacity: 1; stroke-dasharray: 0.533 2; stroke-dashoffset: -0.233; }
  14.29% { opacity: 1; stroke-dasharray: 0.303 2; stroke-dashoffset: -0.349; }
  17.14% { opacity: 1; stroke-dasharray: 0.032 2; stroke-dashoffset: -0.484; }
  20% { opacity: 0; stroke-dasharray: 0.000 2; stroke-dashoffset: -0.500; }
  62% { opacity: 0; stroke-dasharray: 0.000 2; stroke-dashoffset: -0.500; }
  64.57% { opacity: 1; stroke-dasharray: 0.195 2; stroke-dashoffset: -0.402; }
  67.14% { opacity: 1; stroke-dasharray: 0.534 2; stroke-dashoffset: -0.233; }
  69.71% { opacity: 1; stroke-dasharray: 0.762 2; stroke-dashoffset: -0.119; }
  72.29% { opacity: 1; stroke-dasharray: 0.899 2; stroke-dashoffset: -0.050; }
  74.86% { opacity: 1; stroke-dasharray: 0.970 2; stroke-dashoffset: -0.015; }
  77.43% { opacity: 1; stroke-dasharray: 0.996 2; stroke-dashoffset: -0.002; }
  80%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-tangent-run {
  0%, 19.5% { opacity: 0; transform: none; animation-timing-function: steps(1, start); }
  20% { opacity: 1; transform: none; }
  22.75% { opacity: 1; transform: translate(-0.25px, 0.3px); }
  25.5% { opacity: 1; transform: translate(-0.66px, 1.23px); }
  28.25% { opacity: 1; transform: translate(-0.82px, 2.66px); }
  31% { opacity: 1; transform: translate(-0.69px, 4.3px); }
  33.75% { opacity: 1; transform: translate(-0.38px, 5.93px); }
  36.5% { opacity: 1; transform: translate(-0.01px, 7.32px); }
  39.25% { opacity: 1; transform: translate(0.29px, 8.29px); }
  42% { opacity: 1; transform: translate(0.41px, 8.66px); }
  44.5% { opacity: 1; transform: translate(0.35px, 8.46px); }
  47% { opacity: 1; transform: translate(0.18px, 7.95px); }
  49.5% { opacity: 1; transform: translate(-0.05px, 7.19px); }
  52% { opacity: 1; transform: translate(-0.32px, 6.18px); }
  54.5% { opacity: 1; transform: translate(-0.59px, 4.93px); }
  57% { opacity: 1; transform: translate(-0.79px, 3.44px); }
  59.5% { opacity: 1; transform: translate(-0.76px, 1.74px); }
  62% { opacity: 1; transform: none; }
  66% { opacity: 1; transform: none; animation-timing-function: steps(1, start); }
  66.5%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tangent .la-tangent__up, .la-tangent .la-tangent__down, .la-tangent .la-tangent__line, .la-tangent .la-tangent__fx-point { animation: none !important; } }
`

export function TangentIcon({ size = 24, animate, className, ...props }: TangentIconProps) {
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
      className={`la-tangent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-tangent__up" cx="17" cy="4" r="2" />
      <path className="la-tangent__line" pathLength={1} d="M15.59 5.41 5.41 15.59" />
      <circle className="la-tangent__down" cx="4" cy="17" r="2" />
      <path d="M12 22s-4-9-1.5-11.5S22 12 22 12" />
      <circle className="la-tangent__fx-point" fill="currentColor" stroke="none" cx="10.5" cy="10.5" r="3" />
    </svg>
  )
}

export default TangentIcon
