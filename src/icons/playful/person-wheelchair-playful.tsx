import type { SVGProps } from 'react'

export interface PersonWheelchairPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nothing but net: with a hoop up on the right the figure rolls back, takes the ball and sends it up in a high arc, over the rim and clean through the net,
// which bellies out as it goes; and then the arm goes up twice: yes!
// The arm is a computed stand-in with an elbow; the ball follows a true parabola.
const css = `
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm-s, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop-net { opacity: 0; }
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop { opacity: 0; transform-box: view-box; transform-origin: 20.5px 9.5px; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__chair, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__chair { animation: la-person-wheelchair-playful-chair 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__arm, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__arm { animation: la-person-wheelchair-playful-arm 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-arm, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-arm { animation: la-person-wheelchair-playful-fx-arm 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-arm-s, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-arm-s { animation: la-person-wheelchair-playful-arm-s 1.45s linear both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-ball, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-ball { animation: la-person-wheelchair-playful-ball 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-hoop, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-hoop { animation: la-person-wheelchair-playful-hoop 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-hoop-net, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-hoop-net { animation: la-person-wheelchair-playful-hoop-net 1.45s both; }
@keyframes la-person-wheelchair-playful-chair {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.79%, 20.69% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.59% { transform: translate(-1.6px, -.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.86%, 82.76% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.93%, 100% { transform: none; }
}
@keyframes la-person-wheelchair-playful-arm {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  99.86%, 100% { opacity: 1; }
}
@keyframes la-person-wheelchair-playful-fx-arm {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  99.86%, 100% { opacity: 0; }
}
@keyframes la-person-wheelchair-playful-arm-s {
  0%, 6.9% { opacity: 1; d: path('M9 11L10.2 12.2Q11 13.1 11.8 12.2L13 11'); }
  11.03% { opacity: 1; d: path('M9 11L9.7 12.6Q10.2 13.7 11.2 13.1L12.7 12.2'); }
  15.86% { opacity: 1; d: path('M9 11L9.5 12.6Q9.9 13.7 11 13.3L12.6 12.6'); }
  16.55% { opacity: 1; d: path('M9 11L10.2 12.2Q11 13.1 11.7 12.1L12.6 10.7'); }
  17.93% { opacity: 1; d: path('M9 11L10.7 11Q11.9 11 12.2 9.9L12.6 8.2'); }
  20.69% { opacity: 1; d: path('M9 11L10.5 10.1Q11.5 9.5 11.9 8.4L12.6 6.8'); }
  24.83%, 55.17% { opacity: 1; d: path('M9 11L10.3 9.9Q11.2 9.2 11.8 8.1L12.6 6.6'); }
  57.93% { opacity: 1; d: path('M9 11L10.7 10.9Q11.9 10.8 12.1 9.7L12.4 8'); }
  60.69% { opacity: 1; d: path('M9 11L10.7 11.1Q11.9 11.3 12.1 10.1L12.4 8.4'); }
  62.07% { opacity: 1; d: path('M9 11L10.3 9.9Q11.2 9.1 11.4 7.9L11.8 6.3'); }
  63.45% { opacity: 1; d: path('M9 11L9.8 9.5Q10.4 8.5 10.9 7.4L11.6 5.8'); }
  66.21% { opacity: 1; d: path('M9 11L9.8 9.5Q10.4 8.4 10.8 7.3L11.5 5.8'); }
  67.59% { opacity: 1; d: path('M9 11L10.3 9.9Q11.2 9.1 11.4 7.9L11.8 6.3'); }
  68.97% { opacity: 1; d: path('M9 11L10.7 10.8Q11.9 10.7 12 9.5L12.2 7.8'); }
  71.72% { opacity: 1; d: path('M9 11L10.7 11.1Q11.9 11.3 12.1 10.1L12.4 8.4'); }
  73.1% { opacity: 1; d: path('M9 11L10.3 9.9Q11.2 9.1 11.4 7.9L11.8 6.3'); }
  74.48% { opacity: 1; d: path('M9 11L9.8 9.5Q10.4 8.5 10.9 7.4L11.6 5.8'); }
  84.14% { opacity: 1; d: path('M9 11L10 9.6Q10.7 8.6 11.1 7.5L11.7 5.9'); }
  86.9% { opacity: 1; d: path('M9 11L10.7 11Q11.9 10.9 12 9.8L12.2 8.1'); }
  89.66% { opacity: 1; d: path('M9 11L10.4 11.9Q11.5 12.5 12 11.5L12.7 9.9'); }
  93.79% { opacity: 1; d: path('M9 11L10.2 12.2Q11 13.1 11.8 12.2L13 10.9'); }
  100% { opacity: 1; d: path('M9 11L10.2 12.2Q11 13.1 11.8 12.2L13 11'); }
}
@keyframes la-person-wheelchair-playful-ball {
  0% { opacity: 0; transform: translate(14.6px, 10.6px) scale(.2); animation-timing-function: steps(1, end); }
  4.14% { opacity: 1; transform: translate(14.6px, 10.6px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.34% { opacity: 1; transform: translate(14.6px, 10.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.86% { opacity: 1; transform: translate(14.4px, 11px); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  22.76% { opacity: 1; transform: translate(14.4px, 5.6px); animation-timing-function: linear; }
  27.03% { opacity: 1; transform: translate(15.4px, 3.8px); animation-timing-function: linear; }
  31.31% { opacity: 1; transform: translate(16.4px, 2.8px); animation-timing-function: linear; }
  35.59% { opacity: 1; transform: translate(17.4px, 2.8px); animation-timing-function: linear; }
  39.86% { opacity: 1; transform: translate(18.4px, 3.7px); animation-timing-function: linear; }
  44.14% { opacity: 1; transform: translate(19.4px, 5.5px); animation-timing-function: linear; }
  48.41% { opacity: 1; transform: translate(20.4px, 8.2px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translate(20.4px, 13.6px); animation-timing-function: cubic-bezier(.4, .2, .9, .7); }
  63.59% { opacity: 1; transform: translate(20.6px, 20px); animation-timing-function: cubic-bezier(.1, .5, .5, 1); }
  71.17% { opacity: 1; transform: translate(20.9px, 17px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  78.76% { opacity: 1; transform: translate(21px, 20px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.66% { opacity: 1; transform: translate(21px, 20.8px) scale(.2); animation-timing-function: steps(1, end); }
  85.72%, 100% { opacity: 0; transform: none; }
}
@keyframes la-person-wheelchair-playful-hoop {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  7.59% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.93%, 81.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.97% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  89.03%, 100% { opacity: 0; transform: none; }
}
@keyframes la-person-wheelchair-playful-hoop-net {
  0%, 50.48% { opacity: 1; d: path('M18.7 8.8 19.6 13.2M22.3 8.8 21.4 13.2'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; d: path('M18.7 8.8 18.6 14M22.3 8.8 22.4 14'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.34%, 100% { opacity: 1; d: path('M18.7 8.8 19.6 13.2M22.3 8.8 21.4 13.2'); }
}
@media (prefers-reduced-motion: reduce) { .la-person-wheelchair-playful .la-person-wheelchair-playful__chair, .la-person-wheelchair-playful .la-person-wheelchair-playful__arm, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm-s, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-ball, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop-net { animation: none !important; } }
`

