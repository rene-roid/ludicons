import { useId, type SVGProps } from 'react'

export interface AmpersandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Penmanship: a pen runs back along the ampersand, taking up the ink, then writes it afresh in one flowing stroke
// and finishes it off with the little crossbar.
const css = `
.la-ampersand { overflow: visible; }
.la-ampersand .la-ampersand__fx-pen { opacity: 0; }
.la-ampersand .la-ampersand__fx-halo { opacity: 0; }
.la-ampersand:hover .la-ampersand__ink, .la-ampersand.la-on .la-ampersand__ink { animation: la-ampersand-ink 1.25s both; }
.la-ampersand:hover .la-ampersand__bar, .la-ampersand.la-on .la-ampersand__bar { animation: la-ampersand-bar 1.25s both; }
.la-ampersand:hover .la-ampersand__fx-pen, .la-ampersand.la-on .la-ampersand__fx-pen { animation: la-ampersand-pen 1.25s both; }
.la-ampersand:hover .la-ampersand__fx-halo, .la-ampersand.la-on .la-ampersand__fx-halo { animation: la-ampersand-pen 1.25s both; }
@keyframes la-ampersand-ink {
  0% { stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  4% { stroke-dasharray: 1.05 3; animation-timing-function: linear; }
  5.83% { stroke-dasharray: 0.98 3; animation-timing-function: linear; }
  7.67% { stroke-dasharray: 0.93 3; animation-timing-function: linear; }
  9.5% { stroke-dasharray: 0.84 3; animation-timing-function: linear; }
  11.33% { stroke-dasharray: 0.74 3; animation-timing-function: linear; }
  13.17% { stroke-dasharray: 0.62 3; animation-timing-function: linear; }
  15% { stroke-dasharray: 0.5 3; animation-timing-function: linear; }
  16.83% { stroke-dasharray: 0.38 3; animation-timing-function: linear; }
  18.67% { stroke-dasharray: 0.26 3; animation-timing-function: linear; }
  20.5% { stroke-dasharray: 0.16 3; animation-timing-function: linear; }
  22.33% { stroke-dasharray: 0.07 3; animation-timing-function: linear; }
  24.17% { stroke-dasharray: 0.02 3; animation-timing-function: linear; }
  26% { stroke-dasharray: 0.02 3; animation-timing-function: linear; }
  31% { stroke-dasharray: 0.02 3; animation-timing-function: linear; }
  33.14% { stroke-dasharray: 0.03 3; animation-timing-function: linear; }
  35.27% { stroke-dasharray: 0.06 3; animation-timing-function: linear; }
  37.41% { stroke-dasharray: 0.09 3; animation-timing-function: linear; }
  39.55% { stroke-dasharray: 0.13 3; animation-timing-function: linear; }
  41.68% { stroke-dasharray: 0.18 3; animation-timing-function: linear; }
  43.82% { stroke-dasharray: 0.23 3; animation-timing-function: linear; }
  45.95% { stroke-dasharray: 0.28 3; animation-timing-function: linear; }
  48.09% { stroke-dasharray: 0.33 3; animation-timing-function: linear; }
  50.23% { stroke-dasharray: 0.39 3; animation-timing-function: linear; }
  52.36% { stroke-dasharray: 0.44 3; animation-timing-function: linear; }
  54.5% { stroke-dasharray: 0.5 3; animation-timing-function: linear; }
  56.64% { stroke-dasharray: 0.56 3; animation-timing-function: linear; }
  58.77% { stroke-dasharray: 0.61 3; animation-timing-function: linear; }
  60.91% { stroke-dasharray: 0.67 3; animation-timing-function: linear; }
  63.05% { stroke-dasharray: 0.72 3; animation-timing-function: linear; }
  65.18% { stroke-dasharray: 0.77 3; animation-timing-function: linear; }
  67.32% { stroke-dasharray: 0.82 3; animation-timing-function: linear; }
  69.45% { stroke-dasharray: 0.87 3; animation-timing-function: linear; }
  71.59% { stroke-dasharray: 0.91 3; animation-timing-function: linear; }
  73.73% { stroke-dasharray: 0.94 3; animation-timing-function: linear; }
  75.86% { stroke-dasharray: 0.97 3; animation-timing-function: linear; }
  78% { stroke-dasharray: 1.05 3; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 3; }
}
@keyframes la-ampersand-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  4% { opacity: 0; stroke-dasharray: .02 3; animation-timing-function: steps(1, end); }
  82% { opacity: 1; stroke-dasharray: .02 3; animation-timing-function: linear; }
  88%, 100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@keyframes la-ampersand-pen {
  0% { opacity: 0; transform: translate(19px, 20px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translate(19px, 20px); animation-timing-function: linear; }
  5.83% { opacity: 1; transform: translate(18.03px, 19.52px); animation-timing-function: linear; }
  7.67% { opacity: 1; transform: translate(15.18px, 17.92px); animation-timing-function: linear; }
  9.5% { opacity: 1; transform: translate(11.25px, 14.91px); animation-timing-function: linear; }
  11.33% { opacity: 1; transform: translate(7.61px, 9.85px); animation-timing-function: linear; }
  13.17% { opacity: 1; transform: translate(9.39px, 4.06px); animation-timing-function: linear; }
  15% { opacity: 1; transform: translate(12.28px, 8.92px); animation-timing-function: linear; }
  16.83% { opacity: 1; transform: translate(5.91px, 12.64px); animation-timing-function: linear; }
  18.67% { opacity: 1; transform: translate(6.66px, 18.99px); animation-timing-function: linear; }
  20.5% { opacity: 1; transform: translate(12.56px, 19.39px); animation-timing-function: linear; }
  22.33% { opacity: 1; transform: translate(16.29px, 16.23px); animation-timing-function: linear; }
  24.17% { opacity: 1; transform: translate(17.41px, 13.19px); animation-timing-function: linear; }
  26% { opacity: 1; transform: translate(17.5px, 12px); animation-timing-function: linear; }
  31% { opacity: 1; transform: translate(17.5px, 12px); animation-timing-function: linear; }
  33.14% { opacity: 1; transform: translate(17.35px, 13.56px); animation-timing-function: linear; }
  35.27% { opacity: 1; transform: translate(16.77px, 15.35px); animation-timing-function: linear; }
  37.41% { opacity: 1; transform: translate(15.58px, 17.2px); animation-timing-function: linear; }
  39.55% { opacity: 1; transform: translate(13.73px, 18.79px); animation-timing-function: linear; }
  41.68% { opacity: 1; transform: translate(11.25px, 19.81px); animation-timing-function: linear; }
  43.82% { opacity: 1; transform: translate(8.35px, 19.85px); animation-timing-function: linear; }
  45.95% { opacity: 1; transform: translate(5.86px, 18.15px); animation-timing-function: linear; }
  48.09% { opacity: 1; transform: translate(5.01px, 15.06px); animation-timing-function: linear; }
  50.23% { opacity: 1; transform: translate(6.34px, 12.19px); animation-timing-function: linear; }
  52.36% { opacity: 1; transform: translate(9.3px, 10.57px); animation-timing-function: linear; }
  54.5% { opacity: 1; transform: translate(12.28px, 8.92px); animation-timing-function: linear; }
  56.64% { opacity: 1; transform: translate(12.73px, 5.77px); animation-timing-function: linear; }
  58.77% { opacity: 1; transform: translate(10.05px, 4px); animation-timing-function: linear; }
  60.91% { opacity: 1; transform: translate(7.35px, 5.6px); animation-timing-function: linear; }
  63.05% { opacity: 1; transform: translate(7.24px, 8.73px); animation-timing-function: linear; }
  65.18% { opacity: 1; transform: translate(8.49px, 11.58px); animation-timing-function: linear; }
  67.32% { opacity: 1; transform: translate(10.27px, 13.92px); animation-timing-function: linear; }
  69.45% { opacity: 1; transform: translate(12.22px, 15.77px); animation-timing-function: linear; }
  71.59% { opacity: 1; transform: translate(14.21px, 17.28px); animation-timing-function: linear; }
  73.73% { opacity: 1; transform: translate(15.99px, 18.41px); animation-timing-function: linear; }
  75.86% { opacity: 1; transform: translate(17.63px, 19.32px); animation-timing-function: linear; }
  78% { opacity: 1; transform: translate(19px, 20px); animation-timing-function: linear; }
  82% { opacity: 1; transform: translate(16px, 12px); animation-timing-function: linear; }
  88% { opacity: 1; transform: translate(19px, 12px); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: translate(19px, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-ampersand .la-ampersand__ink, .la-ampersand .la-ampersand__bar, .la-ampersand .la-ampersand__fx-pen, .la-ampersand .la-ampersand__fx-halo { animation: none !important; } }
`

export function AmpersandIcon({ size = 24, animate, className, ...props }: AmpersandIconProps) {
  const uid = `la-ampersand-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-ampersand${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-ampersand__fx-halo" fill="#000" stroke="#000" strokeWidth={3.6} d="M1 -2l3.1-4.4 2.3 2.3L3-.7z" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-m)`}>
        <path className="la-ampersand__bar" pathLength={1} d="M16 12h3" />
        <path className="la-ampersand__ink" pathLength={1} d="M17.5 12a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13" />
      </g>
      <path className="la-ampersand__fx-pen" fill="currentColor" strokeWidth={1.2} d="M0 0l.7-3 3.4-3.4 2.3 2.3L3-.7z" />
    </svg>
  )
}

export default AmpersandIcon
