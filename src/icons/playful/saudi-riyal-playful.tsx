import { useId, type SVGProps } from 'react'

export interface SaudiRiyalPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Welcome: in Saudi Arabia a guest gets coffee first. The beaked brass pot, the dallah, is lifted and tipped, the coffee runs
// in a long stream into the little cup until it is full, and it steams.
const css = `
.la-saudi-riyal-playful { overflow: visible; }
.la-saudi-riyal-playful .la-saudi-riyal-playful__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-saudi-riyal-playful .la-saudi-riyal-playful__fx-pot, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-stream, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-steam { opacity: 0; }
.la-saudi-riyal-playful .la-saudi-riyal-playful__fx-pot-in { transform-box: view-box; transform-origin: 14px 10px; }
.la-saudi-riyal-playful .la-saudi-riyal-playful__fx-pot-pop { transform-box: view-box; transform-origin: 12px 12px; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__sign, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__sign { animation: la-saudi-riyal-playful-sign 1.3s both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__real, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__real { animation: la-saudi-riyal-playful-real 1.3s steps(1, end) both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__fx-pot, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__fx-pot { animation: la-saudi-riyal-playful-fx-pot 1.3s steps(1, end) both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__fx-pot-pop, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__fx-pot-pop { animation: la-saudi-riyal-playful-fx-pot-pop 1.3s both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__fx-pot-in, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__fx-pot-in { animation: la-saudi-riyal-playful-fx-pot-in 1.3s both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__fx-stream, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__fx-stream { animation: la-saudi-riyal-playful-fx-stream 1.3s steps(1, end) both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__fx-stream-in, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__fx-stream-in { animation: la-saudi-riyal-playful-fx-stream-in 1.3s both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__fx-pot-coffee, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__fx-pot-coffee { animation: la-saudi-riyal-playful-fx-pot-coffee 1.3s both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__fx-steam, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__fx-steam { animation: la-saudi-riyal-playful-fx-steam 1.3s steps(1, end) both; }
.la-saudi-riyal-playful:hover .la-saudi-riyal-playful__fx-steam-in, .la-saudi-riyal-playful.la-on .la-saudi-riyal-playful__fx-steam-in { animation: la-saudi-riyal-playful-fx-steam-in 1.3s both; }
@keyframes la-saudi-riyal-playful-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.77% { transform: scale(.4); stroke-width: 3.6px; animation-timing-function: steps(1, end); }
  77% { transform: scale(.25); stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-saudi-riyal-playful-real {
  0% { opacity: 1; }
  10.77% { opacity: 0; }
  77%, 100% { opacity: 1; }
}
@keyframes la-saudi-riyal-playful-fx-pot {
  0% { opacity: 0; }
  10.77% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-saudi-riyal-playful-fx-pot-pop {
  0% { transform: scale(.6); animation-timing-function: steps(1, end); }
  10.77% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.23% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87%, 100% { transform: scale(0); }
}
@keyframes la-saudi-riyal-playful-fx-pot-in {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.08% { transform: translate(.3px, -2.5px) rotate(-32deg); animation-timing-function: steps(1, end); }
  59.23% { transform: translate(.3px, -2.5px) rotate(-32deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-saudi-riyal-playful-fx-stream {
  0% { opacity: 0; }
  31.54% { opacity: 1; }
  60.77%, 100% { opacity: 0; }
}
@keyframes la-saudi-riyal-playful-fx-stream-in {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  31.54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.77%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@keyframes la-saudi-riyal-playful-fx-pot-coffee {
  0% { transform: translateY(5px); animation-timing-function: steps(1, end); }
  39.23% { transform: translateY(5px); animation-timing-function: linear; }
  56.92%, 100% { transform: none; }
}
@keyframes la-saudi-riyal-playful-fx-steam {
  0% { opacity: 0; }
  58.46% { opacity: 1; }
  78%, 100% { opacity: 0; }
}
@keyframes la-saudi-riyal-playful-fx-steam-in {
  0%, 58.46% { stroke-dasharray: 8.4 20; stroke-dashoffset: 8.4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { stroke-dasharray: 8.4 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { stroke-dasharray: 8.4 20; stroke-dashoffset: -8.4; }
}
@media (prefers-reduced-motion: reduce) { .la-saudi-riyal-playful .la-saudi-riyal-playful__sign, .la-saudi-riyal-playful .la-saudi-riyal-playful__real, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-pot, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-pot-pop, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-pot-in, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-stream, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-stream-in, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-pot-coffee, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-steam, .la-saudi-riyal-playful .la-saudi-riyal-playful__fx-steam-in { animation: none !important; } }
`

export function SaudiRiyalPlayfulIcon({ size = 24, animate, className, ...props }: SaudiRiyalPlayfulIconProps) {
  const id = `la-saudi-riyal-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-saudi-riyal-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cup`}><path d="M.4 17.2h7.2l-.8 5.6H1.2z" /></clipPath>
      </defs>
      <g className="la-saudi-riyal-playful__real">
        <g className="la-saudi-riyal-playful__sign">
          <path d="M10 2.977v13.19a2 2 0 0 1-1.23 1.846L4 19.999" />
          <path d="M14 4v9.523a1 1 0 0 0 1.371.928L19 13" />
          <path d="m19 18-5 2" />
          <path d="M19 8 4 14" />
        </g>
      </g>
      <g className="la-saudi-riyal-playful__fx-pot">
        <g className="la-saudi-riyal-playful__fx-pot-pop">
          <g className="la-saudi-riyal-playful__fx-pot-in">
            <path className="la-saudi-riyal-playful__fx-pot-in-art" fill="currentColor" strokeWidth={.8} d="M15.4 8.8c.6 1.2 2.6 3.4 2.6 6 0 1.8-1 3-1.4 3.8l1.4 2.4H9.6l1.4-2.4c-.8-1-1.6-2.2-1.4-4.2C7.8 13 7 10.6 4.4 9.6c3.4-1 5.6.6 6.6 1.6.6-.8 1-1.6 1.2-2.4zM12 7.4c.2-2 1-3.2 1.8-4V1.6L14 .8l.2.8v1.8c.8.8 1.4 2 1.6 4z" />
            <path className="la-saudi-riyal-playful__fx-pot-in-art" d="M17.6 9.2c4.4-1 5.6 4.4 1.6 7.4" />
          </g>
          <path className="la-saudi-riyal-playful__fx-pot-pop-art" strokeWidth={1.6} d="M.8 17.4h6.4l-.7 5H1.5z" />
          <g clipPath={`url(#${id}-cup)`}><path className="la-saudi-riyal-playful__fx-pot-coffee" fill="currentColor" stroke="none" d="M0 18h8v5.4H0z" /></g>
        </g>
      </g>
      <g className="la-saudi-riyal-playful__fx-stream"><path className="la-saudi-riyal-playful__fx-stream-in" pathLength={1} strokeWidth={1.7} d="M5 13.2q-.9 2.4-.9 7.4" /></g>
      <g className="la-saudi-riyal-playful__fx-steam"><path className="la-saudi-riyal-playful__fx-steam-in" strokeWidth={1.8} d="M1.6 14.8q-1.7-1.8 0-3.6t0-3.6" /></g>
    </svg>
  )
}

export default SaudiRiyalPlayfulIcon
