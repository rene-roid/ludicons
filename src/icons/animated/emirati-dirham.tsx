import { useId, type SVGProps } from 'react'

export interface EmiratiDirhamIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cast in gold: molten gold wells up inside the letter, slopping as it rises past the two bars, until the whole sign is
// one solid ingot with the bars cut through it; it gleams at the corner, then drains and is an outline again.
const css = `
.la-emirati-dirham .la-emirati-dirham__fx-gold { opacity: 0; }
.la-emirati-dirham .la-emirati-dirham__fx-gleam { transform: scale(0); transform-box: view-box; transform-origin: 20px 5px; }
.la-emirati-dirham:hover .la-emirati-dirham__fx-gold, .la-emirati-dirham.la-on .la-emirati-dirham__fx-gold { animation: la-emirati-dirham-fx-gold 1.15s steps(1, end) both; }
.la-emirati-dirham:hover .la-emirati-dirham__fx-gold-in, .la-emirati-dirham.la-on .la-emirati-dirham__fx-gold-in { animation: la-emirati-dirham-fx-gold-in 1.15s both; }
.la-emirati-dirham:hover .la-emirati-dirham__fx-gleam, .la-emirati-dirham.la-on .la-emirati-dirham__fx-gleam { animation: la-emirati-dirham-fx-gleam 1.15s both; }
@keyframes la-emirati-dirham-fx-gold {
  0% { opacity: 0; }
  2.61% { opacity: 1; }
  93.91%, 100% { opacity: 0; }
}
@keyframes la-emirati-dirham-fx-gold-in {
  0% { transform: translate(0, 1px); animation-timing-function: steps(1, end); }
  2.61% { transform: translate(0, 1px); animation-timing-function: linear; }
  41.74% { transform: translate(-10px, -18.5px); animation-timing-function: steps(1, end); }
  67.83% { transform: translate(-10px, -18.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91%, 100% { transform: translate(-16px, 1px); }
}
@keyframes la-emirati-dirham-fx-gleam {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  40.87% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.17% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.43%, 100% { transform: scale(0) rotate(45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-emirati-dirham .la-emirati-dirham__fx-gold, .la-emirati-dirham .la-emirati-dirham__fx-gold-in, .la-emirati-dirham .la-emirati-dirham__fx-gleam { animation: none !important; } }
`

export function EmiratiDirhamIcon({ size = 24, animate, className, ...props }: EmiratiDirhamIconProps) {
  const id = `la-emirati-dirham-${useId().replace(/\W/g, '')}`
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
      className={`la-emirati-dirham${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-mould`}><path d="M11 4a8 8 0 0 1 0 16H6.406A.4.4 0 0 1 6 19.594V4.406A.4.4 0 0 1 6.406 4z" /></clipPath>
        <mask id={`${id}-bars`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" d="M7.6 10h17M7.6 14h17" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g clipPath={`url(#${id}-mould)`}>
            <g className="la-emirati-dirham__fx-gold">
              <path className="la-emirati-dirham__fx-gold-in" fill="#000" stroke="none" d="M-2 20q2.5-2.4 5 0t5 0 5 0 5 0 5 0 5 0 5 0v26H-2z" />
            </g>
          </g>
        </mask>
      </defs>
      <path d="M11 4a8 8 0 0 1 0 16H6.406A.4.4 0 0 1 6 19.594V4.406A.4.4 0 0 1 6.406 4z" />
      <g mask={`url(#${id}-dry)`}>
        <path d="M4 10h17" />
        <path d="M4 14h17" />
      </g>
      <g clipPath={`url(#${id}-mould)`}>
        <g mask={`url(#${id}-bars)`}>
          <g className="la-emirati-dirham__fx-gold">
            <path className="la-emirati-dirham__fx-gold-in" fill="currentColor" stroke="none" d="M-2 20q2.5-2.4 5 0t5 0 5 0 5 0 5 0 5 0 5 0v26H-2z" />
          </g>
        </g>
      </g>
      <path className="la-emirati-dirham__fx-gleam" fill="currentColor" stroke="none" d="M20 1.2q.5 3.3 3.8 3.8-3.3.5-3.8 3.8-.5-3.3-3.8-3.8 3.3-.5 3.8-3.8z" />
    </svg>
  )
}

export default EmiratiDirhamIcon
