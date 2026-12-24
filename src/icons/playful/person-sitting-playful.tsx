import type { SVGProps } from 'react'

export interface PersonSittingPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Gone fishing: the figure takes out a rod, casts the line and sits there, waiting; the tip twitches, twitches again, and up comes the rod with a big fish
// on the hook; it wriggles on the line for a moment, then it is let go, drops back down and the rod is put away.
// Rod, line and arm are drawn from one set of computed poses, so they never come apart. The water is below the frame.
const css = `
.la-person-sitting-playful .la-person-sitting-playful__person { transform-box: view-box; transform-origin: 10px 18px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-rod, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-line { opacity: 0; }
.la-person-sitting-playful .la-person-sitting-playful__fx-fish { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-arm { transform-box: view-box; transform-origin: 10px 8.6px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-arm2 { transform-box: view-box; transform-origin: 13px 9.1px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-line { transform-box: view-box; transform-origin: 14.6px 10.6px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-rod { transform-box: view-box; transform-origin: 13.2px 12px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-hold { opacity: 0; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-out { opacity: 0; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-bent { opacity: 0; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-bent-1 { transform-box: view-box; transform-origin: 13.2px 12px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-bent-2 { transform-box: view-box; transform-origin: 15.9px 9.69px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle-bent-3 { transform-box: view-box; transform-origin: 18.6px 7.39px; }
.la-person-sitting-playful:hover .la-person-sitting-playful__person, .la-person-sitting-playful.la-on .la-person-sitting-playful__person { animation: la-person-sitting-playful-person 1.5s both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle { animation: la-person-sitting-playful-tackle 1.5s both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-rod, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-rod { animation: la-person-sitting-playful-tackle-rod 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-line, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-line { animation: la-person-sitting-playful-tackle-line 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-arm, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-arm { animation: la-person-sitting-playful-tackle-arm 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-fish, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-fish { animation: la-person-sitting-playful-fish 1.5s both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-arm2, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-arm2 { animation: la-person-sitting-playful-tackle-arm2 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-hold, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-hold { animation: la-person-sitting-playful-tackle-hold 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-out, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-out { animation: la-person-sitting-playful-tackle-out 1.5s both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-bent, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-bent { animation: la-person-sitting-playful-tackle-bent 1.5s both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-bent-1, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-bent-1 { animation: la-person-sitting-playful-tackle-bent-1 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-bent-2, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-bent-2 { animation: la-person-sitting-playful-tackle-bent-2 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-bent-3, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-bent-3 { animation: la-person-sitting-playful-tackle-bent-3 1.5s linear both; }
@keyframes la-person-sitting-playful-person {
  0%, 29.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.67% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.67%, 76.67% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.67%, 100% { transform: none; }
}
@keyframes la-person-sitting-playful-tackle {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.67% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-person-sitting-playful-tackle-rod {
  0%, 4% { opacity: 1; transform: rotate(-5deg); stroke-dasharray: 2 30; }
  5.33% { opacity: 1; transform: rotate(-1deg); stroke-dasharray: 6 30; }
  6.67% { opacity: 1; transform: none; stroke-dasharray: 8.4 30; }
  8% { opacity: 1; transform: none; stroke-dasharray: 9.6 30; }
  10.67% { opacity: 1; transform: none; stroke-dasharray: 10.7 30; }
  78.67% { opacity: 1; transform: rotate(-3deg); stroke-dasharray: 10.7 30; }
  80% { opacity: 1; transform: rotate(-3deg); stroke-dasharray: 10 30; }
  81.33% { opacity: 1; transform: rotate(-2deg); stroke-dasharray: 8.1 30; }
  82.67% { opacity: 1; transform: rotate(-4deg); stroke-dasharray: 5.3 30; }
  84% { opacity: 1; transform: rotate(-5deg); stroke-dasharray: 3.5 30; }
  89%, 100% { opacity: 1; transform: rotate(-5deg); stroke-dasharray: .01 30; }
}
@keyframes la-person-sitting-playful-tackle-line {
  0%, 4% { opacity: 1; transform: none; stroke-dasharray: 1 30; }
  5.33% { opacity: 1; transform: translate(3.1px, -2.6px); stroke-dasharray: 2.4 30; }
  6.67% { opacity: 1; transform: translate(5px, -4.1px); stroke-dasharray: 3.2 30; }
  8% { opacity: 1; transform: translate(5.9px, -4.9px); stroke-dasharray: 3.6 30; }
  10.67% { opacity: 1; transform: translate(6.7px, -5.5px) rotate(2deg); stroke-dasharray: 4 30; }
  16% { opacity: 1; transform: translate(6.7px, -5.5px) rotate(-1deg); stroke-dasharray: 4 30; }
  17.33% { opacity: 1; transform: translate(6.7px, -5.5px) rotate(-1deg); stroke-dasharray: 5.4 30; }
  18.67% { opacity: 1; transform: translate(6.7px, -5.5px) rotate(-1deg); stroke-dasharray: 8.5 30; }
  20% { opacity: 1; transform: translate(6.7px, -5.5px) rotate(-1deg); stroke-dasharray: 10.5 30; }
  21.33% { opacity: 1; transform: translate(6.7px, -5.5px); stroke-dasharray: 11.4 30; }
  24%, 29.33% { opacity: 1; transform: translate(6.7px, -5.5px); stroke-dasharray: 11.9 30; }
  30.67% { opacity: 1; transform: translate(7.3px, -4.8px) rotate(2deg); stroke-dasharray: 12.5 30; }
  32.67% { opacity: 1; transform: translate(7.4px, -4.6px) rotate(3deg); stroke-dasharray: 12.4 30; }
  34.67% { opacity: 1; transform: translate(6.9px, -5.3px); stroke-dasharray: 12 30; }
  36.67% { opacity: 1; transform: translate(6.7px, -5.5px); stroke-dasharray: 11.9 30; }
  37.33% { opacity: 1; transform: translate(7.2px, -4.8px) rotate(2deg); stroke-dasharray: 12.4 30; }
  38.67% { opacity: 1; transform: translate(7.6px, -4.3px) rotate(3deg); stroke-dasharray: 12.6 30; }
  42.67% { opacity: 1; transform: translate(7.9px, -3.5px) rotate(5deg); stroke-dasharray: 11.8 30; }
  44% { opacity: 1; transform: translate(6.6px, -6.2px) rotate(4deg); stroke-dasharray: 8.6 30; }
  45.33% { opacity: 1; transform: translate(5.7px, -7.3px) rotate(2deg); stroke-dasharray: 6.7 30; }
  46.67% { opacity: 1; transform: translate(5.4px, -7.6px); stroke-dasharray: 5.5 30; }
  48% { opacity: 1; transform: translate(5.2px, -7.9px) rotate(-1deg); stroke-dasharray: 5.2 30; }
  52% { opacity: 1; transform: translate(5.1px, -7.9px) rotate(-1deg); stroke-dasharray: 4.7 30; }
  56% { opacity: 1; transform: translate(5.5px, -7.5px) rotate(2deg); stroke-dasharray: 4.9 30; }
  57.33% { opacity: 1; transform: translate(5.5px, -7.5px) rotate(2deg); stroke-dasharray: 5.1 30; }
  78.67% { opacity: 1; transform: translate(5.5px, -7.5px) rotate(1deg); stroke-dasharray: 5.1 30; }
  80% { opacity: 1; transform: translate(5.1px, -7px) rotate(-2deg); stroke-dasharray: 4.6 30; }
  81.33% { opacity: 1; transform: translate(3.9px, -5.3px) rotate(-23deg); stroke-dasharray: 3.3 30; }
  82.67% { opacity: 1; transform: translate(2.1px, -2.9px) rotate(-74deg); stroke-dasharray: 2.9 30; }
  84% { opacity: 1; transform: translate(1px, -1.4px) rotate(-97deg); stroke-dasharray: 3.5 30; }
  88.9% { opacity: 1; transform: translate(-1.4px, 1.4px) rotate(-97deg); stroke-dasharray: .01 30; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; transform: translate(-1.4px, 1.4px) rotate(-97deg); stroke-dasharray: .01 30; }
}
@keyframes la-person-sitting-playful-tackle-arm {
  0%, 41.33% { transform: none; }
  44% { transform: rotate(-25deg); }
  50.67%, 78.67% { transform: rotate(-31deg); }
  85.33% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: rotate(70deg); }
}
@keyframes la-person-sitting-playful-tackle-arm2 {
  0%, 41.33% { transform: none; }
  44% { transform: rotate(35deg); }
  50.67%, 78.67% { transform: rotate(43deg); }
  85.33% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: rotate(-76deg); }
}
@keyframes la-person-sitting-playful-fish {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translate(21.4px, 18.8px) rotate(0deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .4, 1); }
  42.67% { opacity: 1; transform: translate(21.4px, 17px) rotate(0deg) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .4, 1); }
  52.67% { opacity: 1; transform: translate(19.8px, 7.4px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: translate(20px, 8.2px) rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { opacity: 1; transform: translate(20px, 8.2px) rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.67% { opacity: 1; transform: translate(20px, 8.2px) rotate(10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.33% { opacity: 1; transform: translate(20px, 8.2px) rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; transform: translate(20.4px, 13px) rotate(0deg); animation-timing-function: linear; }
  91%, 100% { opacity: 1; transform: translate(20.4px, 21px) rotate(0deg) scale(0); }
}
@keyframes la-person-sitting-playful-tackle-hold {
  0%, 41.33% { opacity: 1; transform: none; }
  42.67% { opacity: 1; transform: translate(-0.4px, -0.9px); }
  44% { opacity: 1; transform: translate(-0.6px, -1.3px); }
  45.33% { opacity: 1; transform: translate(-0.7px, -1.5px); }
  48%, 78.67% { opacity: 1; transform: translate(-0.8px, -1.6px); }
  80% { opacity: 1; transform: translate(-0.8px, -1.5px); }
  81.33% { opacity: 1; transform: translate(-0.6px, -1.2px); }
  82.67% { opacity: 1; transform: translate(-0.3px, -0.6px); }
  84% { opacity: 1; transform: translate(-0.1px, -0.3px); }
  85.33% { opacity: 1; transform: translate(-0.1px, -0.1px); }
  88.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; transform: none; }
}
@keyframes la-person-sitting-playful-tackle-out {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.67% { opacity: 0; animation-timing-function: steps(1, end); }
  78.67%, 100% { opacity: 1; }
}
@keyframes la-person-sitting-playful-tackle-bent {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.67% { opacity: 1; animation-timing-function: steps(1, end); }
  78.67%, 100% { opacity: 0; }
}
@keyframes la-person-sitting-playful-tackle-bent-1 {
  0% { transform: none; }
  29.33% { transform: rotate(-1deg); }
  30.67% { transform: rotate(3deg); }
  36.67% { transform: rotate(-1deg); }
  37.33% { transform: rotate(4deg); }
  41.33% { transform: rotate(3deg); }
  42.67% { transform: rotate(7deg); }
  44% { transform: none; }
  45.33% { transform: rotate(-3deg); }
  48%, 52% { transform: rotate(-5deg); }
  57.33% { transform: rotate(-4deg); }
  100% { transform: rotate(-3deg); }
}
@keyframes la-person-sitting-playful-tackle-bent-2 {
  0% { transform: none; }
  29.33% { transform: rotate(1deg); }
  32.67% { transform: rotate(4deg); }
  34.67% { transform: rotate(1deg); }
  37.33% { transform: none; }
  38.67% { transform: rotate(4deg); }
  41.33% { transform: rotate(6deg); }
  42.67% { transform: rotate(9deg); }
  44% { transform: rotate(4deg); }
  45.33% { transform: rotate(1deg); }
  52% { transform: rotate(-1deg); }
  57.33% { transform: rotate(1deg); }
  100% { transform: none; }
}
@keyframes la-person-sitting-playful-tackle-bent-3 {
  0% { transform: none; }
  29.33% { transform: rotate(1deg); }
  32.67% { transform: rotate(5deg); }
  34.67% { transform: rotate(1deg); }
  37.33% { transform: none; }
  38.67% { transform: rotate(5deg); }
  41.33% { transform: rotate(10deg); }
  42.67% { transform: rotate(14deg); }
  44% { transform: rotate(6deg); }
  45.33% { transform: rotate(1deg); }
  52% { transform: rotate(-1deg); }
  57.33% { transform: rotate(1deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-sitting-playful .la-person-sitting-playful__person, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-rod, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-line, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-arm, .la-person-sitting-playful .la-person-sitting-playful__fx-fish, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-arm2, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-hold, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-out, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-bent, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-bent-1, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-bent-2, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-bent-3 { animation: none !important; } }
`

