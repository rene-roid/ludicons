import type { SVGProps } from 'react'

export interface ClefAltoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two curls of the clef clap on the beat: they swing open about the point where they meet the bar, clap shut twice, and each clap knocks the bars aside.
const css = `
.la-clef-alto .la-clef-alto__top, .la-clef-alto .la-clef-alto__bottom { transform-box: view-box; transform-origin: 10px 12px; }
.la-clef-alto .la-clef-alto__fx-half { opacity: 0; }
.la-clef-alto:hover .la-clef-alto__curls, .la-clef-alto.la-on .la-clef-alto__curls { animation: la-clef-alto-swap 1.1s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__fx-half, .la-clef-alto.la-on .la-clef-alto__fx-half { animation: la-clef-alto-stand-in 1.1s steps(1, end) both; }
.la-clef-alto:hover .la-clef-alto__top, .la-clef-alto.la-on .la-clef-alto__top { animation: la-clef-alto-clap-top 1.1s both; }
.la-clef-alto:hover .la-clef-alto__bottom, .la-clef-alto.la-on .la-clef-alto__bottom { animation: la-clef-alto-clap-bottom 1.1s both; }
.la-clef-alto:hover .la-clef-alto__bars, .la-clef-alto.la-on .la-clef-alto__bars { animation: la-clef-alto-knock 1.1s both; }
@keyframes la-clef-alto-swap { 0%, 99.9% { opacity: 0; } 100% { opacity: 1; } }
@keyframes la-clef-alto-stand-in { 0%, 99.9% { opacity: 1; } 100% { opacity: 0; } }
@keyframes la-clef-alto-clap-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.3,1); }
  20%, 25% { transform: translateX(1px) rotate(-10deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  34%, 38% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  54%, 57% { transform: translateX(1px) rotate(-10deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  66%, 73% { transform: rotate(8deg); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@keyframes la-clef-alto-clap-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.3,1); }
  20%, 25% { transform: translateX(1px) rotate(10deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  34%, 38% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  54%, 57% { transform: translateX(1px) rotate(10deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  66%, 73% { transform: rotate(-8deg); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@keyframes la-clef-alto-knock {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  39% { transform: translateX(-2.5px); animation-timing-function: ease-out; }
  54%, 65% { transform: none; animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  71%, 75% { transform: translateX(-2.5px); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clef-alto .la-clef-alto__curls, .la-clef-alto .la-clef-alto__fx-half, .la-clef-alto .la-clef-alto__top, .la-clef-alto .la-clef-alto__bottom, .la-clef-alto .la-clef-alto__bars { animation: none !important; } }
`

export function ClefAltoIcon({ size = 24, animate, className, ...props }: ClefAltoIconProps) {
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
      className={`la-clef-alto${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 4v16" />
      <path className="la-clef-alto__bars" d="M6 4v16" />
      <path className="la-clef-alto__curls" d="M14 4.764a3 3 0 1 1-.152 4.327A4 4 0 0 1 10 12a4 4 0 0 1 3.848 2.909A3 3 0 1 1 14 19.236" />
      <g className="la-clef-alto__top">
        <path className="la-clef-alto__fx-half" d="M14 4.764a3 3 0 1 1-.152 4.327A4 4 0 0 1 10 12" />
      </g>
      <g className="la-clef-alto__bottom">
        <path className="la-clef-alto__fx-half" d="M10 12a4 4 0 0 1 3.848 2.909A3 3 0 1 1 14 19.236" />
      </g>
    </svg>
  )
}

export default ClefAltoIcon
