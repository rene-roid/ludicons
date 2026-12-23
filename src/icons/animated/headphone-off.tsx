import type { SVGProps } from 'react'

export interface HeadphoneOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The music is cut: the slash pulls out and the headphones heal, they bop to one side with a thump of the cup, and
// as they swing for the next beat the slash strikes through and stops them dead.
const css = `
.la-headphone-off .la-headphone-off__bop { transform-box: view-box; transform-origin: 12px 12px; }
.la-headphone-off .la-headphone-off__fx-whole, .la-headphone-off .la-headphone-off__fx-cup-l { opacity: 0; }
.la-headphone-off .la-headphone-off__fx-big-l { opacity: 0; transform-box: view-box; transform-origin: 3px 17.5px; }
.la-headphone-off:hover .la-headphone-off__all, .la-headphone-off.la-on .la-headphone-off__all { animation: la-headphone-off-jolt 1.1s both; }
.la-headphone-off:hover .la-headphone-off__slash, .la-headphone-off.la-on .la-headphone-off__slash { animation: la-headphone-off-slash 1.1s both; }
.la-headphone-off:hover .la-headphone-off__cut, .la-headphone-off.la-on .la-headphone-off__cut { animation: la-headphone-off-cut 1.1s steps(1, end) both; }
.la-headphone-off:hover .la-headphone-off__fx-whole, .la-headphone-off.la-on .la-headphone-off__fx-whole { animation: la-headphone-off-whole 1.1s steps(1, end) both; }
.la-headphone-off:hover .la-headphone-off__bop, .la-headphone-off.la-on .la-headphone-off__bop { animation: la-headphone-off-bop 1.1s both; }
.la-headphone-off:hover .la-headphone-off__fx-cup-l, .la-headphone-off.la-on .la-headphone-off__fx-cup-l { animation: la-headphone-off-cup-l 1.1s steps(1, end) both; }
.la-headphone-off:hover .la-headphone-off__fx-big-l, .la-headphone-off.la-on .la-headphone-off__fx-big-l { animation: la-headphone-off-thump-l 1.1s both; }
@keyframes la-headphone-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14%, 47% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  47.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  54%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-headphone-off-cut {
  0% { opacity: 1; }
  10%, 51.9% { opacity: 0; }
  52%, 100% { opacity: 1; }
}
@keyframes la-headphone-off-whole {
  0% { opacity: 0; }
  10%, 51.9% { opacity: 1; }
  52%, 100% { opacity: 0; }
}
@keyframes la-headphone-off-jolt {
  0%, 52% { transform: none; animation-timing-function: steps(1, end); }
  54%, 63% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84%, 100% { transform: none; }
}

@keyframes la-headphone-off-bop {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 39% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  52%, 100% { transform: none; }
}
@keyframes la-headphone-off-cup-l {
  0% { opacity: 0; }
  10%, 21.9% { opacity: 1; }
  22%, 46.9% { opacity: 0; }
  47%, 51.9% { opacity: 1; }
  52%, 100% { opacity: 0; }
}
@keyframes la-headphone-off-thump-l {
  0%, 21.9% { opacity: 0; transform: scale(.86, .9); animation-timing-function: steps(1, end); }
  22% { opacity: 1; transform: scale(.86, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 38% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  46.9% { opacity: 1; transform: scale(.86, .9); animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; transform: scale(.86, .9); }
}
@media (prefers-reduced-motion: reduce) { .la-headphone-off .la-headphone-off__all, .la-headphone-off .la-headphone-off__slash, .la-headphone-off .la-headphone-off__cut, .la-headphone-off .la-headphone-off__fx-whole, .la-headphone-off .la-headphone-off__bop, .la-headphone-off .la-headphone-off__fx-cup-l, .la-headphone-off .la-headphone-off__fx-big-l { animation: none !important; } }
`

export function HeadphoneOffIcon({ size = 24, animate, className, ...props }: HeadphoneOffIconProps) {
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
      className={`la-headphone-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-headphone-off__all">
        <g className="la-headphone-off__bop">
          <g className="la-headphone-off__cut">
            <path d="M21 14h-1.343" />
            <path d="M9.128 3.47A9 9 0 0 1 21 12v3.343" />
            <path d="M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3" />
            <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364" />
          </g>
          {/* the uncut headphones, shown only while the slash is away */}
          <path className="la-headphone-off__fx-whole" d="M3 17v-5a9 9 0 0 1 18 0v5" />
          <path className="la-headphone-off__fx-cup-l" d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path className="la-headphone-off__fx-whole" d="M21 14h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z" />
          <path className="la-headphone-off__fx-big-l" d="M3 13h4.5a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5h-2a2.5 2.5 0 0 1-2.5-2.5z" />
        </g>
        <path className="la-headphone-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default HeadphoneOffIcon
