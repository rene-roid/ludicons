import { useId, type SVGProps } from 'react'

export interface DollarSignPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loot: the dollar sign shrinks to a label as a fat money bag swells up around it; the bag is heaved up and dumped
// down so heavily that coins jump out of its neck. Then the bag is gone and the sign stands there again.
const css = `
.la-dollar-sign-playful { overflow: visible; }
.la-dollar-sign-playful .la-dollar-sign-playful__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-dollar-sign-playful .la-dollar-sign-playful__fx-label { opacity: 0; }
.la-dollar-sign-playful .la-dollar-sign-playful__fx-label-in { transform-box: view-box; transform-origin: 12px 12px; }
.la-dollar-sign-playful .la-dollar-sign-playful__fx-bag, .la-dollar-sign-playful .la-dollar-sign-playful__fx-coins { opacity: 0; transform-box: view-box; transform-origin: 12px 22px; }
.la-dollar-sign-playful .la-dollar-sign-playful__fx-bag-in { transform-box: view-box; transform-origin: 12px 22px; }
.la-dollar-sign-playful:hover .la-dollar-sign-playful__sign, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__sign, .la-dollar-sign-playful:hover .la-dollar-sign-playful__fx-label-in, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__fx-label-in { animation: la-dollar-sign-playful-sign 1.2s both; }
.la-dollar-sign-playful:hover .la-dollar-sign-playful__fx-label, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__fx-label { animation: la-dollar-sign-playful-fx-label 1.2s steps(1, end) both; }
.la-dollar-sign-playful:hover .la-dollar-sign-playful__real, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__real { animation: la-dollar-sign-playful-real 1.2s steps(1, end) both; }
.la-dollar-sign-playful:hover .la-dollar-sign-playful__fx-bag, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__fx-bag { animation: la-dollar-sign-playful-fx-bag 1.2s steps(1, end) both; }
.la-dollar-sign-playful:hover .la-dollar-sign-playful__fx-bag-in, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__fx-bag-in { animation: la-dollar-sign-playful-fx-bag-in 1.2s both; }
.la-dollar-sign-playful:hover .la-dollar-sign-playful__fx-coins, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__fx-coins { animation: la-dollar-sign-playful-fx-coins 1.2s steps(1, end) both; }
.la-dollar-sign-playful:hover .la-dollar-sign-playful__fx-coins-l, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__fx-coins-l { animation: la-dollar-sign-playful-fx-coins-l 1.2s both; }
.la-dollar-sign-playful:hover .la-dollar-sign-playful__fx-coins-r, .la-dollar-sign-playful.la-on .la-dollar-sign-playful__fx-coins-r { animation: la-dollar-sign-playful-fx-coins-r 1.2s both; }
@keyframes la-dollar-sign-playful-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: translateY(3px) scale(.5); stroke-width: 3.6px; animation-timing-function: steps(1, end); }
  81.67% { transform: translateY(3px) scale(.5); stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-dollar-sign-playful-fx-label {
  0% { opacity: 0; }
  11.67% { opacity: 1; }
  82.5%, 100% { opacity: 0; }
}
@keyframes la-dollar-sign-playful-real {
  0% { opacity: 1; }
  12.5% { opacity: 0; }
  81.67%, 100% { opacity: 1; }
}
@keyframes la-dollar-sign-playful-fx-bag {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  81.67%, 100% { opacity: 0; }
}
@keyframes la-dollar-sign-playful-fx-bag-in {
  0% { transform: scale(.62); animation-timing-function: steps(1, end); }
  12.5% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { transform: none; animation-timing-function: steps(1, end); }
  27.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { transform: translateY(-3.2px); animation-timing-function: steps(1, end); }
  41.67% { transform: translateY(-3.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.17% { transform: scale(1.05, .93); animation-timing-function: steps(1, end); }
  54.17% { transform: scale(1.05, .93); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.33% { transform: none; animation-timing-function: steps(1, end); }
  75% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.67%, 100% { transform: scale(.62); }
}
@keyframes la-dollar-sign-playful-fx-coins {
  0% { opacity: 0; }
  50% { opacity: 1; }
  77.5%, 100% { opacity: 0; }
}
@keyframes la-dollar-sign-playful-fx-coins-l {
  0% { transform: none; animation-timing-function: steps(1, end); }
  50% { transform: none; animation-timing-function: linear; }
  54.58% { transform: translate(-1.20px, -2.78px); animation-timing-function: linear; }
  59.17% { transform: translate(-2.40px, -4.18px); animation-timing-function: linear; }
  63.75% { transform: translate(-3.60px, -4.20px); animation-timing-function: linear; }
  68.33% { transform: translate(-4.80px, -2.84px); animation-timing-function: linear; }
  72.92% { transform: translate(-6.00px, -0.11px); animation-timing-function: linear; }
  77.5%, 100% { transform: translate(-7.20px, 4.00px); }
}
@keyframes la-dollar-sign-playful-fx-coins-r {
  0% { transform: none; animation-timing-function: steps(1, end); }
  50% { transform: none; animation-timing-function: linear; }
  54.58% { transform: translate(1.20px, -2.78px); animation-timing-function: linear; }
  59.17% { transform: translate(2.40px, -4.18px); animation-timing-function: linear; }
  63.75% { transform: translate(3.60px, -4.20px); animation-timing-function: linear; }
  68.33% { transform: translate(4.80px, -2.84px); animation-timing-function: linear; }
  72.92% { transform: translate(6.00px, -0.11px); animation-timing-function: linear; }
  77.5%, 100% { transform: translate(7.20px, 4.00px); }
}
@media (prefers-reduced-motion: reduce) { .la-dollar-sign-playful .la-dollar-sign-playful__sign, .la-dollar-sign-playful .la-dollar-sign-playful__fx-label-in, .la-dollar-sign-playful .la-dollar-sign-playful__fx-label, .la-dollar-sign-playful .la-dollar-sign-playful__real, .la-dollar-sign-playful .la-dollar-sign-playful__fx-bag, .la-dollar-sign-playful .la-dollar-sign-playful__fx-bag-in, .la-dollar-sign-playful .la-dollar-sign-playful__fx-coins, .la-dollar-sign-playful .la-dollar-sign-playful__fx-coins-l, .la-dollar-sign-playful .la-dollar-sign-playful__fx-coins-r { animation: none !important; } }
`

