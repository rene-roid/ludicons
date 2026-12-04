import type { SVGProps } from 'react'

export interface BombIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boom: the fuse spits a flickering starburst of sparks while the bomb trembles, faster and faster, and
// swells; then it blows: in one frame it is gone and a jagged pow star bursts out of its centre with thick
// blast lines shooting off it. A fresh bomb then drops back in from above, huge and tilted, slams down at
// its real size with impact ticks off its four sides, and rocks to rest. The blast leaving the frame is the
// story, so overflow is visible.
const css = `
.la-bomb { overflow: visible; }
.la-bomb .la-bomb__slam, .la-bomb .la-bomb__swell, .la-bomb .la-bomb__fx-pow, .la-bomb .la-bomb__fx-ticks { transform-box: view-box; transform-origin: 11px 13px; }
.la-bomb .la-bomb__fx-spark-a, .la-bomb .la-bomb__fx-spark-b { transform-box: view-box; transform-origin: 22.35px 1.65px; }
.la-bomb .la-bomb__fx-spark-a, .la-bomb .la-bomb__fx-spark-b, .la-bomb .la-bomb__fx-pow, .la-bomb .la-bomb__fx-blast, .la-bomb .la-bomb__fx-ticks { opacity: 0; }
.la-bomb:hover .la-bomb__slam, .la-bomb.la-on .la-bomb__slam { animation: la-bomb-slam 1.3s both; }
.la-bomb:hover .la-bomb__vanish, .la-bomb.la-on .la-bomb__vanish { animation: la-bomb-vanish 1.3s steps(1, end) both; }
.la-bomb:hover .la-bomb__tremble, .la-bomb.la-on .la-bomb__tremble { animation: la-bomb-tremble 1.3s ease-in-out both; }
.la-bomb:hover .la-bomb__swell, .la-bomb.la-on .la-bomb__swell { animation: la-bomb-swell 1.3s both; }
.la-bomb:hover .la-bomb__fx-spark-a, .la-bomb.la-on .la-bomb__fx-spark-a { animation: la-bomb-spark 1.3s steps(1, end) both; }
.la-bomb:hover .la-bomb__fx-spark-b, .la-bomb.la-on .la-bomb__fx-spark-b { animation: la-bomb-spark 1.3s steps(1, end) .04s both; }
.la-bomb:hover .la-bomb__fx-pow, .la-bomb.la-on .la-bomb__fx-pow { animation: la-bomb-pow 1.3s both; }
.la-bomb:hover .la-bomb__fx-blast, .la-bomb.la-on .la-bomb__fx-blast { animation: la-bomb-blast 1.3s both; }
.la-bomb:hover .la-bomb__fx-ticks, .la-bomb.la-on .la-bomb__fx-ticks { animation: la-bomb-impact 1.3s both; }
@keyframes la-bomb-tremble {
  0%, 3% { transform: none; }
  6% { transform: translate(-.25px, 0); }
  9% { transform: translate(.25px, .1px); }
  11.5% { transform: translate(-.3px, -.1px); }
  14% { transform: translate(.3px, .1px); }
  16% { transform: translate(-.35px, 0); }
  18% { transform: translate(.35px, -.1px); }
  19.8% { transform: translate(-.4px, .1px); }
  21.4% { transform: translate(.45px, 0); }
  22.9% { transform: translate(-.45px, -.1px); }
  24.3% { transform: translate(.5px, .1px); }
  25.6% { transform: translate(-.5px, 0); }
  26.8% { transform: translate(.5px, -.1px); }
  28%, 100% { transform: none; }
}
@keyframes la-bomb-swell {
  0%, 3% { transform: none; animation-timing-function: ease-in; }
  27.9% { transform: scale(1.08); animation-timing-function: steps(1, end); }
  28%, 100% { transform: none; }
}
@keyframes la-bomb-vanish {
  0% { opacity: 1; }
  28% { opacity: 0; }
  42%, 100% { opacity: 1; }
}
@keyframes la-bomb-slam {
  0% { transform: none; animation-timing-function: steps(1, end); }
  42% { transform: translateY(-3px) scale(1.85) rotate(-28deg); animation-timing-function: ease-out; }
  47% { transform: translateY(-2px) scale(1.7) rotate(-20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55% { transform: translateY(0) scale(.9) rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63% { transform: translateY(0) scale(1.05) rotate(-3deg); animation-timing-function: ease-in-out; }
  71% { transform: translateY(0) scale(.98) rotate(1.5deg); animation-timing-function: ease-in-out; }
  79% { transform: translateY(0) scale(1.01) rotate(-.5deg); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-bomb-spark {
  0% { opacity: 0; transform: none; }
  1.5% { opacity: 1; transform: scale(.8); }
  4% { opacity: 0; }
  6% { opacity: 1; transform: scale(1.15) rotate(8deg); }
  8.5% { opacity: 0; }
  10.5% { opacity: 1; transform: scale(.9) rotate(-6deg); }
  13% { opacity: 0; }
  15% { opacity: 1; transform: scale(1.2); }
  17.5% { opacity: 0; }
  19.5% { opacity: 1; transform: scale(1) rotate(6deg); }
  21.5% { opacity: 0; }
  23% { opacity: 1; transform: scale(1.3) rotate(-8deg); }
  25% { opacity: 0; }
  26% { opacity: 1; transform: scale(1.5); }
  28%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bomb-pow {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; transform: scale(1.25) rotate(8deg); animation-timing-function: ease-in; }
  41.9% { opacity: 1; transform: scale(.95) rotate(14deg); animation-timing-function: steps(1, end); }
  42%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-bomb-blast {
  0% { opacity: 0; stroke-dasharray: .5 2; stroke-dashoffset: .05; animation-timing-function: steps(1, end); }
  28% { opacity: 1; stroke-dasharray: .5 2; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { opacity: 1; stroke-dasharray: .5 2; stroke-dashoffset: -.32; animation-timing-function: ease-in; }
  43%, 100% { opacity: 0; stroke-dasharray: .5 2; stroke-dashoffset: -.5; }
}
@keyframes la-bomb-impact {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  55% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: scale(1.08); opacity: 1; animation-timing-function: ease-in; }
  73%, 100% { transform: scale(1.12); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bomb .la-bomb__slam, .la-bomb .la-bomb__vanish, .la-bomb .la-bomb__tremble, .la-bomb .la-bomb__swell, .la-bomb .la-bomb__fx-spark-a, .la-bomb .la-bomb__fx-spark-b, .la-bomb .la-bomb__fx-pow, .la-bomb .la-bomb__fx-blast, .la-bomb .la-bomb__fx-ticks { animation: none !important; } }
`

