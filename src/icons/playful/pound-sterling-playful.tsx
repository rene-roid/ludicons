import { useId, type SVGProps } from 'react'

export interface PoundSterlingPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The coronation: a big royal crown, arches, orb and cross, is lowered onto the head of the pound sign, which gives a little under
// the weight of it, and it shines twice in all directions. Then the crown is put away until the next King.
const css = `
.la-pound-sterling-playful { overflow: visible; }
.la-pound-sterling-playful .la-pound-sterling-playful__sign { transform-box: view-box; transform-origin: 12px 22px; }
.la-pound-sterling-playful .la-pound-sterling-playful__fx-crown, .la-pound-sterling-playful .la-pound-sterling-playful__fx-rays { opacity: 0; }
.la-pound-sterling-playful .la-pound-sterling-playful__fx-crown-in { transform-box: view-box; transform-origin: 12px 8px; }
.la-pound-sterling-playful:hover .la-pound-sterling-playful__sign, .la-pound-sterling-playful.la-on .la-pound-sterling-playful__sign { animation: la-pound-sterling-playful-sign 1.3s both; }
.la-pound-sterling-playful:hover .la-pound-sterling-playful__fx-crown, .la-pound-sterling-playful.la-on .la-pound-sterling-playful__fx-crown { animation: la-pound-sterling-playful-fx-crown 1.3s steps(1, end) both; }
.la-pound-sterling-playful:hover .la-pound-sterling-playful__fx-crown-in, .la-pound-sterling-playful.la-on .la-pound-sterling-playful__fx-crown-in { animation: la-pound-sterling-playful-fx-crown-in 1.3s both; }
.la-pound-sterling-playful:hover .la-pound-sterling-playful__fx-rays, .la-pound-sterling-playful.la-on .la-pound-sterling-playful__fx-rays { animation: la-pound-sterling-playful-fx-rays 1.3s both; }
@keyframes la-pound-sterling-playful-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.54% { transform: translateY(0px) scale(.62); stroke-width: 2.9px; animation-timing-function: steps(1, end); }
  26.15% { transform: translateY(0px) scale(.62); stroke-width: 2.9px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.23% { transform: translateY(1.2px) scale(.62); stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.15% { transform: translateY(0px) scale(.62); stroke-width: 2.9px; animation-timing-function: steps(1, end); }
  70% { transform: translateY(0px) scale(.62); stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pound-sterling-playful-fx-crown {
  0% { opacity: 0; }
  11.54% { opacity: 1; }
  86%, 100% { opacity: 0; }
}
@keyframes la-pound-sterling-playful-fx-crown-in {
  0% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  11.54% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.15% { transform: translateY(-.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.23% { transform: translateY(.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.15% { transform: translateY(-.7px); animation-timing-function: steps(1, end); }
  66% { transform: translateY(-.7px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: translateY(-7px) scale(0); }
}
@keyframes la-pound-sterling-playful-fx-rays {
  0% { opacity: 0; stroke-dasharray: 3.1 9; stroke-dashoffset: 3.1; animation-timing-function: steps(1, end); }
  31% { opacity: 1; stroke-dasharray: 3.1 9; stroke-dashoffset: 3.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 38% { opacity: 1; stroke-dasharray: 3.1 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { opacity: 1; stroke-dasharray: 3.1 9; stroke-dashoffset: -3.1; animation-timing-function: steps(1, end); }
  46.1% { opacity: 0; stroke-dasharray: 3.1 9; stroke-dashoffset: 3.1; animation-timing-function: steps(1, end); }
  49% { opacity: 1; stroke-dasharray: 3.1 9; stroke-dashoffset: 3.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 56% { opacity: 1; stroke-dasharray: 3.1 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69% { opacity: 1; stroke-dasharray: 3.1 9; stroke-dashoffset: -3.1; animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; stroke-dasharray: 3.1 9; stroke-dashoffset: -3.1; }
}
@media (prefers-reduced-motion: reduce) { .la-pound-sterling-playful .la-pound-sterling-playful__sign, .la-pound-sterling-playful .la-pound-sterling-playful__fx-crown, .la-pound-sterling-playful .la-pound-sterling-playful__fx-crown-in, .la-pound-sterling-playful .la-pound-sterling-playful__fx-rays { animation: none !important; } }
`

export function PoundSterlingPlayfulIcon({ size = 24, animate, className, ...props }: PoundSterlingPlayfulIconProps) {
  const id = `la-pound-sterling-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-pound-sterling-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gems`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1.1} d="M12 4.4v3.2M8.6 3.6q-1 1.8.2 4M15.4 3.6q1 1.8-.2 4" />
        </mask>
      </defs>
      <g className="la-pound-sterling-playful__sign">
        <path d="M17 18a2 2 0 0 1-2 2H5a3 3 0 0 0 3-3V8a4 4 0 0 1 8 0" />
        <path d="M6 12h7" />
      </g>
      <g className="la-pound-sterling-playful__fx-crown">
        <g className="la-pound-sterling-playful__fx-crown-in">
          <path className="la-pound-sterling-playful__fx-crown-in-art" mask={`url(#${id}-gems)`} fill="currentColor" stroke="none" d="M6.4 6.9C3.2 3.6 4.7.1 8 .1c1.7 0 3.1.8 4 2 .9-1.2 2.3-2 4-2 3.3 0 4.8 3.5 1.6 6.8zM6.2 7.9h11.6v2.2H6.2z" />
          <path className="la-pound-sterling-playful__fx-crown-in-art" strokeWidth={1.5} d="M12-3.6V.6M10.3-2h3.4" />
        </g>
      </g>
      <path className="la-pound-sterling-playful__fx-rays" d="M1.4 5.4h-3M2.6-.6.4-2.4M22.6 5.4h3M21.4-.6l2.2-1.8" />
    </svg>
  )
}

export default PoundSterlingPlayfulIcon
