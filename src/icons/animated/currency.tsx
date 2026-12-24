import { useId, type SVGProps } from 'react'

export interface CurrencyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Any currency you like: the blank sign floods in until it is a solid coin, and its mint tries one face on it after
// another, a dollar, a euro, a yen, the four rays flashing out at every strike; then the coin opens up blank again.
const css = `
.la-currency .la-currency__tl { --x: -1; --y: -1; }
.la-currency .la-currency__tr { --x: 1; --y: -1; }
.la-currency .la-currency__bl { --x: -1; --y: 1; }
.la-currency .la-currency__br { --x: 1; --y: 1; }
.la-currency .la-currency__fx-disc, .la-currency .la-currency__fx-dollar, .la-currency .la-currency__fx-euro, .la-currency .la-currency__fx-yen { opacity: 0; }
.la-currency .la-currency__fx-disc-hole, .la-currency .la-currency__fx-disc-pop { transform-box: view-box; transform-origin: 12px 12px; }
.la-currency:hover .la-currency__ray, .la-currency.la-on .la-currency__ray { animation: la-currency-ray 1.15s both; }
.la-currency:hover .la-currency__fx-disc, .la-currency.la-on .la-currency__fx-disc { animation: la-currency-fx-disc 1.15s steps(1, end) both; }
.la-currency:hover .la-currency__fx-disc-hole, .la-currency.la-on .la-currency__fx-disc-hole { animation: la-currency-fx-disc-hole 1.15s both; }
.la-currency:hover .la-currency__fx-disc-pop, .la-currency.la-on .la-currency__fx-disc-pop { animation: la-currency-fx-disc-pop 1.15s both; }
.la-currency:hover .la-currency__fx-dollar, .la-currency.la-on .la-currency__fx-dollar { animation: la-currency-fx-dollar 1.15s steps(1, end) both; }
.la-currency:hover .la-currency__fx-euro, .la-currency.la-on .la-currency__fx-euro { animation: la-currency-fx-euro 1.15s steps(1, end) both; }
.la-currency:hover .la-currency__fx-yen, .la-currency.la-on .la-currency__fx-yen { animation: la-currency-fx-yen 1.15s steps(1, end) both; }
@keyframes la-currency-ray {
  0% { transform: none; animation-timing-function: steps(1, end); }
  11.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.39% { transform: translate(calc(var(--x) * 1.3px), calc(var(--y) * 1.3px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.3% { transform: none; animation-timing-function: steps(1, end); }
  34.78% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.87% { transform: translate(calc(var(--x) * 1.3px), calc(var(--y) * 1.3px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.78% { transform: none; animation-timing-function: steps(1, end); }
  58.26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.35% { transform: translate(calc(var(--x) * 1.3px), calc(var(--y) * 1.3px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.26%, 100% { transform: none; }
}
@keyframes la-currency-fx-disc {
  0% { opacity: 0; }
  1.74% { opacity: 1; }
  93.91%, 100% { opacity: 0; }
}
@keyframes la-currency-fx-disc-hole {
  0% { transform: none; animation-timing-function: steps(1, end); }
  1.74% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.3% { transform: scale(0); animation-timing-function: steps(1, end); }
  80.87% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91%, 100% { transform: none; }
}
@keyframes la-currency-fx-disc-pop {
  0% { transform: scale(.55); animation-timing-function: steps(1, end); }
  11.3% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.13% { transform: none; animation-timing-function: steps(1, end); }
  34.7% { transform: none; animation-timing-function: steps(1, end); }
  34.78% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.61% { transform: none; animation-timing-function: steps(1, end); }
  58.17% { transform: none; animation-timing-function: steps(1, end); }
  58.26% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.09% { transform: none; animation-timing-function: steps(1, end); }
  81.65%, 100% { transform: none; }
}
@keyframes la-currency-fx-dollar {
  0% { opacity: 0; }
  11.3% { opacity: 1; }
  34.78%, 100% { opacity: 0; }
}
@keyframes la-currency-fx-euro {
  0% { opacity: 0; }
  34.78% { opacity: 1; }
  58.26%, 100% { opacity: 0; }
}
@keyframes la-currency-fx-yen {
  0% { opacity: 0; }
  58.26% { opacity: 1; }
  80.87%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-currency .la-currency__ray, .la-currency .la-currency__fx-disc, .la-currency .la-currency__fx-disc-hole, .la-currency .la-currency__fx-disc-pop, .la-currency .la-currency__fx-dollar, .la-currency .la-currency__fx-euro, .la-currency .la-currency__fx-yen { animation: none !important; } }
`

export function CurrencyIcon({ size = 24, animate, className, ...props }: CurrencyIconProps) {
  const id = `la-currency-${useId().replace(/\W/g, '')}`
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
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-currency__fx-disc-hole" cx="12" cy="12" r="7.2" fill="#000" stroke="none" />
          <g className="la-currency__fx-disc-pop" stroke="#000" strokeWidth={1.9}>
            <path className="la-currency__fx-dollar" d="M12 6.6v10.8M14.7 8.8h-3.9a1.6 1.6 0 0 0 0 3.2h2.4a1.6 1.6 0 0 1 0 3.2H9" />
            <path className="la-currency__fx-euro" d="M15.6 8.9a4.3 4.3 0 1 0 0 6.2M7 12h5.6" />
            <path className="la-currency__fx-yen" d="M8.8 7.2 12 11.6l3.2-4.4M12 11.6v5.6M9.2 13.8h5.6" />
          </g>
        </mask>
      </defs>
      <circle cx="12" cy="12" r="8" />
      <circle className="la-currency__fx-disc" mask={`url(#${id}-face)`} cx="12" cy="12" r="9" fill="currentColor" stroke="none" />
      <line className="la-currency__ray la-currency__tl" x1="3" x2="6" y1="3" y2="6" />
      <line className="la-currency__ray la-currency__tr" x1="21" x2="18" y1="3" y2="6" />
      <line className="la-currency__ray la-currency__bl" x1="3" x2="6" y1="21" y2="18" />
      <line className="la-currency__ray la-currency__br" x1="21" x2="18" y1="21" y2="18" />
    </svg>
  )
}

export default CurrencyIcon
