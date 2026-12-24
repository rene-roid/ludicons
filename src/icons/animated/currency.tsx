import { type SVGProps, useId } from 'react'

export interface CurrencyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Any currency: the coin closes in until it is solid, a dollar and then a euro roll through its face like figures on a
// counter, and it opens up blank again.
const css = `
.la-currency .la-currency__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-currency .la-currency__fx-ink, .la-currency .la-currency__fx-reel { opacity: 0; }
.la-currency:hover .la-currency__hole, .la-currency.la-on .la-currency__hole { animation: la-currency-hole 1.1s both; }
.la-currency:hover .la-currency__fx-reel, .la-currency.la-on .la-currency__fx-reel { animation: la-currency-fx-reel 1.1s both; }
.la-currency:hover .la-currency__fx-ink, .la-currency.la-on .la-currency__fx-ink { animation: la-currency-fx-ink 1.1s both; }
@keyframes la-currency-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.52%, 77.39% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-currency-fx-reel {
  0%, 4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.35, .1, .2, 1); }
  27%, 42% { opacity: 1; transform: translateY(-16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.87%, 69.57% { opacity: 1; transform: translateY(-32px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  82.61% { opacity: 1; transform: translateY(-46px); animation-timing-function: steps(1, end); }
  82.7%, 100% { opacity: 0; transform: translateY(-46px); }
}
@keyframes la-currency-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-currency .la-currency__hole, .la-currency .la-currency__fx-reel, .la-currency .la-currency__fx-ink { animation: none !important; } }
`

export function CurrencyIcon({ size = 24, animate, className, ...props }: CurrencyIconProps) {
  const id = `la-currency-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-currency${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-currency__hole" cx="12" cy="12" r="7.3" fill="#000" stroke="none" />
          <g className="la-currency__fx-reel" stroke="#000" strokeWidth={1.9}>
            <path d="M12 22.6v10.8M14.7 24.8h-3.9a1.6 1.6 0 0 0 0 3.2h2.4a1.6 1.6 0 0 1 0 3.2H9" />
            <path d="M15.6 40.9a4.3 4.3 0 1 0 0 6.2M7 44h5.6" />
          </g>
        </mask>
      </defs>
      <circle cx="12" cy="12" r="8" />
      <g mask={`url(#${id}-face)`}>
        <circle className="la-currency__fx-ink" cx="12" cy="12" r="7.3" fill="currentColor" stroke="none" />
      </g>
      <line x1="3" x2="6" y1="3" y2="6" />
      <line x1="21" x2="18" y1="3" y2="6" />
      <line x1="3" x2="6" y1="21" y2="18" />
      <line x1="21" x2="18" y1="21" y2="18" />
    </svg>
  )
}

export default CurrencyIcon
