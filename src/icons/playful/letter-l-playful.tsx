import { type SVGProps, useId } from 'react'

export interface LetterLPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// L is for llama: the stem is its long neck and the foot its back. The L lifts off the ground and gets woolly, four
// legs drop down under it, a head with two ears pops up on top, and it trots on the spot before it all folds back
// into an L.
const css = `
.la-letter-l-playful .la-letter-l-playful__fx-head { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-l-playful .la-letter-l-playful__fx-leg-a { transform-box: view-box; transform-origin: 7.2px 15px; }
.la-letter-l-playful .la-letter-l-playful__fx-leg-a { opacity: 0; }
.la-letter-l-playful .la-letter-l-playful__fx-leg-b { transform-box: view-box; transform-origin: 10.4px 15px; }
.la-letter-l-playful .la-letter-l-playful__fx-leg-b { opacity: 0; }
.la-letter-l-playful .la-letter-l-playful__fx-leg-c { transform-box: view-box; transform-origin: 15.6px 15px; }
.la-letter-l-playful .la-letter-l-playful__fx-leg-c { opacity: 0; }
.la-letter-l-playful .la-letter-l-playful__fx-leg-d { transform-box: view-box; transform-origin: 18.8px 15px; }
.la-letter-l-playful .la-letter-l-playful__fx-leg-d { opacity: 0; }
.la-letter-l-playful:hover .la-letter-l-playful__fx-head, .la-letter-l-playful.la-on .la-letter-l-playful__fx-head { animation: la-letter-l-playful-head 1.3s both; }
.la-letter-l-playful:hover .la-letter-l-playful__fx-leg-a, .la-letter-l-playful.la-on .la-letter-l-playful__fx-leg-a { animation: la-letter-l-playful-trot-a 1.3s both; }
.la-letter-l-playful:hover .la-letter-l-playful__fx-leg-b, .la-letter-l-playful.la-on .la-letter-l-playful__fx-leg-b { animation: la-letter-l-playful-trot-b 1.3s both; }
.la-letter-l-playful:hover .la-letter-l-playful__fx-leg-c, .la-letter-l-playful.la-on .la-letter-l-playful__fx-leg-c { animation: la-letter-l-playful-trot-a 1.3s both; }
.la-letter-l-playful:hover .la-letter-l-playful__fx-leg-d, .la-letter-l-playful.la-on .la-letter-l-playful__fx-leg-d { animation: la-letter-l-playful-trot-b 1.3s both; }
.la-letter-l-playful:hover .la-letter-l-playful__llama, .la-letter-l-playful.la-on .la-letter-l-playful__llama { animation: la-letter-l-playful-bob 1.3s both; }
.la-letter-l-playful:hover .la-letter-l-playful__letter, .la-letter-l-playful.la-on .la-letter-l-playful__letter { animation: la-letter-l-playful-wool 1.3s both; }
@keyframes la-letter-l-playful-head {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  14.62% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.85%, 73.85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  83.85% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  83.92%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-l-playful-trot-a {
  0% { opacity: 0; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.54%, 29.23% { opacity: 1; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.15% { opacity: 1; transform: rotate(17deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.38% { opacity: 1; transform: rotate(-17deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.62% { opacity: 1; transform: rotate(17deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.62%, 71.54% { opacity: 1; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  81.54% { opacity: 1; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: steps(1, end); }
  81.62%, 100% { opacity: 0; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; }
}
@keyframes la-letter-l-playful-trot-b {
  0% { opacity: 0; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.54%, 29.23% { opacity: 1; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.15% { opacity: 1; transform: rotate(-17deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.38% { opacity: 1; transform: rotate(17deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.62% { opacity: 1; transform: rotate(-17deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.62%, 71.54% { opacity: 1; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  81.54% { opacity: 1; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: steps(1, end); }
  81.62%, 100% { opacity: 0; transform: rotate(0deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; }
}
@keyframes la-letter-l-playful-bob {
  0%, 29.23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.08% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.46% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.85% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.38% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.08%, 100% { transform: none; }
}
@keyframes la-letter-l-playful-wool {
  0% { transform: none; stroke-dasharray: 27.7 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.38%, 80% { transform: translate(.5px, -4.5px); stroke-dasharray: 21.1 60; stroke-dashoffset: -6; stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.69%, 100% { transform: none; stroke-dasharray: 27.7 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-l-playful .la-letter-l-playful__fx-head, .la-letter-l-playful .la-letter-l-playful__fx-leg-a, .la-letter-l-playful .la-letter-l-playful__fx-leg-b, .la-letter-l-playful .la-letter-l-playful__fx-leg-c, .la-letter-l-playful .la-letter-l-playful__fx-leg-d, .la-letter-l-playful .la-letter-l-playful__llama, .la-letter-l-playful .la-letter-l-playful__letter { animation: none !important; } }
`

export function LetterLPlayfulIcon({ size = 24, animate, className, ...props }: LetterLPlayfulIconProps) {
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
      className={`la-letter-l-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-l-playful-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <circle cx="5.9" cy="4.8" r=".9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-letter-l-playful__llama">
        <path className="la-letter-l-playful__fx-leg-a" strokeWidth={2.4} pathLength={1} d="M7.2 15v6.2" />
        <path className="la-letter-l-playful__fx-leg-b" strokeWidth={2.4} pathLength={1} d="M10.4 15v6.2" />
        <path className="la-letter-l-playful__fx-leg-c" strokeWidth={2.4} pathLength={1} d="M15.6 15v6.2" />
        <path className="la-letter-l-playful__fx-leg-d" strokeWidth={2.4} pathLength={1} d="M18.8 15v6.2" />
        <path className="la-letter-l-playful__letter" d="M6 4v15a1 1 0 0 0 1 1h11" />
        <g mask={`url(#la-letter-l-playful-eye-${uid})`}>
          <path className="la-letter-l-playful__fx-head" fill="currentColor" stroke="none" d="M4.9 3.2 4.9 1.6a.7.7 0 0 1 1.3-.4l.9 1.6.4-1.6a.7.7 0 0 1 1.3.1l.4 2.7V8H4.5L2.9 7.7a1.8 1.8 0 0 1-.2-3.5z" />
        </g>
      </g>
    </svg>
  )
}

export default LetterLPlayfulIcon