export function PersonSittingPlayfulIcon({ size = 24, animate, className, ...props }: PersonSittingPlayfulIconProps) {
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
      className={`la-person-sitting-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-sitting-playful__person">
        <path d="M13 18h-2.959a3 3 0 0 1-2.959-2.507L6 9" />
        <path d="M17 21v-6a1 1 0 0 0-1-1h-4.153a1 1 0 0 1-.986-.836L10 8" />
        <circle cx="10" cy="4" r="1" fill="currentColor" />
      </g>
      <g className="la-person-sitting-playful__fx-tackle">
        <g className="la-person-sitting-playful__fx-tackle-arm" strokeWidth={1.8}>
          <path className="la-person-sitting-playful__fx-tackle-s" d="M10 8.6L13 9.1" />
          <path className="la-person-sitting-playful__fx-tackle-arm2" d="M13 9.1L13.2 12" />
        </g>
        <g className="la-person-sitting-playful__fx-tackle-hold" strokeWidth={1.4}>
          <g className="la-person-sitting-playful__fx-tackle-out">
            <path className="la-person-sitting-playful__fx-tackle-rod" d="M13.2 12 21.3 5.08" />
          </g>
          <g className="la-person-sitting-playful__fx-tackle-bent">
            <g className="la-person-sitting-playful__fx-tackle-bent-1">
              <path className="la-person-sitting-playful__fx-tackle-s" d="M13.2 12 15.9 9.69" />
              <g className="la-person-sitting-playful__fx-tackle-bent-2">
                <path className="la-person-sitting-playful__fx-tackle-s" d="M15.9 9.69 18.6 7.39" />
                <path className="la-person-sitting-playful__fx-tackle-bent-3" d="M18.6 7.39 21.3 5.08" />
              </g>
            </g>
          </g>
        </g>
        <path className="la-person-sitting-playful__fx-tackle-line" strokeWidth={1} d="M14.6 10.6v12.6" />
      </g>
      <path className="la-person-sitting-playful__fx-fish" fill="currentColor" stroke="none" d="M0 .3c1.7 1 2.2 2.9 1.5 4.7C1.2 5.9.7 6.5.4 6.9L1.9 8.9c.3.4 0 .8-.5.7L0 9.2l-1.4.4c-.5.1-.8-.3-.5-.7L-.4 6.9C-.7 6.5-1.2 5.9-1.5 5-2.2 3.2-1.7 1.3 0 .3z" />
    </svg>
  )
}

export default PersonSittingPlayfulIcon
