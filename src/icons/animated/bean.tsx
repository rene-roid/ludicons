import type { SVGProps } from 'react'

export interface BeanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Jumping bean: something inside kicks it, so it jerks one way, then the other, crouches and leaps, tumbling a
// full turn in the air, lands with a squash and rocks to rest.
const css = `
.la-bean .la-bean__hop { transform-box: view-box; transform-origin: 12px 12px; }
.la-bean .la-bean__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-bean .la-bean__squash { transform-box: view-box; transform-origin: 12px 22px; }
.la-bean:hover .la-bean__hop, .la-bean.la-on .la-bean__hop { animation: la-bean-hop 1.2s both; }
.la-bean:hover .la-bean__spin, .la-bean.la-on .la-bean__spin { animation: la-bean-spin 1.2s both; }
.la-bean:hover .la-bean__squash, .la-bean.la-on .la-bean__squash { animation: la-bean-squash 1.2s both; }
@keyframes la-bean-hop {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: translateX(-1px) rotate(-11deg); animation-timing-function: ease-in-out; }
  14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: translateX(1px) rotate(12deg); animation-timing-function: ease-in-out; }
  26%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(-2.2px) scale(.76); animation-timing-function: ease-out; }
  52% { transform: translateY(-3.1px) scale(.7); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { transform: none; animation-timing-function: ease-out; }
  71% { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  79% { transform: rotate(4.5deg); animation-timing-function: ease-in-out; }
  87% { transform: rotate(-1.8deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-bean-spin {
  0%, 41% { transform: none; animation-timing-function: cubic-bezier(.35, .05, .55, 1); }
  63% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  63.1%, 100% { transform: none; }
}
@keyframes la-bean-squash {
  0%, 28% { transform: none; animation-timing-function: ease-in-out; }
  36% { transform: scale(1.1, .82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { transform: scale(.92, 1.08); animation-timing-function: ease-in-out; }
  52%, 62% { transform: none; animation-timing-function: ease-out; }
  65% { transform: scale(1.12, .8); animation-timing-function: ease-in-out; }
  73% { transform: scale(.96, 1.04); animation-timing-function: ease-in-out; }
  81% { transform: scale(1.02, .98); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bean .la-bean__hop, .la-bean .la-bean__spin, .la-bean .la-bean__squash { animation: none !important; } }
`

export function BeanIcon({ size = 24, animate, className, ...props }: BeanIconProps) {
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
      className={`la-bean${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bean__hop">
        <g className="la-bean__spin">
          <g className="la-bean__squash">
            <path d="M10.165 6.598C9.954 7.478 9.64 8.36 9 9s-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402" />
            <path d="M5.341 10.62a4 4 0 1 0 5.279-5.28" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BeanIcon
