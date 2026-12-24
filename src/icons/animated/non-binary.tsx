import { type SVGProps } from 'react'

export interface NonBinaryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Him? Her? Neither: the sign swings round and its star folds into an arrow, the sign for male, swings on upside down
// and the arrow flattens into a bar, the sign for female, and then it turns all the way up and opens out into a star
// of its own.
const css = `
.la-non-binary .la-non-binary__fx-a, .la-non-binary .la-non-binary__fx-b { opacity: 0; }
.la-non-binary .la-non-binary__sign { transform-box: view-box; transform-origin: 12px 17px; }
.la-non-binary:hover .la-non-binary__sign, .la-non-binary.la-on .la-non-binary__sign { animation: la-non-binary-sign 1.2s both; }
.la-non-binary:hover .la-non-binary__arms, .la-non-binary.la-on .la-non-binary__arms { animation: la-non-binary-arms 1.2s both; }
.la-non-binary:hover .la-non-binary__fx-a, .la-non-binary.la-on .la-non-binary__fx-a { animation: la-non-binary-prop-a 1.2s both; }
.la-non-binary:hover .la-non-binary__fx-b, .la-non-binary.la-on .la-non-binary__fx-b { animation: la-non-binary-prop-b 1.2s both; }
@keyframes la-non-binary-sign {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.68% { transform: translate(-0.03px, 0px) rotate(0.4deg); animation-timing-function: linear; }
  5.27% { transform: translate(-0.23px, -0.01px) rotate(2.8deg); animation-timing-function: linear; }
  7.86% { transform: translate(-0.76px, -0.07px) rotate(9.5deg); animation-timing-function: linear; }
  10.46% { transform: translate(-1.76px, -0.38px) rotate(22.5deg); animation-timing-function: linear; }
  13.05% { transform: translate(-2.67px, -0.93px) rotate(35.5deg); animation-timing-function: linear; }
  15.65% { transform: translate(-3.09px, -1.3px) rotate(42.2deg); animation-timing-function: linear; }
  18.24% { transform: translate(-3.23px, -1.44px) rotate(44.6deg); animation-timing-function: linear; }
  20.83%, 32.5% { transform: translate(-3.25px, -1.46px) rotate(45deg); animation-timing-function: linear; }
  34.05% { transform: translate(-3.26px, -1.48px) rotate(45.2deg); animation-timing-function: linear; }
  35.6% { transform: translate(-3.34px, -1.56px) rotate(46.6deg); animation-timing-function: linear; }
  37.14% { transform: translate(-3.54px, -1.81px) rotate(50.3deg); animation-timing-function: linear; }
  38.69% { transform: translate(-3.88px, -2.32px) rotate(57.6deg); animation-timing-function: linear; }
  40.24% { transform: translate(-4.31px, -3.26px) rotate(69.6deg); animation-timing-function: linear; }
  41.79% { transform: translate(-4.6px, -4.78px) rotate(87.5deg); animation-timing-function: linear; }
  43.33% { transform: translate(-4.25px, -6.91px) rotate(112.5deg); animation-timing-function: linear; }
  44.88% { transform: translate(-3.11px, -8.69px) rotate(137.5deg); animation-timing-function: linear; }
  46.43% { transform: translate(-1.91px, -9.55px) rotate(155.4deg); animation-timing-function: linear; }
  47.98% { transform: translate(-1px, -9.88px) rotate(167.4deg); animation-timing-function: linear; }
  49.52% { transform: translate(-0.43px, -9.98px) rotate(174.7deg); animation-timing-function: linear; }
  51.07% { transform: translate(-0.13px, -10px) rotate(178.4deg); animation-timing-function: linear; }
  52.62% { transform: translate(-0.02px, -10px) rotate(179.8deg); animation-timing-function: linear; }
  54.17%, 66.67% { transform: translate(0px, -10px) rotate(180deg); animation-timing-function: linear; }
  68.23% { transform: translate(0.01px, -10px) rotate(180.2deg); animation-timing-function: linear; }
  69.79% { transform: translate(0.11px, -10px) rotate(181.4deg); animation-timing-function: linear; }
  71.35% { transform: translate(0.38px, -9.98px) rotate(184.7deg); animation-timing-function: linear; }
  72.92% { transform: translate(0.9px, -9.9px) rotate(191.3deg); animation-timing-function: linear; }
  74.48% { transform: translate(1.72px, -9.64px) rotate(202deg); animation-timing-function: linear; }
  76.04% { transform: translate(2.83px, -8.94px) rotate(218deg); animation-timing-function: linear; }
  77.6% { transform: translate(4px, -7.48px) rotate(240.3deg); animation-timing-function: linear; }
  79.17% { transform: translate(4.6px, -5px) rotate(270deg); animation-timing-function: linear; }
  80.73% { transform: translate(4px, -2.52px) rotate(299.7deg); animation-timing-function: linear; }
  82.29% { transform: translate(2.83px, -1.06px) rotate(322deg); animation-timing-function: linear; }
  83.85% { transform: translate(1.72px, -0.36px) rotate(338deg); animation-timing-function: linear; }
  85.42% { transform: translate(0.9px, -0.1px) rotate(348.8deg); animation-timing-function: linear; }
  86.98% { transform: translate(0.38px, -0.02px) rotate(355.3deg); animation-timing-function: linear; }
  88.54% { transform: translate(0.11px, 0px) rotate(358.6deg); animation-timing-function: linear; }
  90.1% { transform: translate(0.01px, 0px) rotate(359.8deg); animation-timing-function: linear; }
  91.67% { transform: translate(0px, 0px) rotate(360deg); animation-timing-function: steps(1, end); }
  91.75%, 100% { transform: none; }
}
@keyframes la-non-binary-arms {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  93.33% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-non-binary-prop-a {
  0% { opacity: 0; d: path("M8.5 4L12 6L15.5 8"); animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; d: path("M8.5 4L12 6L15.5 8"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { opacity: 1; d: path("M8.5 5.5L12 2L15.5 5.5"); animation-timing-function: linear; }
  32.5% { opacity: 1; d: path("M8.5 5.5L12 2L15.5 5.5"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.17% { opacity: 1; d: path("M8.5 6L12 6L15.5 6"); animation-timing-function: linear; }
  66.67% { opacity: 1; d: path("M8.5 6L12 6L15.5 6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; d: path("M8.5 4L12 6L15.5 8"); animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; d: path("M8.5 4L12 6L15.5 8"); }
}
@keyframes la-non-binary-prop-b {
  0% { opacity: 0; d: path("M8.5 8L12 6L15.5 4"); animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; d: path("M8.5 8L12 6L15.5 4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { opacity: 1; d: path("M8.5 5.5L12 2L15.5 5.5"); animation-timing-function: linear; }
  32.5% { opacity: 1; d: path("M8.5 5.5L12 2L15.5 5.5"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.17% { opacity: 1; d: path("M8.5 6L12 6L15.5 6"); animation-timing-function: linear; }
  66.67% { opacity: 1; d: path("M8.5 6L12 6L15.5 6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; d: path("M8.5 8L12 6L15.5 4"); animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; d: path("M8.5 8L12 6L15.5 4"); }
}
@media (prefers-reduced-motion: reduce) { .la-non-binary .la-non-binary__sign, .la-non-binary .la-non-binary__arms, .la-non-binary .la-non-binary__fx-a, .la-non-binary .la-non-binary__fx-b { animation: none !important; } }
`

export function NonBinaryIcon({ size = 24, animate, className, ...props }: NonBinaryIconProps) {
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
      className={`la-non-binary${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-non-binary__sign">
        <path d="M12 2v10" />
        <g className="la-non-binary__arms">
          <path d="m8.5 4 7 4" />
          <path d="m8.5 8 7-4" />
        </g>
        <path className="la-non-binary__fx-a" d="M8.5 4 12 6l3.5 2" />
        <path className="la-non-binary__fx-b" d="M8.5 8 12 6l3.5-2" />
        <circle cx="12" cy="17" r="5" />
      </g>
    </svg>
  )
}

export default NonBinaryIcon
