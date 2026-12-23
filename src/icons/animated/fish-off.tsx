import type { SVGProps } from 'react'

export interface FishOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No fish here: the slash pulls back and the fish heals whole; it swishes its tail and blows a bubble like fish,
// but the slash slices down, the bubble bursts and the fish stops dead, the blow knocking the whole sign down along
// the slash.
const css = `
.la-fish-off .la-fish-off__fx-cut, .la-fish-off .la-fish-off__fx-whole, .la-fish-off .la-fish-off__fx-slash, .la-fish-off .la-fish-off__fx-b1, .la-fish-off .la-fish-off__fx-pop1 { opacity: 0; }
.la-fish-off .la-fish-off__fx-b1 { transform-box: view-box; transform-origin: 20.2px 4.2px; }
.la-fish-off .la-fish-off__tail { transform-box: view-box; transform-origin: 7px 12px; }
.la-fish-off:hover .la-fish-off__rest, .la-fish-off.la-on .la-fish-off__rest { animation: la-fish-off-rest 1.2s steps(1, end) both; }
.la-fish-off:hover .la-fish-off__fx-cut, .la-fish-off.la-on .la-fish-off__fx-cut { animation: la-fish-off-fx-cut 1.2s steps(1, end) both; }
.la-fish-off:hover .la-fish-off__fx-whole, .la-fish-off.la-on .la-fish-off__fx-whole { animation: la-fish-off-fx-whole 1.2s steps(1, end) both; }
.la-fish-off:hover .la-fish-off__fx-slash, .la-fish-off.la-on .la-fish-off__fx-slash { animation: la-fish-off-fx-slash 1.2s both; }
.la-fish-off:hover .la-fish-off__fx-b1, .la-fish-off.la-on .la-fish-off__fx-b1 { animation: la-fish-off-fx-b1 1.2s both; }
.la-fish-off:hover .la-fish-off__fx-pop1, .la-fish-off.la-on .la-fish-off__fx-pop1 { animation: la-fish-off-fx-pop1 1.2s steps(1, end) both; }
.la-fish-off:hover .la-fish-off__tail, .la-fish-off.la-on .la-fish-off__tail { animation: la-fish-off-tail 1.2s both; }
.la-fish-off:hover .la-fish-off__look, .la-fish-off.la-on .la-fish-off__look { animation: la-fish-off-look 1.2s both; }
.la-fish-off:hover .la-fish-off__thud, .la-fish-off.la-on .la-fish-off__thud { animation: la-fish-off-thud 1.2s both; }
@keyframes la-fish-off-rest { 0% { opacity: 1; } 0.5% { opacity: 0; } 92%, 100% { opacity: 1; } }
@keyframes la-fish-off-fx-cut { 0% { opacity: 0; } 0.5% { opacity: 1; } 8% { opacity: 0; } 52% { opacity: 1; } 92%, 100% { opacity: 0; } }
@keyframes la-fish-off-fx-whole { 0% { opacity: 0; } 8% { opacity: 1; } 52%, 100% { opacity: 0; } }
@keyframes la-fish-off-fx-slash {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-fish-off-fx-b1 {
  0% { opacity: 0; transform: translate(1.6px, 5px) scale(.35); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translate(1.6px, 5px) scale(.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { opacity: 1; transform: translate(1.3px, 3.6px) scale(.7); animation-timing-function: linear; }
  53% { opacity: 1; transform: translate(0px, 0) scale(1); animation-timing-function: steps(1, end); }
  53.1% { opacity: 0; transform: translate(0px, 0) scale(1); }
  100% { opacity: 0; transform: translate(0px, 0) scale(1); }
}
@keyframes la-fish-off-fx-pop1 { 0% { opacity: 0; } 53% { opacity: 1; } 61%, 100% { opacity: 0; } }
@keyframes la-fish-off-tail {
  0% { transform: none; }
  12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: scaleX(.5); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29% { transform: scaleX(1.04); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: scaleX(.55); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fish-off-look {
  0% { transform: none; }
  22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { transform: translate(.3px, -1.6px); }
  52% { transform: translate(.3px, -1.6px); }
  52.1% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fish-off-thud {
  0% { transform: none; }
  51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translate(.9px, .9px); }
  68% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-fish-off .la-fish-off__rest, .la-fish-off .la-fish-off__fx-cut, .la-fish-off .la-fish-off__fx-whole, .la-fish-off .la-fish-off__fx-slash, .la-fish-off .la-fish-off__fx-b1, .la-fish-off .la-fish-off__fx-pop1, .la-fish-off .la-fish-off__tail, .la-fish-off .la-fish-off__look, .la-fish-off .la-fish-off__thud { animation: none !important; } }
`

export function FishOffIcon({ size = 24, animate, className, ...props }: FishOffIconProps) {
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
      className={`la-fish-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-fish-off__thud">
        <g className="la-fish-off__rest">
          <path d="M18 12.47v.03m0-.5v.47m-.475 5.056A6.7 6.7 0 0 1 15 18c-3.56 0-7.56-2.53-8.5-6 .348-1.28 1.114-2.433 2.121-3.38m3.444-2.088A8.8 8.8 0 0 1 15 6c3.56 0 6.06 2.54 7 6-.309 1.14-.786 2.177-1.413 3.058" />
          <path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33m7.48-4.372A9.8 9.8 0 0 1 16 6.07m0 11.86a9.8 9.8 0 0 1-1.728-3.618" />
          <path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98M8.53 3h5.27a2 2 0 0 1 1.98 1.67l.23 1.4M2 2l20 20" />
        </g>
        <g className="la-fish-off__fx-cut">
          <path className="la-fish-off__fx-cut-a" d="M18 12.47v.03m0-.5v.47m-.475 5.056A6.7 6.7 0 0 1 15 18c-3.56 0-7.56-2.53-8.5-6 .348-1.28 1.114-2.433 2.121-3.38m3.444-2.088A8.8 8.8 0 0 1 15 6c3.56 0 6.06 2.54 7 6-.309 1.14-.786 2.177-1.413 3.058" />
          <path className="la-fish-off__fx-cut-b" d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33m7.48-4.372A9.8 9.8 0 0 1 16 6.07m0 11.86a9.8 9.8 0 0 1-1.728-3.618" />
          <path className="la-fish-off__fx-cut-c" d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98M8.53 3h5.27a2 2 0 0 1 1.98 1.67l.23 1.4" />
        </g>
        <g className="la-fish-off__fx-whole">
          <path className="la-fish-off__fx-whole-a" d="M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6" />
          <path className="la-fish-off__look la-fish-off__fx-whole-b" d="M18 12v.5" />
          <path className="la-fish-off__fx-whole-c" d="M16 17.93a9.77 9.77 0 0 1 0-11.86" />
          <path className="la-fish-off__tail la-fish-off__fx-whole-d" d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" />
          <path className="la-fish-off__fx-whole-e" d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" />
          <path className="la-fish-off__fx-whole-f" d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" />
        </g>
        <path className="la-fish-off__fx-slash" pathLength={1} d="M2 2l20 20" />
      </g>
      <circle className="la-fish-off__fx-b1" cx="20.2" cy="4.2" r="2" strokeWidth={1.5} />
      <path className="la-fish-off__fx-pop1" strokeWidth={1.5} d="M20.4 1.5v.3M17.7 4h.3M20.4 6.5v-.3M22.8 4h.2" />
    </svg>
  )
}

export default FishOffIcon
