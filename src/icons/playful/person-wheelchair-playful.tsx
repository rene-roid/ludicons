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
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop-net { opacity: 0; }
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop { opacity: 0; transform-box: view-box; transform-origin: 20.5px 9.5px; }
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm-s { transform-box: view-box; transform-origin: 9px 11px; }
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm-s2 { transform-box: view-box; transform-origin: 11px 13.1px; }
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop-net-r { opacity: 0; transform-box: view-box; transform-origin: 22.3px 8.8px; }
.la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop-net { transform-box: view-box; transform-origin: 18.7px 8.8px; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__chair, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__chair { animation: la-person-wheelchair-playful-chair 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__arm, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__arm { animation: la-person-wheelchair-playful-arm 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-arm, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-arm { animation: la-person-wheelchair-playful-fx-arm 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-arm-s, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-arm-s { animation: la-person-wheelchair-playful-arm-s 1.45s linear both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-ball, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-ball { animation: la-person-wheelchair-playful-ball 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-hoop, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-hoop { animation: la-person-wheelchair-playful-hoop 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-hoop-net, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-hoop-net { animation: la-person-wheelchair-playful-hoop-net 1.45s both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-arm-s2, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-arm-s2 { animation: la-person-wheelchair-playful-arm-s2 1.45s linear both; }
.la-person-wheelchair-playful:hover .la-person-wheelchair-playful__fx-hoop-net-r, .la-person-wheelchair-playful.la-on .la-person-wheelchair-playful__fx-hoop-net-r { animation: la-person-wheelchair-playful-hoop-net-r 1.45s both; }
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
  0%, 6.9% { transform: none; }
  11.03% { transform: rotate(20deg); }
  15.86% { transform: rotate(25deg); }
  17.93% { transform: rotate(-46deg); }
  20.69% { transform: rotate(-77deg); }
  24.83%, 55.17% { transform: rotate(-86deg); }
  57.93% { transform: rotate(-50deg); }
  60.69% { transform: rotate(-40deg); }
  62.07% { transform: rotate(-87deg); }
  63.45% { transform: rotate(-107deg); }
  66.21% { transform: rotate(-108deg); }
  67.59% { transform: rotate(-87deg); }
  68.97% { transform: rotate(-52deg); }
  71.72% { transform: rotate(-40deg); }
  73.1% { transform: rotate(-87deg); }
  74.48% { transform: rotate(-107deg); }
  84.14% { transform: rotate(-101deg); }
  86.9% { transform: rotate(-48deg); }
  89.66% { transform: rotate(-15deg); }
  93.79%, 100% { transform: none; }
}
@keyframes la-person-wheelchair-playful-arm-s2 {
  0%, 6.9% { transform: none; }
  11.03% { transform: rotate(-4deg); }
  15.86% { transform: rotate(-1deg); }
  16.55% { transform: rotate(-10deg); }
  17.93% { transform: rotate(17deg); }
  20.69% { transform: rotate(56deg); }
  24.83%, 55.17% { transform: rotate(70deg); }
  57.93% { transform: rotate(17deg); }
  60.69% { transform: rotate(7deg); }
  62.07% { transform: rotate(56deg); }
  63.45% { transform: rotate(88deg); }
  66.21% { transform: rotate(87deg); }
  67.59% { transform: rotate(56deg); }
  68.97% { transform: rotate(15deg); }
  71.72% { transform: rotate(7deg); }
  73.1% { transform: rotate(56deg); }
  74.48% { transform: rotate(88deg); }
  84.14% { transform: rotate(78deg); }
  86.9% { transform: rotate(11deg); }
  89.66% { transform: rotate(-3deg); }
  100% { transform: none; }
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
  0%, 50.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; transform: rotate(13deg) scale(1.16); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.34%, 100% { opacity: 1; transform: none; }
}
@keyframes la-person-wheelchair-playful-hoop-net-r {
  0%, 50.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; transform: rotate(-13deg) scale(1.16); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.34%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-wheelchair-playful .la-person-wheelchair-playful__chair, .la-person-wheelchair-playful .la-person-wheelchair-playful__arm, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm-s, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-ball, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop-net, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-arm-s2, .la-person-wheelchair-playful .la-person-wheelchair-playful__fx-hoop-net-r { animation: none !important; } }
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
          <g className="la-person-wheelchair-playful__fx-arm-s">
            <path className="la-person-wheelchair-playful__fx-arm-u" d="M9 11L11 13.1" />
            <path className="la-person-wheelchair-playful__fx-arm-s2" d="M11 13.1L13 11" />
          </g>
        </g>
        <path d="M9 8v6a1 1 0 0 0 1 1h5.256a1 1 0 0 1 .958.713l1.072 3.574a1 1 0 0 0 .958.713H19" />
        <circle cx="9" cy="4" r="1" fill="currentColor" />
      </g>
      <circle className="la-person-wheelchair-playful__fx-ball" r="1.9" fill="currentColor" stroke="none" />
      <g className="la-person-wheelchair-playful__fx-hoop" strokeWidth={1.3}>
        <path className="la-person-wheelchair-playful__fx-hoop-rim" strokeWidth={1.9} d="M18 8.2h4.9" />
        <path className="la-person-wheelchair-playful__fx-hoop-net" d="M18.7 8.8 19.6 13.2" />
        <path className="la-person-wheelchair-playful__fx-hoop-net-r" d="M22.3 8.8 21.4 13.2" />
      </g>
    </svg>
  )
}

export default PersonWheelchairPlayfulIcon
