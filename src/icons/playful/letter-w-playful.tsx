import { type SVGProps, useId } from 'react'

export interface LetterWPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// W is for winner: the W's two points are pulled up and spread into a base, and it is a solid gold crown; a jewel
// pops onto each of its three tips, it is held up high, and then it is a W again.
const css = `
.la-letter-w-playful .la-letter-w-playful__fx-pose { opacity: 0; }
.la-letter-w-playful .la-letter-w-playful__fx-gem-a { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-gem-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-gem-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-band { opacity: 0; }
.la-letter-w-playful:hover .la-letter-w-playful__letter, .la-letter-w-playful.la-on .la-letter-w-playful__letter { animation: la-letter-w-playful-letter 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-a, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-a { animation: la-letter-w-playful-gem-a 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-b, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-b { animation: la-letter-w-playful-gem-b 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-c, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-c { animation: la-letter-w-playful-gem-c 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__lift, .la-letter-w-playful.la-on .la-letter-w-playful__lift { animation: la-letter-w-playful-lift 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-band, .la-letter-w-playful.la-on .la-letter-w-playful__fx-band { animation: la-letter-w-playful-band-show 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-pose, .la-letter-w-playful.la-on .la-letter-w-playful__fx-pose { animation: la-letter-w-playful-poses 1.25s steps(1, end) both; }
@keyframes la-letter-w-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  96.8%, 100% { opacity: 1; }
}
@keyframes la-letter-w-playful-gem-a {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  20.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-w-playful-gem-b {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-w-playful-gem-c {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-w-playful-lift {
  0% { transform: none; animation-timing-function: linear; }
  44.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: translate(0px, -1px); animation-timing-function: linear; }
  64% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.2%, 100% { transform: none; }
}
@keyframes la-letter-w-playful-band-show {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  20.8% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  28%, 68% { opacity: 1; stroke-width: 1.5px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; stroke-width: 0px; }
}
@keyframes la-letter-w-playful-poses {
  0% { opacity: 0; transform: none; }
  1.6% { opacity: 1; transform: translateX(0px); }
  4.28% { opacity: 1; transform: translateX(-40px); }
  5.8% { opacity: 1; transform: translateX(-80px); }
  6.72% { opacity: 1; transform: translateX(-120px); }
  7.48% { opacity: 1; transform: translateX(-160px); }
  8.22% { opacity: 1; transform: translateX(-200px); }
  9.02% { opacity: 1; transform: translateX(-200px); }
  9.98% { opacity: 1; transform: translateX(-240px); }
  11.22% { opacity: 1; transform: translateX(-240px); }
  13% { opacity: 1; transform: translateX(-280px); }
  16.14% { opacity: 1; transform: translateX(-320px); }
  77.6% { opacity: 1; transform: translateX(-360px); }
  78.93% { opacity: 1; transform: translateX(-400px); }
  80.27% { opacity: 1; transform: translateX(-280px); }
  81.6% { opacity: 1; transform: translateX(-240px); }
  82.93% { opacity: 1; transform: translateX(-200px); }
  84.27% { opacity: 1; transform: translateX(-160px); }
  85.6% { opacity: 1; transform: translateX(-120px); }
  86.93% { opacity: 1; transform: translateX(-80px); }
  88.27% { opacity: 1; transform: translateX(-40px); }
  89.6% { opacity: 1; transform: translateX(-440px); }
  90.93% { opacity: 1; transform: translateX(-480px); }
  92.27% { opacity: 1; transform: translateX(-520px); }
  93.6% { opacity: 1; transform: translateX(-560px); }
  94.93% { opacity: 1; transform: translateX(0px); }
  96.8%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-w-playful .la-letter-w-playful__fx-pose, .la-letter-w-playful .la-letter-w-playful__letter, .la-letter-w-playful .la-letter-w-playful__fx-gem-a, .la-letter-w-playful .la-letter-w-playful__fx-gem-b, .la-letter-w-playful .la-letter-w-playful__fx-gem-c, .la-letter-w-playful .la-letter-w-playful__lift, .la-letter-w-playful .la-letter-w-playful__fx-band { animation: none !important; } }
`

export function LetterWPlayfulIcon({ size = 24, animate, className, ...props }: LetterWPlayfulIconProps) {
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
      className={`la-letter-w-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-w-playful-band-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-letter-w-playful__fx-band" stroke="#000" strokeWidth={1.5} strokeLinecap="butt" d="M3 17h18" />
        </mask>
      </defs>
      <path className="la-letter-w-playful__letter" d="m21 4-4.794 15.821a.25.25 0 0 1-.471.021l-3.503-8.685a.25.25 0 0 0-.464 0l-3.503 8.685a.25.25 0 0 1-.47-.021L3 4" />
      <g className="la-letter-w-playful__lift">
        <g mask={`url(#la-letter-w-playful-band-${uid})`}>
          <g fill="currentColor">
            <path className="la-letter-w-playful__fx-pose" d="M3 4L8.03 19.95L12 10.95L15.97 19.95L21 4L15.97 19.95L12 10.96L8.03 19.95ZM43.02 4.5L48 19.09L52 10.39L56 19.09L60.98 4.5L56.33 19.93L52 12L47.67 19.93ZM83.04 4.77L87.99 18.62L92 10.08L96.01 18.62L100.96 4.77L96.52 19.92L92 12.57L87.48 19.92ZM123.05 5.15L127.97 17.97L132 9.65L136.03 17.97L140.95 5.15L136.8 19.91L132 13.37L127.2 19.91ZM163.08 5.68L167.94 17.04L172 9.04L176.06 17.04L180.92 5.68L177.19 19.89L172 14.5L166.81 19.89ZM203.11 6.41L207.9 15.79L212 8.22L216.1 15.79L220.89 6.41L217.71 19.86L212 16.03L206.29 19.86ZM243.15 7.21L247.85 14.42L252 7.32L256.15 14.42L260.85 7.21L258.28 19.84L252 17.71L245.72 19.84ZM283.18 7.78L287.82 13.43L292 6.68L296.18 13.43L300.82 7.78L298.69 19.82L292 18.91L285.31 19.82ZM323.2 8.2L327.8 12.7L332 6.2L336.2 12.7L340.8 8.2L339 19.8L332 19.8L325 19.8ZM363.2 8.19L367.8 12.72L372 6.21L376.2 12.72L380.8 8.19L378.99 19.8L372 19.77L365.01 19.8ZM403.19 8.07L407.81 12.92L412 6.34L416.19 12.92L420.81 8.07L418.91 19.8L412 19.53L405.09 19.8ZM443.01 4.31L448.01 19.42L452 10.6L455.99 19.42L460.99 4.31L456.19 19.94L452 11.59L447.81 19.94ZM483.01 4.17L488.02 19.66L492 10.76L495.98 19.66L500.99 4.17L496.09 19.94L492 11.31L487.91 19.94ZM523 4.08L528.03 19.81L532 10.86L535.97 19.81L541 4.08L536.03 19.95L532 11.12L527.97 19.95ZM563 4.03L568.03 19.9L572 10.92L575.97 19.9L581 4.03L575.99 19.95L572 11.01L568.01 19.95Z" />
          </g>
        </g>
        <circle className="la-letter-w-playful__fx-gem-a" cx="3" cy="6.2" r="2" fill="currentColor" stroke="none" />
        <circle className="la-letter-w-playful__fx-gem-b" cx="12" cy="4" r="2.3" fill="currentColor" stroke="none" />
        <circle className="la-letter-w-playful__fx-gem-c" cx="21" cy="6.2" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LetterWPlayfulIcon
