import type { SVGProps } from 'react'

export interface XLineTopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scissor lift: the crossed legs fold down flat and the platform sinks with them, then they straighten up and push it to the
// top before settling at rest. The feet stay on the floor; the angles and heights are sampled from the same fold.
const css = `
.la-x-line-top .la-x-line-top__leg-a { transform-box: view-box; transform-origin: 12px 14px; }
.la-x-line-top .la-x-line-top__leg-b { transform-box: view-box; transform-origin: 12px 14px; }
.la-x-line-top:hover .la-x-line-top__platform, .la-x-line-top.la-on .la-x-line-top__platform { animation: la-x-line-top-platform 1.15s linear both; }
.la-x-line-top:hover .la-x-line-top__leg-a, .la-x-line-top.la-on .la-x-line-top__leg-a { animation: la-x-line-top-leg-a 1.15s linear both; }
.la-x-line-top:hover .la-x-line-top__leg-b, .la-x-line-top.la-on .la-x-line-top__leg-b { animation: la-x-line-top-leg-b 1.15s linear both; }
@keyframes la-x-line-top-platform {
  0% { transform: none; }
  4.29% { transform: translateY(0.34px); }
  8.57% { transform: translateY(1.26px); }
  12.86% { transform: translateY(2.61px); }
  17.14% { transform: translateY(4.19px); }
  21.43% { transform: translateY(5.71px); }
  25.71% { transform: translateY(6.87px); }
  30% { transform: translateY(7.32px); }
  38% { transform: translateY(7.32px); }
  42% { transform: translateY(6.68px); }
  46% { transform: translateY(5.06px); }
  50% { transform: translateY(2.97px); }
  54% { transform: translateY(0.9px); }
  58% { transform: translateY(-0.78px); }
  62% { transform: translateY(-1.85px); }
  66% { transform: translateY(-2.23px); }
  75% { transform: translateY(-2.23px); }
  78% { transform: translateY(-2.12px); }
  81% { transform: translateY(-1.84px); }
  84% { transform: translateY(-1.42px); }
  87% { transform: translateY(-0.95px); }
  90% { transform: translateY(-0.49px); }
  93% { transform: translateY(-0.14px); }
  96%, 100% { transform: none; }
}
@keyframes la-x-line-top-leg-a {
  0% { transform: none; }
  4.29% { transform: translateY(0.17px) rotate(1.61deg); }
  8.57% { transform: translateY(0.63px) rotate(5.75deg); }
  12.86% { transform: translateY(1.31px) rotate(11.41deg); }
  17.14% { transform: translateY(2.09px) rotate(17.59deg); }
  21.43% { transform: translateY(2.86px) rotate(23.25deg); }
  25.71% { transform: translateY(3.43px) rotate(27.39deg); }
  30% { transform: translateY(3.66px) rotate(29deg); }
  38% { transform: translateY(3.66px) rotate(29deg); }
  42% { transform: translateY(3.34px) rotate(26.73deg); }
  46% { transform: translateY(2.53px) rotate(20.87deg); }
  50% { transform: translateY(1.49px) rotate(12.86deg); }
  54% { transform: translateY(0.45px) rotate(4.14deg); }
  58% { transform: translateY(-0.39px) rotate(-3.87deg); }
  62% { transform: translateY(-0.93px) rotate(-9.73deg); }
  66% { transform: translateY(-1.12px) rotate(-12deg); }
  75% { transform: translateY(-1.12px) rotate(-12deg); }
  78% { transform: translateY(-1.06px) rotate(-11.34deg); }
  81% { transform: translateY(-0.92px) rotate(-9.62deg); }
  84% { transform: translateY(-0.71px) rotate(-7.28deg); }
  87% { transform: translateY(-0.47px) rotate(-4.72deg); }
  90% { transform: translateY(-0.24px) rotate(-2.38deg); }
  93% { transform: translateY(-0.07px) rotate(-0.66deg); }
  96%, 100% { transform: none; }
}
@keyframes la-x-line-top-leg-b {
  0% { transform: none; }
  4.29% { transform: translateY(0.17px) rotate(-1.61deg); }
  8.57% { transform: translateY(0.63px) rotate(-5.75deg); }
  12.86% { transform: translateY(1.31px) rotate(-11.41deg); }
  17.14% { transform: translateY(2.09px) rotate(-17.59deg); }
  21.43% { transform: translateY(2.86px) rotate(-23.25deg); }
  25.71% { transform: translateY(3.43px) rotate(-27.39deg); }
  30% { transform: translateY(3.66px) rotate(-29deg); }
  38% { transform: translateY(3.66px) rotate(-29deg); }
  42% { transform: translateY(3.34px) rotate(-26.73deg); }
  46% { transform: translateY(2.53px) rotate(-20.87deg); }
  50% { transform: translateY(1.49px) rotate(-12.86deg); }
  54% { transform: translateY(0.45px) rotate(-4.14deg); }
  58% { transform: translateY(-0.39px) rotate(3.87deg); }
  62% { transform: translateY(-0.93px) rotate(9.73deg); }
  66% { transform: translateY(-1.12px) rotate(12deg); }
  75% { transform: translateY(-1.12px) rotate(12deg); }
  78% { transform: translateY(-1.06px) rotate(11.34deg); }
  81% { transform: translateY(-0.92px) rotate(9.62deg); }
  84% { transform: translateY(-0.71px) rotate(7.28deg); }
  87% { transform: translateY(-0.47px) rotate(4.72deg); }
  90% { transform: translateY(-0.24px) rotate(2.38deg); }
  93% { transform: translateY(-0.07px) rotate(0.66deg); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-x-line-top .la-x-line-top__platform, .la-x-line-top .la-x-line-top__leg-a, .la-x-line-top .la-x-line-top__leg-b { animation: none !important; } }
`

export function XLineTopIcon({ size = 24, animate, className, ...props }: XLineTopIconProps) {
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
      className={`la-x-line-top${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-x-line-top__platform" d="M18 4H6" />
      <path className="la-x-line-top__leg-a" d="M18 8 6 20" />
      <path className="la-x-line-top__leg-b" d="m6 8 12 12" />
    </svg>
  )
}

export default XLineTopIcon
