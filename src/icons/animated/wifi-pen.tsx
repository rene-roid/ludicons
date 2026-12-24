import { type SVGProps, useId } from 'react'

export interface WifiPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawing a signal: the pen is picked up, solid with ink, swings round like a pair of compasses and draws the waves:
// the big one in one sweep, the middle one on the way back and a short stroke for the small one, and it is back in
// its place.
const css = `
.la-wifi-pen .la-wifi-pen__pen { transform-box: view-box; transform-origin: 13.05px 21.95px; }
.la-wifi-pen .la-wifi-pen__fx-ink { opacity: 0; }
.la-wifi-pen:hover .la-wifi-pen__pen, .la-wifi-pen.la-on .la-wifi-pen__pen { animation: la-wifi-pen-draw 1.2s both; }
.la-wifi-pen:hover .la-wifi-pen__fx-ink, .la-wifi-pen.la-on .la-wifi-pen__fx-ink { animation: la-wifi-pen-ink-show 1.2s both; }
.la-wifi-pen:hover .la-wifi-pen__big, .la-wifi-pen.la-on .la-wifi-pen__big { animation: la-wifi-pen-big-line 1.2s both; }
.la-wifi-pen:hover .la-wifi-pen__mid, .la-wifi-pen.la-on .la-wifi-pen__mid { animation: la-wifi-pen-mid-line 1.2s both; }
.la-wifi-pen:hover .la-wifi-pen__small, .la-wifi-pen.la-on .la-wifi-pen__small { animation: la-wifi-pen-small-line 1.2s both; }
@keyframes la-wifi-pen-draw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(-11.05px, -13.13px) rotate(93.2deg); animation-timing-function: linear; }
  19.64% { transform: translate(-9.49px, -14.35px) rotate(100.76deg); animation-timing-function: linear; }
  22.62% { transform: translate(-6.74px, -15.83px) rotate(112.7deg); animation-timing-function: linear; }
  25.6% { transform: translate(-3.07px, -16.81px) rotate(127.27deg); animation-timing-function: linear; }
  28.57% { transform: translate(0.97px, -16.81px) rotate(142.73deg); animation-timing-function: linear; }
  31.55% { transform: translate(4.64px, -15.83px) rotate(157.3deg); animation-timing-function: linear; }
  34.52% { transform: translate(7.39px, -14.35px) rotate(169.24deg); animation-timing-function: linear; }
  37.5% { transform: translate(8.95px, -13.13px) rotate(176.8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.83% { transform: translate(2.45px, -11.32px) rotate(155.5deg); animation-timing-function: linear; }
  47.74% { transform: translate(1.48px, -11.63px) rotate(149.63deg); animation-timing-function: linear; }
  49.64% { transform: translate(-0.12px, -11.91px) rotate(140.36deg); animation-timing-function: linear; }
  51.55% { transform: translate(-2.09px, -11.9px) rotate(129.05deg); animation-timing-function: linear; }
  53.45% { transform: translate(-4.13px, -11.46px) rotate(117.05deg); animation-timing-function: linear; }
  55.36% { transform: translate(-5.94px, -10.67px) rotate(105.74deg); animation-timing-function: linear; }
  57.26% { transform: translate(-7.28px, -9.77px) rotate(96.47deg); animation-timing-function: linear; }
  59.17% { transform: translate(-8.05px, -9.09px) rotate(90.6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.83% { transform: translate(-1.55px, -6.93px) rotate(72deg); animation-timing-function: linear; }
  68.06% { transform: translate(-2.5px, -6.73px) rotate(64.2deg); animation-timing-function: linear; }
  70.28% { transform: translate(-3.79px, -6.13px) rotate(52.8deg); animation-timing-function: linear; }
  72.5% { transform: translate(-4.55px, -5.52px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-wifi-pen-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-wifi-pen-big-line {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  15.83% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  15.92% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.64% { opacity: 1; stroke-dasharray: 0.09 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  22.62% { opacity: 1; stroke-dasharray: 0.233 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  25.6% { opacity: 1; stroke-dasharray: 0.408 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  28.57% { opacity: 1; stroke-dasharray: 0.592 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  31.55% { opacity: 1; stroke-dasharray: 0.767 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  34.52% { opacity: 1; stroke-dasharray: 0.91 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  37.5%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-pen-mid-line {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  13.33% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  13.42% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  45.83% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  47.74% { opacity: 1; stroke-dasharray: 0.09 3; stroke-dashoffset: -0.91; animation-timing-function: linear; }
  49.64% { opacity: 1; stroke-dasharray: 0.233 3; stroke-dashoffset: -0.767; animation-timing-function: linear; }
  51.55% { opacity: 1; stroke-dasharray: 0.408 3; stroke-dashoffset: -0.592; animation-timing-function: linear; }
  53.45% { opacity: 1; stroke-dasharray: 0.592 3; stroke-dashoffset: -0.408; animation-timing-function: linear; }
  55.36% { opacity: 1; stroke-dasharray: 0.767 3; stroke-dashoffset: -0.233; animation-timing-function: linear; }
  57.26% { opacity: 1; stroke-dasharray: 0.91 3; stroke-dashoffset: -0.09; animation-timing-function: linear; }
  59.17%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-pen-small-line {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  10% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  10.08% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  65.83% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  68.06% { opacity: 1; stroke-dasharray: 0.289 3; stroke-dashoffset: -0.711; animation-timing-function: linear; }
  70.28% { opacity: 1; stroke-dasharray: 0.711 3; stroke-dashoffset: -0.289; animation-timing-function: linear; }
  72.5%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-pen .la-wifi-pen__pen, .la-wifi-pen .la-wifi-pen__fx-ink, .la-wifi-pen .la-wifi-pen__big, .la-wifi-pen .la-wifi-pen__mid, .la-wifi-pen .la-wifi-pen__small { animation: none !important; } }
`

export function WifiPenIcon({ size = 24, animate, className, ...props }: WifiPenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-wifi-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-pen-seam-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-wifi-pen__fx-ink" stroke="#000" strokeWidth={1.5} strokeLinecap="butt" d="m15 12 8 8" />
        </mask>
      </defs>
      <path className="la-wifi-pen__big" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-pen__mid" pathLength={1} d="M5 12.859a10 10 0 0 1 10.5-2.222" />
      <path className="la-wifi-pen__small" pathLength={1} d="M8.5 16.429a5 5 0 0 1 3-1.406" />
      <g className="la-wifi-pen__pen">
        <g mask={`url(#la-wifi-pen-seam-${uid})`}>
          <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
          <path className="la-wifi-pen__fx-ink" fill="currentColor" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        </g>
      </g>
    </svg>
  )
}

export default WifiPenIcon
