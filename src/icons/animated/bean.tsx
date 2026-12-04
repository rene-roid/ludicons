import type { SVGProps } from 'react'

export interface BeanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Jumping bean: something inside kicks it, so it jerks one way, then the other, crouches and leaps, tumbling a
// full turn as it hops clear of the ground, lands with a squash and rocks to rest.
const css = `
.la-bean { overflow: visible; }
.la-bean .la-bean__hop { transform-box: view-box; transform-origin: 12px 12px; }
.la-bean .la-bean__spin { transform-box: view-box; transform-origin: 12px 13px; }
.la-bean .la-bean__squash { transform-box: view-box; transform-origin: 12px 22px; }
.la-bean:hover .la-bean__hop, .la-bean.la-on .la-bean__hop { animation: la-bean-hop 1.3s both; }
.la-bean:hover .la-bean__spin, .la-bean.la-on .la-bean__spin { animation: la-bean-spin 1.3s both; }
.la-bean:hover .la-bean__squash, .la-bean.la-on .la-bean__squash { animation: la-bean-squash 1.3s both; }
@keyframes la-bean-hop {
  0%, 3.08% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.69% { transform: translateX(-1px) rotate(-11deg); animation-timing-function: ease-in-out; }
  13.85% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.23% { transform: translateX(1px) rotate(12deg); animation-timing-function: ease-in-out; }
  26.15%, 37.69% { transform: none; animation-timing-function: cubic-bezier(.15, .7, .35, 1); }
  50% { transform: translateY(-3.4px) scale(.92); animation-timing-function: cubic-bezier(.6, 0, .85, .45); }
  61.54% { transform: none; animation-timing-function: ease-out; }
  69.23% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  76.92% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  84.62% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  91.54%, 100% { transform: none; }
}
@keyframes la-bean-spin {
  0%, 38.46% { transform: none; animation-timing-function: cubic-bezier(.3, .1, .6, 1); }
  60.77% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  60.92%, 100% { transform: none; }
}
@keyframes la-bean-squash {
  0%, 26.15% { transform: none; animation-timing-function: ease-in-out; }
  36.15% { transform: scale(1.12, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.54% { transform: scale(.93, 1.08); animation-timing-function: ease-in-out; }
  50.77%, 60.77% { transform: none; animation-timing-function: ease-out; }
  64.62% { transform: scale(1.14, .78); animation-timing-function: ease-in-out; }
  71.54% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  77.69% { transform: scale(1.02, .98); animation-timing-function: ease-in-out; }
  83.08%, 100% { transform: none; }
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
        <g className="la-bean__squash">
          <g className="la-bean__spin">
            <path d="M10.165 6.598C9.954 7.478 9.64 8.36 9 9s-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402" />
            <path d="M5.341 10.62a4 4 0 1 0 5.279-5.28" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BeanIcon
