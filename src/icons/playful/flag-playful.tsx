import { type SVGProps, useId } from 'react'

export interface FlagPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The finish line! Shared by the flags: the wind gets up and real waves run out along the cloth from the pole (a
// stand-in cut into strips that ride up and down, edge to edge; the pole stands still). With the first gust it turns
// into the chequered flag, waved for the winner, and the last wave carries the chequers off again.
const css = `
.la-flag-playful .la-flag-playful__fx-cloth-1 { transform-box: view-box; transform-origin: 4px 0; }
.la-flag-playful .la-flag-playful__fx-cloth-2 { transform-box: view-box; transform-origin: 6.1px 0; }
.la-flag-playful .la-flag-playful__fx-cloth-3 { transform-box: view-box; transform-origin: 8.35px 0; }
.la-flag-playful .la-flag-playful__fx-cloth-4 { transform-box: view-box; transform-origin: 10.2px 0; }
.la-flag-playful .la-flag-playful__fx-cloth-5 { transform-box: view-box; transform-origin: 12px 0; }
.la-flag-playful .la-flag-playful__fx-cloth-6 { transform-box: view-box; transform-origin: 13.8px 0; }
.la-flag-playful .la-flag-playful__fx-cloth-7 { transform-box: view-box; transform-origin: 15.65px 0; }
.la-flag-playful .la-flag-playful__fx-cloth-8 { transform-box: view-box; transform-origin: 17.8px 0; }
.la-flag-playful .la-flag-playful__fx-cloth { opacity: 0; }
.la-flag-playful .la-flag-playful__fx-check { opacity: 0; }
.la-flag-playful:hover .la-flag-playful__cloth, .la-flag-playful.la-on .la-flag-playful__cloth { animation: la-flag-playful-swap 1.3s steps(1, end) both; }
.la-flag-playful:hover .la-flag-playful__sweep, .la-flag-playful.la-on .la-flag-playful__sweep { animation: la-flag-playful-sweep 1.3s both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth-1, .la-flag-playful.la-on .la-flag-playful__fx-cloth-1 { animation: la-flag-playful-wave-1 1.3s linear both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth-2, .la-flag-playful.la-on .la-flag-playful__fx-cloth-2 { animation: la-flag-playful-wave-2 1.3s linear both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth-3, .la-flag-playful.la-on .la-flag-playful__fx-cloth-3 { animation: la-flag-playful-wave-3 1.3s linear both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth-4, .la-flag-playful.la-on .la-flag-playful__fx-cloth-4 { animation: la-flag-playful-wave-4 1.3s linear both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth-5, .la-flag-playful.la-on .la-flag-playful__fx-cloth-5 { animation: la-flag-playful-wave-5 1.3s linear both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth-6, .la-flag-playful.la-on .la-flag-playful__fx-cloth-6 { animation: la-flag-playful-wave-6 1.3s linear both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth-7, .la-flag-playful.la-on .la-flag-playful__fx-cloth-7 { animation: la-flag-playful-wave-7 1.3s linear both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth-8, .la-flag-playful.la-on .la-flag-playful__fx-cloth-8 { animation: la-flag-playful-wave-8 1.3s linear both; }
.la-flag-playful:hover .la-flag-playful__fx-cloth, .la-flag-playful.la-on .la-flag-playful__fx-cloth { animation: la-flag-playful-show 1.3s steps(1, end) both; }
.la-flag-playful:hover .la-flag-playful__fx-check, .la-flag-playful.la-on .la-flag-playful__fx-check { animation: la-flag-playful-show 1.3s steps(1, end) both; }
@keyframes la-flag-playful-swap {
  0% { opacity: 1; }
  1.54% { opacity: 0; }
  95.46% { opacity: 1; }
}
@keyframes la-flag-playful-sweep {
  0%, 7.69% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  29.23%, 67.69% { transform: translateX(20px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88.46% { transform: translateX(40px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-flag-playful-wave-1 {
  0%, 1.54% { transform: none; }
  6.23% { transform: skewY(-0.5deg); }
  10.92% { transform: none; }
  15.62% { transform: skewY(4.1deg); }
  20.31% { transform: skewY(9.7deg); }
  25% { transform: skewY(13.9deg); }
  29.69% { transform: skewY(12.4deg); }
  34.38% { transform: skewY(4.1deg); }
  39.08% { transform: skewY(-4.6deg); }
  43.77% { transform: skewY(-4.9deg); }
  48.46% { transform: skewY(4.1deg); }
  53.15% { transform: skewY(12.6deg); }
  57.85% { transform: skewY(13.7deg); }
  62.54% { transform: skewY(8.1deg); }
  67.23% { transform: skewY(0.8deg); }
  71.92% { transform: skewY(-4.4deg); }
  76.62% { transform: skewY(-6deg); }
  81.31% { transform: skewY(-5.4deg); }
  86% { transform: skewY(-3deg); }
  90.69% { transform: skewY(-0.8deg); }
  95.38%, 100% { transform: none; }
}
@keyframes la-flag-playful-wave-2 {
  0%, 1.54% { transform: none; }
  6.23% { transform: translateY(-0.02px) skewY(-3deg); }
  10.92% { transform: skewY(-9.3deg); }
  15.62% { transform: translateY(0.15px) skewY(-11.2deg); }
  20.31% { transform: translateY(0.36px) skewY(-3.4deg); }
  25% { transform: translateY(0.52px) skewY(13.3deg); }
  29.69% { transform: translateY(0.46px) skewY(29.3deg); }
  34.38% { transform: translateY(0.15px) skewY(32.2deg); }
  39.08% { transform: translateY(-0.17px) skewY(17.8deg); }
  43.77% { transform: translateY(-0.18px) skewY(-5.4deg); }
  48.46% { transform: translateY(0.15px) skewY(-11.2deg); }
  53.15% { transform: translateY(0.47px) skewY(5.3deg); }
  57.85% { transform: translateY(0.51px) skewY(25.5deg); }
  62.54% { transform: translateY(0.3px) skewY(32.9deg); }
  67.23% { transform: translateY(0.03px) skewY(29.4deg); }
  71.92% { transform: translateY(-0.16px) skewY(19.3deg); }
  76.62% { transform: translateY(-0.22px) skewY(7.5deg); }
  81.31% { transform: translateY(-0.2px) skewY(-0.7deg); }
  86% { transform: translateY(-0.11px) skewY(-2.9deg); }
  90.69% { transform: translateY(-0.03px) skewY(-1.2deg); }
  95.38%, 100% { transform: none; }
}
@keyframes la-flag-playful-wave-3 {
  0%, 1.54% { transform: none; }
  6.23% { transform: translateY(-0.14px) skewY(-1.5deg); }
  10.92% { transform: translateY(-0.37px) skewY(-8.8deg); }
  15.62% { transform: translateY(-0.3px) skewY(-21.7deg); }
  20.31% { transform: translateY(0.23px) skewY(-31.1deg); }
  25% { transform: translateY(1.05px) skewY(-30.2deg); }
  29.69% { transform: translateY(1.72px) skewY(-12.1deg); }
  34.38% { transform: translateY(1.57px) skewY(17.9deg); }
  39.08% { transform: translateY(0.55px) skewY(28.3deg); }
  43.77% { transform: translateY(-0.39px) skewY(10.4deg); }
  48.46% { transform: translateY(-0.3px) skewY(-21.7deg); }
  53.15% { transform: translateY(0.68px) skewY(-32.3deg); }
  57.85% { transform: translateY(1.58px) skewY(-19.9deg); }
  62.54% { transform: translateY(1.76px) skewY(6.5deg); }
  67.23% { transform: translateY(1.3px) skewY(24.5deg); }
  71.92% { transform: translateY(0.63px) skewY(28.6deg); }
  76.62% { transform: translateY(0.08px) skewY(24.3deg); }
  81.31% { transform: translateY(-0.23px) skewY(15.9deg); }
  86% { transform: translateY(-0.22px) skewY(6.7deg); }
  90.69% { transform: translateY(-0.08px) skewY(1.4deg); }
  95.38%, 100% { transform: none; }
}
@keyframes la-flag-playful-wave-4 {
  0%, 1.54% { transform: none; }
  6.23% { transform: translateY(-0.19px) skewY(3.2deg); }
  10.92% { transform: translateY(-0.65px) skewY(5.4deg); }
  15.62% { transform: translateY(-1.03px) skewY(-4deg); }
  20.31% { transform: translateY(-0.89px) skewY(-23.9deg); }
  25% { transform: translateY(-0.03px) skewY(-40.3deg); }
  29.69% { transform: translateY(1.33px) skewY(-44.4deg); }
  34.38% { transform: translateY(2.16px) skewY(-31.1deg); }
  39.08% { transform: translateY(1.55px) skewY(1.3deg); }
  43.77% { transform: translateY(-0.05px) skewY(16.4deg); }
  48.46% { transform: translateY(-1.03px) skewY(-4.2deg); }
  53.15% { transform: translateY(-0.49px) skewY(-34.5deg); }
  57.85% { transform: translateY(0.91px) skewY(-44.8deg); }
  62.54% { transform: translateY(1.97px) skewY(-39.2deg); }
  67.23% { transform: translateY(2.14px) skewY(-21.7deg); }
  71.92% { transform: translateY(1.64px) skewY(-0.8deg); }
  76.62% { transform: translateY(0.91px) skewY(12.1deg); }
  81.31% { transform: translateY(0.3px) skewY(15.4deg); }
  86% { transform: skewY(10.1deg); }
  90.69% { transform: translateY(-0.03px) skewY(3.2deg); }
  95.38%, 100% { transform: none; }
}
@keyframes la-flag-playful-wave-5 {
  0%, 1.54% { transform: none; }
  6.23% { transform: translateY(-0.09px) skewY(4.9deg); }
  10.92% { transform: translateY(-0.48px) skewY(14deg); }
  15.62% { transform: translateY(-1.16px) skewY(15.5deg); }
  20.31% { transform: translateY(-1.69px) skewY(2.4deg); }
  25% { transform: translateY(-1.55px) skewY(-23.5deg); }
  29.69% { transform: translateY(-0.43px) skewY(-42.5deg); }
  34.38% { transform: translateY(1.08px) skewY(-44.3deg); }
  39.08% { transform: translateY(1.59px) skewY(-24.6deg); }
  43.77% { transform: translateY(0.48px) skewY(9.7deg); }
  48.46% { transform: translateY(-1.16px) skewY(15.6deg); }
  53.15% { transform: translateY(-1.73px) skewY(-11.7deg); }
  57.85% { transform: translateY(-0.87px) skewY(-38.4deg); }
  62.54% { transform: translateY(0.5px) skewY(-45.7deg); }
  67.23% { transform: translateY(1.42px) skewY(-40.7deg); }
  71.92% { transform: translateY(1.61px) skewY(-26.8deg); }
  76.62% { transform: translateY(1.3px) skewY(-9.6deg); }
  81.31% { transform: translateY(0.79px) skewY(2.9deg); }
  86% { transform: translateY(0.32px) skewY(5.3deg); }
  90.69% { transform: translateY(0.07px) skewY(2.2deg); }
  95.38%, 100% { transform: none; }
}
@keyframes la-flag-playful-wave-6 {
  0%, 1.54% { transform: none; }
  6.23% { transform: translateY(0.07px) skewY(3.9deg); }
  10.92% { transform: translateY(-0.03px) skewY(14.9deg); }
  15.62% { transform: translateY(-0.66px) skewY(25.5deg); }
  20.31% { transform: translateY(-1.61px) skewY(26.8deg); }
  25% { transform: translateY(-2.33px) skewY(12.9deg); }
  29.69% { transform: translateY(-2.08px) skewY(-18.4deg); }
  34.38% { transform: translateY(-0.68px) skewY(-38.6deg); }
  39.08% { transform: translateY(0.77px) skewY(-34.7deg); }
  43.77% { transform: translateY(0.79px) skewY(-3deg); }
  48.46% { transform: translateY(-0.66px) skewY(25.4deg); }
  53.15% { transform: translateY(-2.1px) skewY(21.5deg); }
  57.85% { transform: translateY(-2.3px) skewY(-8.2deg); }
  62.54% { transform: translateY(-1.34px) skewY(-33.4deg); }
  67.23% { transform: translateY(-0.13px) skewY(-40deg); }
  71.92% { transform: translateY(0.7px) skewY(-35.7deg); }
  76.62% { transform: translateY(0.99px) skewY(-24.6deg); }
  81.31% { transform: translateY(0.88px) skewY(-11.4deg); }
  86% { transform: translateY(0.49px) skewY(-2.6deg); }
  90.69% { transform: translateY(0.14px) skewY(0.1deg); }
  95.38%, 100% { transform: none; }
}
@keyframes la-flag-playful-wave-7 {
  0%, 1.54% { transform: none; }
  6.23% { transform: translateY(0.19px) skewY(0.2deg); }
  10.92% { transform: translateY(0.46px) skewY(6.4deg); }
  15.62% { transform: translateY(0.22px) skewY(21.7deg); }
  20.31% { transform: translateY(-0.68px) skewY(35.5deg); }
  25% { transform: translateY(-1.91px) skewY(39.9deg); }
  29.69% { transform: translateY(-2.69px) skewY(27.9deg); }
  34.38% { transform: translateY(-2.16px) skewY(-5.8deg); }
  39.08% { transform: translateY(-0.52px) skewY(-27.4deg); }
  43.77% { transform: translateY(0.69px) skewY(-15.2deg); }
  48.46% { transform: translateY(0.22px) skewY(21.8deg); }
  53.15% { transform: translateY(-1.37px) skewY(39.6deg); }
  57.85% { transform: translateY(-2.56px) skewY(33.9deg); }
  62.54% { transform: translateY(-2.56px) skewY(9.5deg); }
  67.23% { transform: translateY(-1.68px) skewY(-16.3deg); }
  71.92% { transform: translateY(-0.63px) skewY(-27deg); }
  76.62% { transform: translateY(0.15px) skewY(-26.6deg); }
  81.31% { transform: translateY(0.51px) skewY(-20deg); }
  86% { transform: translateY(0.4px) skewY(-9.7deg); }
  90.69% { transform: translateY(0.14px) skewY(-2.6deg); }
  95.38%, 100% { transform: none; }
}
@keyframes la-flag-playful-wave-8 {
  0%, 1.54% { transform: none; }
  6.23% { transform: translateY(0.2px) skewY(-3.4deg); }
  10.92% { transform: translateY(0.7px) skewY(-6.8deg); }
  15.62% { transform: translateY(1.08px) skewY(2.2deg); }
  20.31% { transform: translateY(0.86px) skewY(23.4deg); }
  25% { transform: translateY(-0.11px) skewY(41.3deg); }
  29.69% { transform: translateY(-1.56px) skewY(46.6deg); }
  34.38% { transform: translateY(-2.37px) skewY(35deg); }
  39.08% { transform: translateY(-1.63px) skewY(1.8deg); }
  43.77% { transform: translateY(0.1px) skewY(-17deg); }
  48.46% { transform: translateY(1.08px) skewY(2.2deg); }
  53.15% { transform: translateY(0.41px) skewY(34.7deg); }
  57.85% { transform: translateY(-1.12px) skewY(46.5deg); }
  62.54% { transform: translateY(-2.2px) skewY(42.5deg); }
  67.23% { transform: translateY(-2.31px) skewY(25.9deg); }
  71.92% { transform: translateY(-1.72px) skewY(4deg); }
  76.62% { transform: translateY(-0.93px) skewY(-10.6deg); }
  81.31% { transform: translateY(-0.27px) skewY(-15.2deg); }
  86% { transform: translateY(0.03px) skewY(-10.3deg); }
  90.69% { transform: translateY(0.04px) skewY(-3.2deg); }
  95.38%, 100% { transform: none; }
}
@keyframes la-flag-playful-show {
  0% { opacity: 0; }
  1.54% { opacity: 1; }
  95.46%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flag-playful .la-flag-playful__cloth, .la-flag-playful .la-flag-playful__sweep, .la-flag-playful .la-flag-playful__fx-cloth-1, .la-flag-playful .la-flag-playful__fx-cloth-2, .la-flag-playful .la-flag-playful__fx-cloth-3, .la-flag-playful .la-flag-playful__fx-cloth-4, .la-flag-playful .la-flag-playful__fx-cloth-5, .la-flag-playful .la-flag-playful__fx-cloth-6, .la-flag-playful .la-flag-playful__fx-cloth-7, .la-flag-playful .la-flag-playful__fx-cloth-8, .la-flag-playful .la-flag-playful__fx-cloth, .la-flag-playful .la-flag-playful__fx-check { animation: none !important; } }
`

export function FlagPlayfulIcon({ size = 24, animate, className, ...props }: FlagPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windId = `la-flag-playful-wind-${uid}`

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
      className={`la-flag-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={windId}>
          <rect className="la-flag-playful__sweep" x="-18" y="-2" width="20" height="28" />
        </clipPath>
      </defs>
      <path className="la-flag-playful__cloth" d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
      <g className="la-flag-playful__fx-cloth">
        <path className="la-flag-playful__fx-cloth-pole" d="M4 22V4" />
        <g fill="currentColor" stroke="none">
          <path className="la-flag-playful__fx-cloth-1" d="M3 4L3.04 3.61L3.18 3.18L3.41 2.79L3.73 2.45L4.26 2.08L4.92 1.71L5.61 1.42L6.3 1.21L6.3 3.3L5.62 3.6L5 4ZM6.3 15.3L5.47 15.69L4.67 16.28L3.33 14.78L4 14.25L4.73 13.81L5.41 13.5L6.3 13.21Z" />
          <path className="la-flag-playful__fx-cloth-2" d="M6.1 1.27L6.69 1.13L7.34 1.03L7.9 1L8.55 1.02L8.55 3.03L7.93 3L7.33 3.05L6.74 3.16L6.1 3.37ZM8.55 15.03L7.92 15L7.32 15.05L6.72 15.17L6.1 15.38L6.1 13.27L6.72 13.12L7.36 13.03L8.55 13.02Z" />
          <path className="la-flag-playful__fx-cloth-3" d="M8.35 1.01L9.37 1.12L10.4 1.36L10.4 3.47L9.32 3.15L8.35 3.01ZM10.4 15.46L9.33 15.15L8.35 15.01L8.35 13.01L9.37 13.12L10.4 13.36Z" />
          <path className="la-flag-playful__fx-cloth-4" d="M10.2 1.31L11.16 1.62L12.2 2.03L12.2 4.21L10.2 3.4ZM12.2 16.16L10.2 15.39L10.2 13.3L11.18 13.61L12.2 14Z" />
          <path className="la-flag-playful__fx-cloth-5" d="M12 1.95L14 2.76L14 4.84L13.1 4.56L12 4.13ZM14 16.75L13.16 16.5L12 16.08L12 13.92L14 14.67Z" />
          <path className="la-flag-playful__fx-cloth-6" d="M13.8 2.69L14.35 2.86L14.89 2.97L15.85 2.98L15.85 4.99L14.86 4.98L13.8 4.79ZM15.85 17L14.9 16.92L13.8 16.7L13.8 14.61L14.87 14.89L15.85 15Z" />
          <path className="la-flag-playful__fx-cloth-7" d="M15.65 2.99L16.41 2.92L17.05 2.78L17.5 2.59L18 2.27L18 4.56L17.5 4.73L16.88 4.87L15.65 4.99ZM18 16.71L16.85 16.95L16.29 16.99L15.65 16.99L15.65 14.99L16.27 14.99L16.87 14.92L17.46 14.78L18 14.58Z" />
          <path className="la-flag-playful__fx-cloth-8" d="M17.8 2.4L18.29 2.13L18.56 2.05L18.92 2L19.46 2.06L20.05 2.3L20.48 2.65L20.66 2.87L20.83 3.19L20.98 3.72L21 4.42L21 14L20.94 14.46L20.82 14.82L20.63 15.15L20.38 15.44L20.12 15.66L19.58 16.02L19 16.33L18.39 16.58L17.8 16.76L17.8 14.66L18.44 14.37L19 14L19.02 4.01L18.99 4L18.36 4.39L17.8 4.63Z" />
        </g>
      </g>
      <g clipPath={`url(#${windId})`}>
        <g className="la-flag-playful__fx-check" fill="currentColor" stroke="none">
          <path className="la-flag-playful__fx-cloth-1" d="M4 3.06L5.45 2.49L6.1 2.32L6.6 2.67L6.6 6.17L6.1 6.52L5.45 6.69L4 7.26ZM4 10.86L5.45 10.29L6.1 10.12L6.6 10.47L6.6 13.97L6.1 14.32L5.45 14.49L4 15.06Z" />
          <path className="la-flag-playful__fx-cloth-2" d="M6.1 2.32L6.9 2.1L8.35 2.01L8.35 6.21L6.9 6.3L6.1 6.52ZM6.1 10.12L6.9 9.9L8.35 9.81L8.35 14.01L6.9 14.1L6.1 14.32Z" />
          <path className="la-flag-playful__fx-cloth-3" d="M8.35 6.21L9.57 6.4L10.2 6.6L10.7 6.95L10.7 9.85L10.2 10.2L9.57 10L8.35 9.81Z" />
          <path className="la-flag-playful__fx-cloth-4" d="M10.2 6.6L10.78 6.78L12 7.26L12 10.86L10.78 10.38L10.2 10.2Z" />
          <path className="la-flag-playful__fx-cloth-5" d="M12 3.06L13.22 3.53L13.8 3.69L14.3 4.04L14.3 7.54L13.8 7.89L13.22 7.73L12 7.26ZM12 10.86L13.22 11.33L13.8 11.49L14.3 11.84L14.3 15.34L13.8 15.69L13.22 15.53L12 15.06Z" />
          <path className="la-flag-playful__fx-cloth-6" d="M13.8 3.69L14.43 3.87L15.65 4L15.65 8.2L14.43 8.07L13.8 7.89ZM13.8 11.49L14.43 11.67L15.65 11.8L15.65 16L14.43 15.87L13.8 15.69Z" />
          <path className="la-flag-playful__fx-cloth-7" d="M15.65 8.2L17.1 8.04L17.8 7.83L18.3 8.18L18.3 11.08L17.8 11.43L17.1 11.64L15.65 11.8Z" />
          <path className="la-flag-playful__fx-cloth-8" d="M17.8 7.83L18.55 7.6L20 7.02L20 10.62L18.55 11.2L17.8 11.43Z" />
        </g>
      </g>
    </svg>
  )
}

export default FlagPlayfulIcon