export function PersonWheelchairPlayfulIcon({ size = 24, animate, className, ...props }: PersonWheelchairPlayfulIconProps) {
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
      className={`la-person-wheelchair-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-wheelchair-playful__chair">
        <path d="M5 13a5 5 0 0 0 8 6" />
        <path className="la-person-wheelchair-playful__arm" d="M9 11h4" />
        <g className="la-person-wheelchair-playful__fx-arm">
          <path className="la-person-wheelchair-playful__fx-arm-s" d="M9 11L10.2 12.2Q11 13.1 11.8 12.2L13 11" />
        </g>
        <path d="M9 8v6a1 1 0 0 0 1 1h5.256a1 1 0 0 1 .958.713l1.072 3.574a1 1 0 0 0 .958.713H19" />
        <circle cx="9" cy="4" r="1" fill="currentColor" />
      </g>
      <circle className="la-person-wheelchair-playful__fx-ball" r="1.9" fill="currentColor" stroke="none" />
      <g className="la-person-wheelchair-playful__fx-hoop" strokeWidth={1.3}>
        <path className="la-person-wheelchair-playful__fx-hoop-rim" strokeWidth={1.9} d="M18 8.2h4.9" />
        <path className="la-person-wheelchair-playful__fx-hoop-net" d="M18.7 8.8 19.6 13.2M22.3 8.8 21.4 13.2" />
      </g>
    </svg>
  )
}

export default PersonWheelchairPlayfulIcon
