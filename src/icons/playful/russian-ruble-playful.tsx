import { useId, type SVGProps } from 'react'

export interface RussianRublePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Matryoshka: the ruble is packed away inside a nesting doll. The doll pops open and there is a smaller one in it, that one
// grows up and pops open too, and out of the last one comes the ruble, back to its full size.
const css = `
.la-russian-ruble-playful { overflow: visible; }
.la-russian-ruble-playful .la-russian-ruble-playful__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-russian-ruble-playful .la-russian-ruble-playful__fx-big, .la-russian-ruble-playful .la-russian-ruble-playful__fx-small { opacity: 0; }
.la-russian-ruble-playful .la-russian-ruble-playful__fx-big-in, .la-russian-ruble-playful .la-russian-ruble-playful__fx-small-in { transform-box: view-box; transform-origin: 12px 12px; }
.la-russian-ruble-playful .la-russian-ruble-playful__fx-big-top1, .la-russian-ruble-playful .la-russian-ruble-playful__fx-small-top2 { transform-box: view-box; transform-origin: 12px 6px; }
.la-russian-ruble-playful .la-russian-ruble-playful__fx-big-bot1, .la-russian-ruble-playful .la-russian-ruble-playful__fx-small-bot2 { transform-box: view-box; transform-origin: 12px 18px; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__sign, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__sign { animation: la-russian-ruble-playful-sign 1.3s both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__real, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__real { animation: la-russian-ruble-playful-real 1.3s steps(1, end) both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__fx-big, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__fx-big { animation: la-russian-ruble-playful-fx-big 1.3s steps(1, end) both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__fx-big-in, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__fx-big-in { animation: la-russian-ruble-playful-fx-big-in 1.3s both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__fx-big-top1, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__fx-big-top1 { animation: la-russian-ruble-playful-fx-big-top1 1.3s both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__fx-big-bot1, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__fx-big-bot1 { animation: la-russian-ruble-playful-fx-big-bot1 1.3s both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__fx-small-top2, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__fx-small-top2 { animation: la-russian-ruble-playful-fx-small-top2 1.3s both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__fx-small-bot2, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__fx-small-bot2 { animation: la-russian-ruble-playful-fx-small-bot2 1.3s both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__fx-small, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__fx-small { animation: la-russian-ruble-playful-fx-small 1.3s steps(1, end) both; }
.la-russian-ruble-playful:hover .la-russian-ruble-playful__fx-small-in, .la-russian-ruble-playful.la-on .la-russian-ruble-playful__fx-small-in { animation: la-russian-ruble-playful-fx-small-in 1.3s both; }
@keyframes la-russian-ruble-playful-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.77% { transform: scale(.42); stroke-width: 3.8px; animation-timing-function: steps(1, end); }
  60.77% { transform: scale(.42); stroke-width: 3.8px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.38% { transform: scale(.42); stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.23%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-russian-ruble-playful-real {
  0% { opacity: 1; }
  10.77% { opacity: 0; }
  60.77%, 100% { opacity: 1; }
}
@keyframes la-russian-ruble-playful-fx-big {
  0% { opacity: 0; }
  10.77% { opacity: 1; }
  54.62%, 100% { opacity: 0; }
}
@keyframes la-russian-ruble-playful-fx-big-in {
  0% { transform: scale(.6); animation-timing-function: steps(1, end); }
  10.77% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.23%, 100% { transform: none; }
}
@keyframes la-russian-ruble-playful-fx-big-top1 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  33.08% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.46% { transform: translateY(-12px) scale(.55); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.62%, 100% { transform: translateY(-13.8px) scale(0); }
}
@keyframes la-russian-ruble-playful-fx-big-bot1 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  33.08% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.46% { transform: translateY(10px) scale(.55); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.62%, 100% { transform: translateY(11.5px) scale(0); }
}
@keyframes la-russian-ruble-playful-fx-small-top2 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60.77% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.15% { transform: translateY(-13px) scale(.55); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.31%, 100% { transform: translateY(-14.95px) scale(0); }
}
@keyframes la-russian-ruble-playful-fx-small-bot2 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60.77% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.15% { transform: translateY(12px) scale(.55); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.31%, 100% { transform: translateY(13.8px) scale(0); }
}
@keyframes la-russian-ruble-playful-fx-small {
  0% { opacity: 0; }
  33.08% { opacity: 1; }
  82.31%, 100% { opacity: 0; }
}
@keyframes la-russian-ruble-playful-fx-small-in {
  0% { transform: scale(.42); animation-timing-function: steps(1, end); }
  36.15% { transform: scale(.42); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.77%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-russian-ruble-playful .la-russian-ruble-playful__sign, .la-russian-ruble-playful .la-russian-ruble-playful__real, .la-russian-ruble-playful .la-russian-ruble-playful__fx-big, .la-russian-ruble-playful .la-russian-ruble-playful__fx-big-in, .la-russian-ruble-playful .la-russian-ruble-playful__fx-big-top1, .la-russian-ruble-playful .la-russian-ruble-playful__fx-big-bot1, .la-russian-ruble-playful .la-russian-ruble-playful__fx-small-top2, .la-russian-ruble-playful .la-russian-ruble-playful__fx-small-bot2, .la-russian-ruble-playful .la-russian-ruble-playful__fx-small, .la-russian-ruble-playful .la-russian-ruble-playful__fx-small-in { animation: none !important; } }
`

