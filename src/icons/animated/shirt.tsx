import { type SVGProps, useId } from 'react'

export interface ShirtIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Print shop: a squeegee is pulled down over the blank tee and leaves it in sailor stripes, pulled up and it is a
// black one with a star, and down once more and it is plain again.
const css = `
.la-shirt .la-shirt__fx-bar, .la-shirt .la-shirt__fx-stripes, .la-shirt .la-shirt__fx-star { opacity: 0; }
.la-shirt:hover .la-shirt__sweep, .la-shirt.la-on .la-shirt__sweep { animation: la-shirt-sweep 1.2s both; }
.la-shirt:hover .la-shirt__fx-bar, .la-shirt.la-on .la-shirt__fx-bar { animation: la-shirt-bar 1.2s both; }
.la-shirt:hover .la-shirt__fx-stripes, .la-shirt.la-on .la-shirt__fx-stripes { animation: la-shirt-stripes 1.2s both; }
.la-shirt:hover .la-shirt__fx-star, .la-shirt.la-on .la-shirt__fx-star { animation: la-shirt-star 1.2s both; }
.la-shirt:hover .la-shirt__tee, .la-shirt.la-on .la-shirt__tee { animation: la-shirt-tee 1.2s both; }
@keyframes la-shirt-sweep {
  0% { transform: translateY(3px); animation-timing-function: linear; }
  2.5% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translateY(22px); animation-timing-function: linear; }
  34.17% { transform: translateY(22px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: translateY(3px); animation-timing-function: linear; }
  70.83% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { transform: translateY(22px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-shirt-bar {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  28.33% { opacity: 0; animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; animation-timing-function: steps(1, end); }
  60% { opacity: 0; animation-timing-function: steps(1, end); }
  67.5% { opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-shirt-stripes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  56.67%, 100% { opacity: 0; }
}
@keyframes la-shirt-star {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; }
}
@keyframes la-shirt-tee {
  0% { transform: none; animation-timing-function: linear; }
  56.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shirt .la-shirt__sweep, .la-shirt .la-shirt__fx-bar, .la-shirt .la-shirt__fx-stripes, .la-shirt .la-shirt__fx-star, .la-shirt .la-shirt__tee { animation: none !important; } }
`

export function ShirtIcon({ size = 24, animate, className, ...props }: ShirtIconProps) {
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
      className={`la-shirt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shirt-above-${uid}`}><rect className="la-shirt__sweep" x="0" y="-30" width="24" height="27.6" /></clipPath>
        <clipPath id={`la-shirt-below-${uid}`}><rect className="la-shirt__sweep" x="0" y="2.4" width="24" height="30" /></clipPath>
        <clipPath id={`la-shirt-tee-${uid}`}><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" /></clipPath>
        <mask id={`la-shirt-print-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path fill="#000" stroke="#000" strokeWidth={.8} d="M12 8.6l1.75 3.55 3.9.57-2.82 2.75.66 3.9L12 17.53l-3.49 1.84.66-3.9-2.82-2.75 3.9-.57z" />
        </mask>
      </defs>
      <g className="la-shirt__tee">
        <g clipPath={`url(#la-shirt-tee-${uid})`}>
          <g clipPath={`url(#la-shirt-above-${uid})`}>
            <path className="la-shirt__fx-stripes" strokeLinecap="butt" d="M0 10h24M0 14h24M0 18h24" />
          </g>
          <g clipPath={`url(#la-shirt-below-${uid})`}>
            <path className="la-shirt__fx-star" fill="currentColor" stroke="none" mask={`url(#la-shirt-print-${uid})`} d="M0 0h24v24H0z" />
          </g>
        </g>
        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />
      </g>
      <g className="la-shirt__sweep">
        <path className="la-shirt__fx-bar" strokeWidth={3} d="M4 0h16" />
      </g>
    </svg>
  )
}

export default ShirtIcon
