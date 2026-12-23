import type { SVGProps } from 'react'

export interface GolfBallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fore! The ball is set down on its tee, the club swings through and smacks it away, spinning off into the sky until
// it is a dot, the tee sent flying; then it comes down again, straight at you.
const css = `
.la-golf-ball { overflow: visible; }
.la-golf-ball .la-golf-ball__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-golf-ball .la-golf-ball__fx-tee { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-golf-ball .la-golf-ball__fx-club { opacity: 0; transform-box: view-box; transform-origin: 9px -4px; }
.la-golf-ball:hover .la-golf-ball__ball, .la-golf-ball.la-on .la-golf-ball__ball { animation: la-golf-ball-ball 1.25s both; }
.la-golf-ball:hover .la-golf-ball__rim, .la-golf-ball.la-on .la-golf-ball__rim { animation: la-golf-ball-rim 1.25s both; }
.la-golf-ball:hover .la-golf-ball__fx-tee, .la-golf-ball.la-on .la-golf-ball__fx-tee { animation: la-golf-ball-tee 1.25s both; }
.la-golf-ball:hover .la-golf-ball__fx-club, .la-golf-ball.la-on .la-golf-ball__fx-club { animation: la-golf-ball-club 1.25s both; }
@keyframes la-golf-ball-ball {
  0% { transform: translate(0px, 0px) rotate(0deg) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: translate(3.5px, -0.6px) rotate(0deg) scale(0.48); animation-timing-function: linear; }
  35.2% { transform: translate(3.5px, -0.6px) rotate(0deg) scale(0.48); animation-timing-function: cubic-bezier(.05, .75, .4, 1); }
  54.4% { transform: translate(14px, -17px) rotate(300deg) scale(0.15); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  58.4% { transform: translate(13.6px, -17px) rotate(320deg) scale(0.15); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  90.4% { transform: translate(0px, 0px) rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  90.48% { transform: translate(0px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  100% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
}
@keyframes la-golf-ball-rim {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { stroke-width: 3.8; animation-timing-function: linear; }
  35.2% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.05, .75, .4, 1); }
  54.4% { stroke-width: 6; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  58.4% { stroke-width: 6; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  90.4% { stroke-width: 2; animation-timing-function: steps(1, end); }
  90.48% { stroke-width: 2; animation-timing-function: linear; }
  100% { stroke-width: 2; }
}
@keyframes la-golf-ball-tee {
  0% { opacity: 0; transform: translateY(2px) scale(.4); animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; transform: translateY(2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  35.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; transform: translate(5px, -6px) rotate(200deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  64.8% { opacity: 1; transform: translate(9px, 2px) rotate(340deg) scale(.5); animation-timing-function: steps(1, end); }
  64.88% { opacity: 0; transform: translate(9px, 2px) rotate(340deg) scale(.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(2px) scale(.4); }
}
@keyframes la-golf-ball-club {
  0% { opacity: 0; transform: rotate(10deg); animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; transform: rotate(10deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.8% { opacity: 1; transform: rotate(62deg); animation-timing-function: linear; }
  28.8% { opacity: 1; transform: rotate(62deg); animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  35.2% { opacity: 1; transform: rotate(-4deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  52% { opacity: 1; transform: rotate(-64deg); animation-timing-function: linear; }
  55.2% { opacity: 1; transform: rotate(-64deg); animation-timing-function: steps(1, end); }
  55.28% { opacity: 0; transform: rotate(-64deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: rotate(10deg); }
}
@media (prefers-reduced-motion: reduce) { .la-golf-ball .la-golf-ball__ball, .la-golf-ball .la-golf-ball__rim, .la-golf-ball .la-golf-ball__fx-tee, .la-golf-ball .la-golf-ball__fx-club { animation: none !important; } }
`

export function GolfBallIcon({ size = 24, animate, className, ...props }: GolfBallIconProps) {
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
      className={`la-golf-ball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-golf-ball__fx-tee" fill="currentColor" stroke="none" d="M12.6 17.8h5.8c.3 0 .4.3.3.5-.5 1.2-1.8 1.5-2.1 2.6l-.5 2.6a.6.6 0 0 1-1.2 0l-.5-2.6c-.3-1.1-1.6-1.4-2.1-2.6-.1-.2 0-.5.3-.5z" />
      <g className="la-golf-ball__ball">
        <circle className="la-golf-ball__rim" cx="12" cy="12" r="10" />
        <path d="M10 16h.01" />
        <path d="M13 13h.01" />
        <path d="M14 17h.01" />
        <path d="M16 10h.01" />
        <path d="M17 14h.01" />
      </g>
      <path className="la-golf-ball__fx-club" fill="currentColor" d="M8.4-4V11.6c-2 0-4.6.6-4.6 2.2 0 .8.6 1 1.2 1H8.4V11.6z" />
    </svg>
  )
}

export default GolfBallIcon
