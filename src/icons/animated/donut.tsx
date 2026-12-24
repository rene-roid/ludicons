import { useId, type SVGProps } from 'react'

export interface DonutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Glazed and sprinkled: dark glaze wells up over the donut, sprinkles rain down on it one after another until the
// whole ring is covered, and the glaze runs off again. The sprinkles are cut out of the glaze by a mask, so they
// stay crisp.
const css = `
.la-donut .la-donut__fx-glaze { opacity: 0; }
.la-donut .la-donut__fx-sprinkle-1 { opacity: 0; transform-box: view-box; transform-origin: 7.7px 7.4px; }
.la-donut .la-donut__fx-sprinkle-2 { opacity: 0; transform-box: view-box; transform-origin: 13px 5.7px; }
.la-donut .la-donut__fx-sprinkle-3 { opacity: 0; transform-box: view-box; transform-origin: 5.6px 13.2px; }
.la-donut .la-donut__fx-sprinkle-4 { opacity: 0; transform-box: view-box; transform-origin: 17.7px 14.9px; }
.la-donut .la-donut__fx-sprinkle-5 { opacity: 0; transform-box: view-box; transform-origin: 9.2px 17.8px; }
.la-donut .la-donut__fx-sprinkle-6 { opacity: 0; transform-box: view-box; transform-origin: 14.4px 17.8px; }
.la-donut:hover .la-donut__fx-glaze, .la-donut.la-on .la-donut__fx-glaze { animation: la-donut-fx-glaze 1.2s both; }
.la-donut:hover .la-donut__fx-sprinkle-1, .la-donut.la-on .la-donut__fx-sprinkle-1 { animation: la-donut-fx-sprinkle-1 1.2s both; }
.la-donut:hover .la-donut__fx-sprinkle-2, .la-donut.la-on .la-donut__fx-sprinkle-2 { animation: la-donut-fx-sprinkle-2 1.2s both; }
.la-donut:hover .la-donut__fx-sprinkle-3, .la-donut.la-on .la-donut__fx-sprinkle-3 { animation: la-donut-fx-sprinkle-3 1.2s both; }
.la-donut:hover .la-donut__fx-sprinkle-4, .la-donut.la-on .la-donut__fx-sprinkle-4 { animation: la-donut-fx-sprinkle-4 1.2s both; }
.la-donut:hover .la-donut__fx-sprinkle-5, .la-donut.la-on .la-donut__fx-sprinkle-5 { animation: la-donut-fx-sprinkle-5 1.2s both; }
.la-donut:hover .la-donut__fx-sprinkle-6, .la-donut.la-on .la-donut__fx-sprinkle-6 { animation: la-donut-fx-sprinkle-6 1.2s both; }
@keyframes la-donut-fx-glaze {
  0% { opacity: 0; transform: translateY(24px); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translateY(24px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  25%, 72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97% { opacity: 1; transform: translateY(24px); animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; transform: translateY(24px); }
}
@keyframes la-donut-fx-sprinkle-1 {
  0% { opacity: 0; transform: translateY(-8.9px) rotate(-100deg); animation-timing-function: steps(1, end); }
  23.33% { opacity: 1; transform: translateY(-8.9px) rotate(-100deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  35.83% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-donut-fx-sprinkle-2 {
  0% { opacity: 0; transform: translateY(-7.2px) rotate(-100deg); animation-timing-function: steps(1, end); }
  29.58% { opacity: 1; transform: translateY(-7.2px) rotate(-100deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  42.08% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-donut-fx-sprinkle-3 {
  0% { opacity: 0; transform: translateY(-14.7px) rotate(-100deg); animation-timing-function: steps(1, end); }
  35.83% { opacity: 1; transform: translateY(-14.7px) rotate(-100deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48.33% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-donut-fx-sprinkle-4 {
  0% { opacity: 0; transform: translateY(-16.4px) rotate(-100deg); animation-timing-function: steps(1, end); }
  42.08% { opacity: 1; transform: translateY(-16.4px) rotate(-100deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  54.58% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-donut-fx-sprinkle-5 {
  0% { opacity: 0; transform: translateY(-19.3px) rotate(-100deg); animation-timing-function: steps(1, end); }
  48.33% { opacity: 1; transform: translateY(-19.3px) rotate(-100deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  60.83% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-donut-fx-sprinkle-6 {
  0% { opacity: 0; transform: translateY(-19.3px) rotate(-100deg); animation-timing-function: steps(1, end); }
  54.58% { opacity: 1; transform: translateY(-19.3px) rotate(-100deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  67.08% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-donut .la-donut__fx-glaze, .la-donut .la-donut__fx-sprinkle-1, .la-donut .la-donut__fx-sprinkle-2, .la-donut .la-donut__fx-sprinkle-3, .la-donut .la-donut__fx-sprinkle-4, .la-donut .la-donut__fx-sprinkle-5, .la-donut .la-donut__fx-sprinkle-6 { animation: none !important; } }
`

export function DonutIcon({ size = 24, animate, className, ...props }: DonutIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-donut${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-donut-donut-${id}`}><path d="M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4 10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3" /></clipPath>
        <mask id={`la-donut-sprinkles-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="12" r="3" fill="#000" stroke="none" />
          <path className="la-donut__fx-sprinkle-1" stroke="#000" strokeWidth={1.8} d="M6.82 8.14L8.58 6.66" />
          <path className="la-donut__fx-sprinkle-2" stroke="#000" strokeWidth={1.8} d="M11.88 5.46L14.12 5.94" />
          <path className="la-donut__fx-sprinkle-3" stroke="#000" strokeWidth={1.8} d="M5.30 12.09L5.90 14.31" />
          <path className="la-donut__fx-sprinkle-4" stroke="#000" strokeWidth={1.8} d="M17.13 15.90L18.27 13.90" />
          <path className="la-donut__fx-sprinkle-5" stroke="#000" strokeWidth={1.8} d="M8.16 17.31L10.24 18.29" />
          <path className="la-donut__fx-sprinkle-6" stroke="#000" strokeWidth={1.8} d="M13.32 18.19L15.48 17.41" />
        </mask>
      </defs>
      <g clipPath={`url(#la-donut-donut-${id})`}>
        <g mask={`url(#la-donut-sprinkles-${id})`}>
          <path className="la-donut__fx-glaze" fill="currentColor" stroke="none" d="M0 2q3-3 6 0t6 0 6 0 6 0v26H0z" />
        </g>
      </g>
      <path d="M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4 10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export default DonutIcon
