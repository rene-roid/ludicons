import { useId, type SVGProps } from 'react'

export interface AmpersandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Penmanship: a pen runs once along the ampersand; the old ink breaks open just ahead of it and it writes the line afresh
// behind it, and it finishes with the little crossbar.
const css = `
.la-ampersand { overflow: visible; }
.la-ampersand .la-ampersand__fx-pen, .la-ampersand .la-ampersand__fx-halo { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-ampersand:hover .la-ampersand__ink, .la-ampersand.la-on .la-ampersand__ink { animation: la-ampersand-ink 1.1s both; }
.la-ampersand:hover .la-ampersand__bar, .la-ampersand.la-on .la-ampersand__bar { animation: la-ampersand-bar 1.1s both; }
.la-ampersand:hover .la-ampersand__fx-pen, .la-ampersand.la-on .la-ampersand__fx-pen { animation: la-ampersand-pen 1.1s both; }
.la-ampersand:hover .la-ampersand__fx-halo, .la-ampersand.la-on .la-ampersand__fx-halo { animation: la-ampersand-pen 1.1s both; }
@keyframes la-ampersand-ink {
  0%, 2% { stroke-dasharray: .02 .001 3; animation-timing-function: linear; }
  6.0% { stroke-dasharray: 0.02 0.2 3; animation-timing-function: linear; }
  9.1% { stroke-dasharray: 0.03 0.2 3; animation-timing-function: linear; }
  12.17% { stroke-dasharray: 0.06 0.2 3; animation-timing-function: linear; }
  15.27% { stroke-dasharray: 0.09 0.2 3; animation-timing-function: linear; }
  18.37% { stroke-dasharray: 0.13 0.2 3; animation-timing-function: linear; }
  21.46% { stroke-dasharray: 0.18 0.2 3; animation-timing-function: linear; }
  24.54% { stroke-dasharray: 0.23 0.2 3; animation-timing-function: linear; }
  27.63% { stroke-dasharray: 0.28 0.2 3; animation-timing-function: linear; }
  30.73% { stroke-dasharray: 0.33 0.2 3; animation-timing-function: linear; }
  33.83% { stroke-dasharray: 0.39 0.2 3; animation-timing-function: linear; }
  36.9% { stroke-dasharray: 0.44 0.2 3; animation-timing-function: linear; }
  40.0% { stroke-dasharray: 0.5 0.2 3; animation-timing-function: linear; }
  43.1% { stroke-dasharray: 0.56 0.2 3; animation-timing-function: linear; }
  46.17% { stroke-dasharray: 0.61 0.2 3; animation-timing-function: linear; }
  49.27% { stroke-dasharray: 0.67 0.2 3; animation-timing-function: linear; }
  52.37% { stroke-dasharray: 0.72 0.2 3; animation-timing-function: linear; }
  55.46% { stroke-dasharray: 0.77 0.2 3; animation-timing-function: linear; }
  58.54% { stroke-dasharray: 0.82 0.2 3; animation-timing-function: linear; }
  61.63% { stroke-dasharray: 0.87 0.2 3; animation-timing-function: linear; }
  64.73% { stroke-dasharray: 0.91 0.2 3; animation-timing-function: linear; }
  67.83% { stroke-dasharray: 0.94 0.2 3; animation-timing-function: linear; }
  70.9% { stroke-dasharray: 0.97 0.2 3; animation-timing-function: linear; }
  74.0% { stroke-dasharray: 1.05 0.2 3; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 .2 3; }
}
@keyframes la-ampersand-bar {
  0%, 66% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  76% { opacity: 1; stroke-dasharray: .02 3; animation-timing-function: steps(1, end); }
  78% { opacity: 1; stroke-dasharray: .02 3; animation-timing-function: linear; }
  85%, 100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@keyframes la-ampersand-pen {
  0% { opacity: 1; transform: translate(17.5px, 12px) scale(0); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  6.0% { opacity: 1; transform: translate(17.5px, 12px); animation-timing-function: linear; }
  9.1% { opacity: 1; transform: translate(17.35px, 13.56px); animation-timing-function: linear; }
  12.17% { opacity: 1; transform: translate(16.77px, 15.35px); animation-timing-function: linear; }
  15.27% { opacity: 1; transform: translate(15.58px, 17.2px); animation-timing-function: linear; }
  18.37% { opacity: 1; transform: translate(13.73px, 18.79px); animation-timing-function: linear; }
  21.46% { opacity: 1; transform: translate(11.25px, 19.81px); animation-timing-function: linear; }
  24.54% { opacity: 1; transform: translate(8.35px, 19.85px); animation-timing-function: linear; }
  27.63% { opacity: 1; transform: translate(5.86px, 18.15px); animation-timing-function: linear; }
  30.73% { opacity: 1; transform: translate(5.01px, 15.06px); animation-timing-function: linear; }
  33.83% { opacity: 1; transform: translate(6.34px, 12.19px); animation-timing-function: linear; }
  36.9% { opacity: 1; transform: translate(9.3px, 10.57px); animation-timing-function: linear; }
  40.0% { opacity: 1; transform: translate(12.28px, 8.92px); animation-timing-function: linear; }
  43.1% { opacity: 1; transform: translate(12.73px, 5.77px); animation-timing-function: linear; }
  46.17% { opacity: 1; transform: translate(10.05px, 4px); animation-timing-function: linear; }
  49.27% { opacity: 1; transform: translate(7.35px, 5.6px); animation-timing-function: linear; }
  52.37% { opacity: 1; transform: translate(7.24px, 8.73px); animation-timing-function: linear; }
  55.46% { opacity: 1; transform: translate(8.49px, 11.58px); animation-timing-function: linear; }
  58.54% { opacity: 1; transform: translate(10.27px, 13.92px); animation-timing-function: linear; }
  61.63% { opacity: 1; transform: translate(12.22px, 15.77px); animation-timing-function: linear; }
  64.73% { opacity: 1; transform: translate(14.21px, 17.28px); animation-timing-function: linear; }
  67.83% { opacity: 1; transform: translate(15.99px, 18.41px); animation-timing-function: linear; }
  70.9% { opacity: 1; transform: translate(17.63px, 19.32px); animation-timing-function: linear; }
  74.0% { opacity: 1; transform: translate(19px, 20px); animation-timing-function: linear; }
  78% { opacity: 1; transform: translate(16px, 12px); animation-timing-function: linear; }
  85% { opacity: 1; transform: translate(19px, 12px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99%, 100% { opacity: 1; transform: translate(21px, 9.5px) scale(0); }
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
