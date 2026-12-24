import { type SVGProps, useId } from 'react'

export interface FlagOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Race called off. Shared by the flags: the wind gets up and real waves run out along the cloth from the pole (a
// stand-in cut into strips that ride up and down, edge to edge; the pole stands still). The slash pulls out and the
// cut cloth heals, and it is waved as the chequered flag; then the slash strikes across it, the chequers are gone,
// the wind drops dead and the flag is knocked back into its cut-up self.
const css = `
.la-flag-off-playful .la-flag-off-playful__fx-cloth-1 { transform-box: view-box; transform-origin: 4px 0; }
.la-flag-off-playful .la-flag-off-playful__fx-cloth-2 { transform-box: view-box; transform-origin: 6.1px 0; }
.la-flag-off-playful .la-flag-off-playful__fx-cloth-3 { transform-box: view-box; transform-origin: 8.35px 0; }
.la-flag-off-playful .la-flag-off-playful__fx-cloth-4 { transform-box: view-box; transform-origin: 10.2px 0; }
.la-flag-off-playful .la-flag-off-playful__fx-cloth-5 { transform-box: view-box; transform-origin: 12px 0; }
.la-flag-off-playful .la-flag-off-playful__fx-cloth-6 { transform-box: view-box; transform-origin: 13.8px 0; }
.la-flag-off-playful .la-flag-off-playful__fx-cloth-7 { transform-box: view-box; transform-origin: 15.65px 0; }
.la-flag-off-playful .la-flag-off-playful__fx-cloth-8 { transform-box: view-box; transform-origin: 17.8px 0; }
.la-flag-off-playful .la-flag-off-playful__fx-cloth { opacity: 0; }
.la-flag-off-playful .la-flag-off-playful__fx-check { opacity: 0; }
.la-flag-off-playful:hover .la-flag-off-playful__jolt, .la-flag-off-playful.la-on .la-flag-off-playful__jolt { animation: la-flag-off-playful-jolt 1.1s both; }
.la-flag-off-playful:hover .la-flag-off-playful__cloth, .la-flag-off-playful.la-on .la-flag-off-playful__cloth { animation: la-flag-off-playful-swap 1.1s steps(1, end) both; }
.la-flag-off-playful:hover .la-flag-off-playful__sweep, .la-flag-off-playful.la-on .la-flag-off-playful__sweep { animation: la-flag-off-playful-sweep 1.1s both; }
.la-flag-off-playful:hover .la-flag-off-playful__slash, .la-flag-off-playful.la-on .la-flag-off-playful__slash { animation: la-flag-off-playful-slash 1.1s both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth-1, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth-1 { animation: la-flag-off-playful-wave-1 1.1s linear both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth-2, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth-2 { animation: la-flag-off-playful-wave-2 1.1s linear both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth-3, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth-3 { animation: la-flag-off-playful-wave-3 1.1s linear both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth-4, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth-4 { animation: la-flag-off-playful-wave-4 1.1s linear both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth-5, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth-5 { animation: la-flag-off-playful-wave-5 1.1s linear both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth-6, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth-6 { animation: la-flag-off-playful-wave-6 1.1s linear both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth-7, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth-7 { animation: la-flag-off-playful-wave-7 1.1s linear both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth-8, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth-8 { animation: la-flag-off-playful-wave-8 1.1s linear both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-cloth, .la-flag-off-playful.la-on .la-flag-off-playful__fx-cloth { animation: la-flag-off-playful-show 1.1s steps(1, end) both; }
.la-flag-off-playful:hover .la-flag-off-playful__fx-check, .la-flag-off-playful.la-on .la-flag-off-playful__fx-check { animation: la-flag-off-playful-show 1.1s steps(1, end) both; }
@keyframes la-flag-off-playful-swap {
  0% { opacity: 1; }
  10.91% { opacity: 0; }
  72.82% { opacity: 1; }
}
@keyframes la-flag-off-playful-sweep {
  0%, 12.73% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  34.55% { transform: translateX(20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-flag-off-playful-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  11% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  66.36% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.64%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-flag-off-playful-jolt {
  0%, 72.73% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.27% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-flag-off-playful-wave-1 {
  0%, 10.91% { transform: none; }
  16% { transform: skewY(-0.3deg); }
  21.09% { transform: skewY(0.3deg); }
  26.18% { transform: skewY(4.1deg); }
  31.27% { transform: skewY(9.7deg); }
  36.36% { transform: skewY(13.9deg); }
  41.45% { transform: skewY(12.4deg); }
  46.55% { transform: skewY(4.1deg); }
  51.64% { transform: skewY(-4.6deg); }
  56.73% { transform: skewY(-4.9deg); }
  61.82% { transform: skewY(4.1deg); }
  66.91% { transform: skewY(12.6deg); }
  72% { transform: skewY(13.7deg); }
  72.73%, 100% { transform: skewY(13.1deg); }
}
@keyframes la-flag-off-playful-wave-2 {
  0%, 10.91% { transform: none; }
  16% { transform: translateY(-0.01px) skewY(-2.8deg); }
  21.09% { transform: translateY(0.01px) skewY(-8.5deg); }
  26.18% { transform: translateY(0.15px) skewY(-11.2deg); }
  31.27% { transform: translateY(0.36px) skewY(-3.4deg); }
  36.36% { transform: translateY(0.52px) skewY(13.3deg); }
  41.45% { transform: translateY(0.46px) skewY(29.3deg); }
  46.55% { transform: translateY(0.15px) skewY(32.2deg); }
  51.64% { transform: translateY(-0.17px) skewY(17.8deg); }
  56.73% { transform: translateY(-0.18px) skewY(-5.4deg); }
  61.82% { transform: translateY(0.15px) skewY(-11.2deg); }
  66.91% { transform: translateY(0.47px) skewY(5.3deg); }
  72% { transform: translateY(0.51px) skewY(25.5deg); }
  72.73%, 100% { transform: translateY(0.49px) skewY(27.4deg); }
}
@keyframes la-flag-off-playful-wave-3 {
  0%, 10.91% { transform: none; }
  16% { transform: translateY(-0.12px) skewY(-1.6deg); }
  21.09% { transform: translateY(-0.32px) skewY(-8.7deg); }
  26.18% { transform: translateY(-0.3px) skewY(-21.5deg); }
  31.27% { transform: translateY(0.23px) skewY(-31.1deg); }
  36.36% { transform: translateY(1.05px) skewY(-30.2deg); }
  41.45% { transform: translateY(1.72px) skewY(-12.1deg); }
  46.55% { transform: translateY(1.57px) skewY(17.9deg); }
  51.64% { transform: translateY(0.55px) skewY(28.3deg); }
  56.73% { transform: translateY(-0.39px) skewY(10.4deg); }
  61.82% { transform: translateY(-0.3px) skewY(-21.7deg); }
  66.91% { transform: translateY(0.68px) skewY(-32.3deg); }
  72% { transform: translateY(1.58px) skewY(-19.9deg); }
  72.73%, 100% { transform: translateY(1.66px) skewY(-16.6deg); }
}
@keyframes la-flag-off-playful-wave-4 {
  0%, 10.91% { transform: none; }
  16% { transform: translateY(-0.17px) skewY(2.7deg); }
  21.09% { transform: translateY(-0.61px) skewY(4.4deg); }
  26.18% { transform: translateY(-1.03px) skewY(-4.3deg); }
  31.27% { transform: translateY(-0.89px) skewY(-23.9deg); }
  36.36% { transform: translateY(-0.03px) skewY(-40.3deg); }
  41.45% { transform: translateY(1.33px) skewY(-44.4deg); }
  46.55% { transform: translateY(2.16px) skewY(-31.1deg); }
  51.64% { transform: translateY(1.55px) skewY(1.3deg); }
  56.73% { transform: translateY(-0.05px) skewY(16.4deg); }
  61.82% { transform: translateY(-1.03px) skewY(-4.2deg); }
  66.91% { transform: translateY(-0.49px) skewY(-34.5deg); }
  72% { transform: translateY(0.91px) skewY(-44.8deg); }
  72.73%, 100% { transform: translateY(1.11px) skewY(-44.8deg); }
}
@keyframes la-flag-off-playful-wave-5 {
  0%, 10.91% { transform: none; }
  16% { transform: translateY(-0.09px) skewY(4.3deg); }
  21.09% { transform: translateY(-0.47px) skewY(12.9deg); }
  26.18% { transform: translateY(-1.16px) skewY(15.5deg); }
  31.27% { transform: translateY(-1.69px) skewY(2.4deg); }
  36.36% { transform: translateY(-1.55px) skewY(-23.5deg); }
  41.45% { transform: translateY(-0.43px) skewY(-42.5deg); }
  46.55% { transform: translateY(1.08px) skewY(-44.3deg); }
  51.64% { transform: translateY(1.59px) skewY(-24.6deg); }
  56.73% { transform: translateY(0.48px) skewY(9.7deg); }
  61.82% { transform: translateY(-1.16px) skewY(15.6deg); }
  66.91% { transform: translateY(-1.73px) skewY(-11.7deg); }
  72% { transform: translateY(-0.87px) skewY(-38.4deg); }
  72.73%, 100% { transform: translateY(-0.68px) skewY(-40.4deg); }
}
@keyframes la-flag-off-playful-wave-6 {
  0%, 10.91% { transform: none; }
  16% { transform: translateY(0.05px) skewY(3.6deg); }
  21.09% { transform: translateY(-0.06px) skewY(14deg); }
  26.18% { transform: translateY(-0.66px) skewY(25.4deg); }
  31.27% { transform: translateY(-1.61px) skewY(26.8deg); }
  36.36% { transform: translateY(-2.33px) skewY(12.9deg); }
  41.45% { transform: translateY(-2.08px) skewY(-18.4deg); }
  46.55% { transform: translateY(-0.68px) skewY(-38.6deg); }
  51.64% { transform: translateY(0.77px) skewY(-34.7deg); }
  56.73% { transform: translateY(0.79px) skewY(-3deg); }
  61.82% { transform: translateY(-0.66px) skewY(25.4deg); }
  66.91% { transform: translateY(-2.1px) skewY(21.5deg); }
  72% { transform: translateY(-2.3px) skewY(-8.2deg); }
  72.73%, 100% { transform: translateY(-2.21px) skewY(-13.1deg); }
}
@keyframes la-flag-off-playful-wave-7 {
  0%, 10.91% { transform: none; }
  16% { transform: translateY(0.16px) skewY(0.6deg); }
  21.09% { transform: translateY(0.4px) skewY(6.6deg); }
  26.18% { transform: translateY(0.22px) skewY(21.6deg); }
  31.27% { transform: translateY(-0.68px) skewY(35.5deg); }
  36.36% { transform: translateY(-1.91px) skewY(39.9deg); }
  41.45% { transform: translateY(-2.69px) skewY(27.9deg); }
  46.55% { transform: translateY(-2.16px) skewY(-5.8deg); }
  51.64% { transform: translateY(-0.52px) skewY(-27.4deg); }
  56.73% { transform: translateY(0.69px) skewY(-15.2deg); }
  61.82% { transform: translateY(0.22px) skewY(21.8deg); }
  66.91% { transform: translateY(-1.37px) skewY(39.6deg); }
  72% { transform: translateY(-2.56px) skewY(33.9deg); }
  72.73%, 100% { transform: translateY(-2.64px) skewY(31.5deg); }
}
@keyframes la-flag-off-playful-wave-8 {
  0%, 10.91% { transform: none; }
  16% { transform: translateY(0.19px) skewY(-3deg); }
  21.09% { transform: translateY(0.65px) skewY(-5.8deg); }
  26.18% { transform: translateY(1.07px) skewY(2.4deg); }
  31.27% { transform: translateY(0.86px) skewY(23.4deg); }
  36.36% { transform: translateY(-0.11px) skewY(41.3deg); }
  41.45% { transform: translateY(-1.56px) skewY(46.6deg); }
  46.55% { transform: translateY(-2.37px) skewY(35deg); }
  51.64% { transform: translateY(-1.63px) skewY(1.8deg); }
  56.73% { transform: translateY(0.1px) skewY(-17deg); }
  61.82% { transform: translateY(1.08px) skewY(2.2deg); }
  66.91% { transform: translateY(0.41px) skewY(34.7deg); }
  72% { transform: translateY(-1.12px) skewY(46.5deg); }
  72.73%, 100% { transform: translateY(-1.32px) skewY(46.8deg); }
}
@keyframes la-flag-off-playful-show {
  0% { opacity: 0; }
  10.91% { opacity: 1; }
  72.82%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flag-off-playful .la-flag-off-playful__jolt, .la-flag-off-playful .la-flag-off-playful__cloth, .la-flag-off-playful .la-flag-off-playful__sweep, .la-flag-off-playful .la-flag-off-playful__slash, .la-flag-off-playful .la-flag-off-playful__fx-cloth-1, .la-flag-off-playful .la-flag-off-playful__fx-cloth-2, .la-flag-off-playful .la-flag-off-playful__fx-cloth-3, .la-flag-off-playful .la-flag-off-playful__fx-cloth-4, .la-flag-off-playful .la-flag-off-playful__fx-cloth-5, .la-flag-off-playful .la-flag-off-playful__fx-cloth-6, .la-flag-off-playful .la-flag-off-playful__fx-cloth-7, .la-flag-off-playful .la-flag-off-playful__fx-cloth-8, .la-flag-off-playful .la-flag-off-playful__fx-cloth, .la-flag-off-playful .la-flag-off-playful__fx-check { animation: none !important; } }
`

export function FlagOffPlayfulIcon({ size = 24, animate, className, ...props }: FlagOffPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windId = `la-flag-off-playful-wind-${uid}`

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
      className={`la-flag-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={windId}>
          <rect className="la-flag-off-playful__sweep" x="-18" y="-2" width="20" height="28" />
        </clipPath>
      </defs>
      <g className="la-flag-off-playful__jolt">
        <g className="la-flag-off-playful__cloth">
          <path d="M16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
          <path d="M4 22V4" />
          <path d="M7.656 2H8c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10.347" />
        </g>
        <g className="la-flag-off-playful__fx-cloth">
          <path className="la-flag-off-playful__fx-cloth-pole" d="M4 22V4" />
          <g fill="currentColor" stroke="none">
            <path className="la-flag-off-playful__fx-cloth-1" d="M3 4L3.04 3.61L3.18 3.18L3.41 2.79L3.73 2.45L4.26 2.08L4.92 1.71L5.61 1.42L6.3 1.21L6.3 3.3L5.62 3.6L5 4ZM6.3 15.3L5.47 15.69L4.67 16.28L3.33 14.78L4 14.25L4.73 13.81L5.41 13.5L6.3 13.21Z" />
            <path className="la-flag-off-playful__fx-cloth-2" d="M6.1 1.27L6.69 1.13L7.34 1.03L7.9 1L8.55 1.02L8.55 3.03L7.93 3L7.33 3.05L6.74 3.16L6.1 3.37ZM8.55 15.03L7.92 15L7.32 15.05L6.72 15.17L6.1 15.38L6.1 13.27L6.72 13.12L7.36 13.03L8.55 13.02Z" />
            <path className="la-flag-off-playful__fx-cloth-3" d="M8.35 1.01L9.37 1.12L10.4 1.36L10.4 3.47L9.32 3.15L8.35 3.01ZM10.4 15.46L9.33 15.15L8.35 15.01L8.35 13.01L9.37 13.12L10.4 13.36Z" />
            <path className="la-flag-off-playful__fx-cloth-4" d="M10.2 1.31L11.16 1.62L12.2 2.03L12.2 4.21L10.2 3.4ZM12.2 16.16L10.2 15.39L10.2 13.3L11.18 13.61L12.2 14Z" />
            <path className="la-flag-off-playful__fx-cloth-5" d="M12 1.95L14 2.76L14 4.84L13.1 4.56L12 4.13ZM14 16.75L13.16 16.5L12 16.08L12 13.92L14 14.67Z" />
            <path className="la-flag-off-playful__fx-cloth-6" d="M13.8 2.69L14.35 2.86L14.89 2.97L15.85 2.98L15.85 4.99L14.86 4.98L13.8 4.79ZM15.85 17L14.9 16.92L13.8 16.7L13.8 14.61L14.87 14.89L15.85 15Z" />
            <path className="la-flag-off-playful__fx-cloth-7" d="M15.65 2.99L16.41 2.92L17.05 2.78L17.5 2.59L18 2.27L18 4.56L17.5 4.73L16.88 4.87L15.65 4.99ZM18 16.71L16.85 16.95L16.29 16.99L15.65 16.99L15.65 14.99L16.27 14.99L16.87 14.92L17.46 14.78L18 14.58Z" />
            <path className="la-flag-off-playful__fx-cloth-8" d="M17.8 2.4L18.29 2.13L18.56 2.05L18.92 2L19.46 2.06L20.05 2.3L20.48 2.65L20.66 2.87L20.83 3.19L20.98 3.72L21 4.42L21 14L20.94 14.46L20.82 14.82L20.63 15.15L20.38 15.44L20.12 15.66L19.58 16.02L19 16.33L18.39 16.58L17.8 16.76L17.8 14.66L18.44 14.37L19 14L19.02 4.01L18.99 4L18.36 4.39L17.8 4.63Z" />
          </g>
        </g>
        <g clipPath={`url(#${windId})`}>
          <g className="la-flag-off-playful__fx-check" fill="currentColor" stroke="none">
            <path className="la-flag-off-playful__fx-cloth-1" d="M4 3.06L5.45 2.49L6.1 2.32L6.6 2.67L6.6 6.17L6.1 6.52L5.45 6.69L4 7.26ZM4 10.86L5.45 10.29L6.1 10.12L6.6 10.47L6.6 13.97L6.1 14.32L5.45 14.49L4 15.06Z" />
            <path className="la-flag-off-playful__fx-cloth-2" d="M6.1 2.32L6.9 2.1L8.35 2.01L8.35 6.21L6.9 6.3L6.1 6.52ZM6.1 10.12L6.9 9.9L8.35 9.81L8.35 14.01L6.9 14.1L6.1 14.32Z" />
            <path className="la-flag-off-playful__fx-cloth-3" d="M8.35 6.21L9.57 6.4L10.2 6.6L10.7 6.95L10.7 9.85L10.2 10.2L9.57 10L8.35 9.81Z" />
            <path className="la-flag-off-playful__fx-cloth-4" d="M10.2 6.6L10.78 6.78L12 7.26L12 10.86L10.78 10.38L10.2 10.2Z" />
            <path className="la-flag-off-playful__fx-cloth-5" d="M12 3.06L13.22 3.53L13.8 3.69L14.3 4.04L14.3 7.54L13.8 7.89L13.22 7.73L12 7.26ZM12 10.86L13.22 11.33L13.8 11.49L14.3 11.84L14.3 15.34L13.8 15.69L13.22 15.53L12 15.06Z" />
            <path className="la-flag-off-playful__fx-cloth-6" d="M13.8 3.69L14.43 3.87L15.65 4L15.65 8.2L14.43 8.07L13.8 7.89ZM13.8 11.49L14.43 11.67L15.65 11.8L15.65 16L14.43 15.87L13.8 15.69Z" />
            <path className="la-flag-off-playful__fx-cloth-7" d="M15.65 8.2L17.1 8.04L17.8 7.83L18.3 8.18L18.3 11.08L17.8 11.43L17.1 11.64L15.65 11.8Z" />
            <path className="la-flag-off-playful__fx-cloth-8" d="M17.8 7.83L18.55 7.6L20 7.02L20 10.62L18.55 11.2L17.8 11.43Z" />
          </g>
        </g>
        <path className="la-flag-off-playful__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default FlagOffPlayfulIcon