export function DollarSignPlayfulIcon({ size = 24, animate, className, ...props }: DollarSignPlayfulIconProps) {
  const id = `la-dollar-sign-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-dollar-sign-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-label`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-dollar-sign-playful__fx-label">
            <path className="la-dollar-sign-playful__fx-label-in" stroke="#000" d="M12 3v18M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6" />
          </g>
        </mask>
      </defs>
      <g className="la-dollar-sign-playful__real">
        <g className="la-dollar-sign-playful__sign">
          <path d="M12 3v18" />
          <path d="M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6" />
        </g>
      </g>
      <g className="la-dollar-sign-playful__fx-bag" fill="currentColor" strokeWidth={1.2}>
        <g className="la-dollar-sign-playful__fx-bag-in">
          <path className="la-dollar-sign-playful__fx-bag-in-art" mask={`url(#${id}-label)`} d="M9.6 8.2C5.4 10.6 2.8 14.6 2.8 17.6c0 2.8 1.8 4.4 4.6 4.4h9.2c2.8 0 4.6-1.6 4.6-4.4 0-3-2.6-7-6.8-9.4z" />
          <path className="la-dollar-sign-playful__fx-bag-in-art" d="M10 5.9 8.4 3.4q1.8.9 3.6-.2 1.8 1.1 3.6.2L14 5.9z" />
        </g>
      </g>
      <g className="la-dollar-sign-playful__fx-coins" fill="currentColor" stroke="none">
        <circle className="la-dollar-sign-playful__fx-coins-l" cx="9.4" cy="3.4" r="1.9" />
        <circle className="la-dollar-sign-playful__fx-coins-r" cx="14.6" cy="3.4" r="1.9" />
      </g>
    </svg>
  )
}

export default DollarSignPlayfulIcon