export function BombIcon({ size = 24, animate, className, ...props }: BombIconProps) {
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
      className={`la-bomb${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bomb__slam">
        <g className="la-bomb__vanish">
          <g className="la-bomb__tremble">
            <g className="la-bomb__swell">
              <circle cx="11" cy="13" r="9" />
              <path d="M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95" />
              <path d="m22 2-1.5 1.5" />
              {/* two interleaved starbursts at the fuse tip, flickering in turn */}
              <path className="la-bomb__fx-spark-a" strokeWidth={1.5} d="M23.2.8l1.3-1.3M22.14.47l-.31-1.77M23.53 1.86l1.77.31M22.95 2.69l.9 1.56" />
              <path className="la-bomb__fx-spark-b" strokeWidth={1.5} d="M22.72.51l.56-1.71M23.48 1.24l1.69-.62M23.33 2.34l1.47 1.03M21.66.67l-1.03-1.47" />
            </g>
          </g>
        </g>
      </g>
      {/* the explosion: a jagged pow star and eight blast lines off its points */}
      <path className="la-bomb__fx-pow" d="M11 6.8 12.3 9.86 15.38 8.62 14.14 11.7 17.2 13 14.14 14.3 15.38 17.38 12.3 16.14 11 19.2 9.7 16.14 6.62 17.38 7.86 14.3 4.8 13 7.86 11.7 6.62 8.62 9.7 9.86Z" />
      <path className="la-bomb__fx-blast" pathLength={1} d="M11 6V-1" />
      <path className="la-bomb__fx-blast" pathLength={1} d="M15.95 8.05 20.9 3.1" />
      <path className="la-bomb__fx-blast" pathLength={1} d="M18 13h7" />
      <path className="la-bomb__fx-blast" pathLength={1} d="m15.95 17.95 4.95 4.95" />
      <path className="la-bomb__fx-blast" pathLength={1} d="M11 20v7" />
      <path className="la-bomb__fx-blast" pathLength={1} d="m6.05 17.95-4.95 4.95" />
      <path className="la-bomb__fx-blast" pathLength={1} d="M4 13h-7" />
      <path className="la-bomb__fx-blast" pathLength={1} d="M6.05 8.05 1.1 3.1" />
      {/* impact ticks off the four sides when the new bomb lands */}
      <path className="la-bomb__fx-ticks" strokeWidth={1.5} d="M11 1.6V-.4M11 24.4v2M-.4 13h-2M22.4 13h2" />
    </svg>
  )
}

export default BombIcon