export function RussianRublePlayfulIcon({ size = 24, animate, className, ...props }: RussianRublePlayfulIconProps) {
  const id = `la-russian-ruble-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-russian-ruble-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}><path d="M-6-20h36v33.2H-6z" /></clipPath>
        <clipPath id={`${id}-bottom`}><path d="M-6 14.8h36V44H-6z" /></clipPath>
        <mask id={`${id}-doll`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle cx="12" cy="6.7" r="3.5" fill="#000" stroke="none" />
          <path fill="#000" stroke="none" d="M12 21.2c-1.4-1.2-2.7-2.2-2.7-3.4a1.4 1.4 0 0 1 2.7-.6 1.4 1.4 0 0 1 2.7.6c0 1.2-1.3 2.2-2.7 3.4z" />
        </mask>
        <mask id={`${id}-smaller`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-russian-ruble-playful__fx-small"><path className="la-russian-ruble-playful__fx-small-in" fill="#000" stroke="#000" strokeWidth={3} d="M12 1.2c3.1 0 5.2 2.2 5.2 5 0 2.6 3.2 4.4 3.2 9.4 0 3-1 5.2-2.2 6.4a1.6 1.6 0 0 1-1.1.5H6.9a1.6 1.6 0 0 1-1.1-.5c-1.2-1.2-2.2-3.4-2.2-6.4 0-5 3.2-6.8 3.2-9.4 0-2.8 2.1-5 5.2-5z" /></g>
        </mask>
      </defs>
      <g className="la-russian-ruble-playful__real">
        <g className="la-russian-ruble-playful__sign">
          <path d="M4 16h6" />
          <path d="M7 20V5a1 1 0 0 1 1-1h6a4 4 0 0 1 0 8H4" />
        </g>
      </g>
      <g className="la-russian-ruble-playful__fx-big" mask={`url(#${id}-smaller)`}>
        <g className="la-russian-ruble-playful__fx-big-in">
          <g className="la-russian-ruble-playful__fx-big-top1">
            <g clipPath={`url(#${id}-top)`}><path className="la-russian-ruble-playful__fx-big-top1-art" mask={`url(#${id}-doll)`} fill="currentColor" stroke="none" d="M12 1.2c3.1 0 5.2 2.2 5.2 5 0 2.6 3.2 4.4 3.2 9.4 0 3-1 5.2-2.2 6.4a1.6 1.6 0 0 1-1.1.5H6.9a1.6 1.6 0 0 1-1.1-.5c-1.2-1.2-2.2-3.4-2.2-6.4 0-5 3.2-6.8 3.2-9.4 0-2.8 2.1-5 5.2-5z" /></g>
            <path className="la-russian-ruble-playful__fx-big-top1-art" strokeWidth={1.2} d="M10.6 6v.2M13.4 6v.2M10.9 8.1q1.1.8 2.2 0" />
          </g>
          <g className="la-russian-ruble-playful__fx-big-bot1"><g clipPath={`url(#${id}-bottom)`}><path className="la-russian-ruble-playful__fx-big-bot1-art" mask={`url(#${id}-doll)`} fill="currentColor" stroke="none" d="M12 1.2c3.1 0 5.2 2.2 5.2 5 0 2.6 3.2 4.4 3.2 9.4 0 3-1 5.2-2.2 6.4a1.6 1.6 0 0 1-1.1.5H6.9a1.6 1.6 0 0 1-1.1-.5c-1.2-1.2-2.2-3.4-2.2-6.4 0-5 3.2-6.8 3.2-9.4 0-2.8 2.1-5 5.2-5z" /></g></g>
        </g>
      </g>
      <g className="la-russian-ruble-playful__fx-small">
        <g className="la-russian-ruble-playful__fx-small-in">
          <g className="la-russian-ruble-playful__fx-small-top2">
            <g clipPath={`url(#${id}-top)`}><path className="la-russian-ruble-playful__fx-small-top2-art" mask={`url(#${id}-doll)`} fill="currentColor" stroke="none" d="M12 1.2c3.1 0 5.2 2.2 5.2 5 0 2.6 3.2 4.4 3.2 9.4 0 3-1 5.2-2.2 6.4a1.6 1.6 0 0 1-1.1.5H6.9a1.6 1.6 0 0 1-1.1-.5c-1.2-1.2-2.2-3.4-2.2-6.4 0-5 3.2-6.8 3.2-9.4 0-2.8 2.1-5 5.2-5z" /></g>
            <path className="la-russian-ruble-playful__fx-small-top2-art" strokeWidth={1.2} d="M10.6 6v.2M13.4 6v.2M10.9 8.1q1.1.8 2.2 0" />
          </g>
          <g className="la-russian-ruble-playful__fx-small-bot2"><g clipPath={`url(#${id}-bottom)`}><path className="la-russian-ruble-playful__fx-small-bot2-art" mask={`url(#${id}-doll)`} fill="currentColor" stroke="none" d="M12 1.2c3.1 0 5.2 2.2 5.2 5 0 2.6 3.2 4.4 3.2 9.4 0 3-1 5.2-2.2 6.4a1.6 1.6 0 0 1-1.1.5H6.9a1.6 1.6 0 0 1-1.1-.5c-1.2-1.2-2.2-3.4-2.2-6.4 0-5 3.2-6.8 3.2-9.4 0-2.8 2.1-5 5.2-5z" /></g></g>
        </g>
      </g>
    </svg>
  )
}

export default RussianRublePlayfulIcon
