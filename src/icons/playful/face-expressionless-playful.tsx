import { useId, type SVGProps } from 'react'

export interface FaceExpressionlessPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Deal with it: without moving a muscle it lets a pair of pixel sunglasses come down in jerky steps from above and settle
// over its eyes; light runs over the lenses and one corner flashes. Then they fly off again and it still has not blinked.
const css = `
.la-face-expressionless-playful .la-face-expressionless-playful__fx-shades-in { transform-box: view-box; transform-origin: 12px 10px; }
.la-face-expressionless-playful { overflow: visible; }
.la-face-expressionless-playful .la-face-expressionless-playful__fx-shades, .la-face-expressionless-playful .la-face-expressionless-playful__fx-behind { opacity: 0; }
.la-face-expressionless-playful .la-face-expressionless-playful__fx-flash { transform: scale(0); transform-box: view-box; transform-origin: 21.4px 2.8px; }
.la-face-expressionless-playful:hover .la-face-expressionless-playful__eyes, .la-face-expressionless-playful.la-on .la-face-expressionless-playful__eyes { animation: la-face-expressionless-playful-eyes 1.25s steps(1, end) both; }
.la-face-expressionless-playful:hover .la-face-expressionless-playful__fx-shades, .la-face-expressionless-playful.la-on .la-face-expressionless-playful__fx-shades { animation: la-face-expressionless-playful-fx-shades 1.25s steps(1, end) both; }
.la-face-expressionless-playful:hover .la-face-expressionless-playful__fx-behind, .la-face-expressionless-playful.la-on .la-face-expressionless-playful__fx-behind { animation: la-face-expressionless-playful-fx-behind 1.25s steps(1, end) both; }
.la-face-expressionless-playful:hover .la-face-expressionless-playful__fx-shades-in, .la-face-expressionless-playful.la-on .la-face-expressionless-playful__fx-shades-in { animation: la-face-expressionless-playful-fx-shades-in 1.25s both; }
.la-face-expressionless-playful:hover .la-face-expressionless-playful__fx-shades-shine, .la-face-expressionless-playful.la-on .la-face-expressionless-playful__fx-shades-shine { animation: la-face-expressionless-playful-fx-shades-shine 1.25s both; }
.la-face-expressionless-playful:hover .la-face-expressionless-playful__fx-flash, .la-face-expressionless-playful.la-on .la-face-expressionless-playful__fx-flash { animation: la-face-expressionless-playful-fx-flash 1.25s both; }
@keyframes la-face-expressionless-playful-eyes {
  0% { opacity: 1; }
  44.8% { opacity: 0; }
  76.8%, 100% { opacity: 1; }
}
@keyframes la-face-expressionless-playful-fx-shades {
  0% { opacity: 0; }
  9.6% { opacity: 1; }
  96.08%, 100% { opacity: 0; }
}
@keyframes la-face-expressionless-playful-fx-behind {
  0% { opacity: 0; }
  9.6% { opacity: 1; }
  44.8% { opacity: 0; }
  78.08% { opacity: 1; }
  96.08%, 100% { opacity: 0; }
}
@keyframes la-face-expressionless-playful-fx-shades-in {
  0% { transform: translateY(-12px); animation-timing-function: steps(1, end); }
  9.6% { transform: translateY(-12px); animation-timing-function: steps(1, end); }
  14.64% { transform: translateY(-10.29px); animation-timing-function: steps(1, end); }
  19.68% { transform: translateY(-8.57px); animation-timing-function: steps(1, end); }
  24.72% { transform: translateY(-6.86px); animation-timing-function: steps(1, end); }
  29.76% { transform: translateY(-5.14px); animation-timing-function: steps(1, end); }
  34.8% { transform: translateY(-3.43px); animation-timing-function: steps(1, end); }
  39.84% { transform: translateY(-1.71px); animation-timing-function: steps(1, end); }
  44.8% { transform: translateY(0) scale(1); animation-timing-function: linear; }
  76.8% { transform: translateY(0) scale(1); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  96%, 100% { transform: translateY(-13px) scale(0); }
}
@keyframes la-face-expressionless-playful-fx-shades-shine {
  0% { transform: translateX(-9px); animation-timing-function: steps(1, end); }
  49.6% { transform: translateX(-9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.8%, 100% { transform: translateX(22px); }
}
@keyframes la-face-expressionless-playful-fx-flash {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  59.2% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.4%, 69.6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: scale(0) rotate(45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-face-expressionless-playful .la-face-expressionless-playful__eyes, .la-face-expressionless-playful .la-face-expressionless-playful__fx-shades, .la-face-expressionless-playful .la-face-expressionless-playful__fx-behind, .la-face-expressionless-playful .la-face-expressionless-playful__fx-shades-in, .la-face-expressionless-playful .la-face-expressionless-playful__fx-shades-shine, .la-face-expressionless-playful .la-face-expressionless-playful__fx-flash { animation: none !important; } }
`

export function FaceExpressionlessPlayfulIcon({ size = 24, animate, className, ...props }: FaceExpressionlessPlayfulIconProps) {
  const id = `la-face-expressionless-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-face-expressionless-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-shine`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-face-expressionless-playful__fx-shades"><g className="la-face-expressionless-playful__fx-shades-shine"><path stroke="#000" strokeWidth={1.3} strokeLinecap="butt" d="m5 13.5 5-7M7.6 13.5l5-7" /></g></g>
        </mask>
        <mask id={`${id}-rim`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-face-expressionless-playful__fx-behind"><g className="la-face-expressionless-playful__fx-shades-in"><path fill="#000" stroke="#000" strokeWidth={2.4} d="M3.7 7.3h16.6v2.1h-1.1v1.6h-1.2v1.6h-3.8v-1.6h-1.2V9.6h-2V11H9.8v1.6H6V11H4.8V9.4H3.7z" /></g></g>
        </mask>
      </defs>
      <g className="la-face-expressionless-playful__eyes">
        <path d="M14 10h2" />
        <path d="M8 10h2" />
      </g>
      <path d="M8 16h8" />
      <circle mask={`url(#${id}-rim)`} cx="12" cy="12" r="10" />
      <g className="la-face-expressionless-playful__fx-shades">
        <g mask={`url(#${id}-shine)`}><path className="la-face-expressionless-playful__fx-shades-in" fill="currentColor" stroke="none" d="M3.7 7.3h16.6v2.1h-1.1v1.6h-1.2v1.6h-3.8v-1.6h-1.2V9.6h-2V11H9.8v1.6H6V11H4.8V9.4H3.7z" /></g>
      </g>
      <path className="la-face-expressionless-playful__fx-flash" fill="currentColor" stroke="none" d="M21.4-.6q.4 3 3.4 3.4-3 .4-3.4 3.4-.4-3-3.4-3.4 3-.4 3.4-3.4z" />
    </svg>
  )
}

export default FaceExpressionlessPlayfulIcon
