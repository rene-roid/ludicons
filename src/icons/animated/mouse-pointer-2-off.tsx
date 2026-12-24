import { type SVGProps, useId } from 'react'

export interface MousePointer2OffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No drawing here: the slash pulls out, the pointer heals, pulls itself together and starts to draw a heart, like in mouse-pointer-2, but
// half way round it is whipped back to its place and the slash comes down on it, straight through pointer and drawing.
// A whole pointer stands in for the cut one while it draws; drawn fatter in a mask, it keeps a clear edge.
const css = `
.la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-whole, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-heart { opacity: 0; }
.la-mouse-pointer-2-off .la-mouse-pointer-2-off__pointer { transform-box: view-box; transform-origin: 3px 3px; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__knock, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__knock { animation: la-mouse-pointer-2-off-knock 1.15s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__cut, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__cut { animation: la-mouse-pointer-2-off-cut 1.15s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__fx-whole, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__fx-whole { animation: la-mouse-pointer-2-off-whole 1.15s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__pointer, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__pointer { animation: la-mouse-pointer-2-off-pointer 1.15s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__press, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__press { animation: la-mouse-pointer-2-off-press 1.15s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__fx-heart, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__fx-heart { animation: la-mouse-pointer-2-off-heart 1.15s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__slash, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__slash { animation: la-mouse-pointer-2-off-slash 1.15s both; }
@keyframes la-mouse-pointer-2-off-knock {
  0%, 69.48% { transform: none; animation-timing-function: steps(1, end); }
  69.57% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.09%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-2-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.57% { opacity: 0; animation-timing-function: steps(1, end); }
  67.39%, 100% { opacity: 1; }
}
@keyframes la-mouse-pointer-2-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.57% { opacity: 1; animation-timing-function: steps(1, end); }
  67.39%, 100% { opacity: 0; }
}
@keyframes la-mouse-pointer-2-off-pointer {
  0%, 11.3% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.74% { transform: translate(0px, 0px) scale(0.42); stroke-width: 4.52; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.7% { transform: translate(5.5px, 10.8px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  32.09% { transform: translate(3.5px, 9.1px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  35.48% { transform: translate(1.8px, 7.3px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  38.78% { transform: translate(0.5px, 5.1px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  42.17% { transform: translate(0.5px, 2.6px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  45.57% { transform: translate(2.3px, 0.9px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  48.87% { transform: translate(4.8px, 1.3px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  52.26% { transform: translate(6.5px, 1.2px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  55.65% { transform: translate(9px, 1px) scale(0.42); stroke-width: 4.52; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.09%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-mouse-pointer-2-off-press {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  21.74% { fill: currentColor; animation-timing-function: steps(1, end); }
  60.87%, 100% { fill: transparent; }
}
@keyframes la-mouse-pointer-2-off-heart {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: linear; }
  55.65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.379; animation-timing-function: steps(1, end); }
  64.78%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@keyframes la-mouse-pointer-2-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  11.39% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  69.57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-2-off .la-mouse-pointer-2-off__knock, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__cut, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-whole, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__pointer, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__press, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-heart, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__slash { animation: none !important; } }
`

export function MousePointer2OffIcon({ size = 24, animate, className, ...props }: MousePointer2OffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-mouse-pointer-2-off-halo-${uid}`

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
      className={`la-mouse-pointer-2-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-mouse-pointer-2-off__pointer">
            <path fill="black" stroke="black" strokeWidth={9} d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
          </g>
        </mask>
      </defs>
      <g className="la-mouse-pointer-2-off__knock">
        <g className="la-mouse-pointer-2-off__cut">
          <path d="M12.1 6.25 4.38 3.07a1 1 0 0 0-1.3 1.31l3.17 7.71" />
          <path d="m7.9 16.1 2.17 5.28a1 1 0 0 0 1.87-.04l2.03-5.58a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8L16.1 7.9" />
        </g>
        <g mask={`url(#${haloId})`}>
          <path className="la-mouse-pointer-2-off__fx-heart" pathLength={1} d="M8.5 13.78C6.32 11.86 3.25 9.68 3.25 6.74C3.25 5.07 4.53 3.79 6.07 3.79C7.09 3.79 7.99 4.3 8.5 5.2C9.01 4.3 9.91 3.79 10.93 3.79C12.47 3.79 13.75 5.07 13.75 6.74C13.75 9.68 10.68 11.86 8.5 13.78z" />
        </g>
        <g className="la-mouse-pointer-2-off__fx-whole">
          <g className="la-mouse-pointer-2-off__pointer">
            <path className="la-mouse-pointer-2-off__press la-mouse-pointer-2-off__fx-whole-line" d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
          </g>
        </g>
        <path className="la-mouse-pointer-2-off__slash" pathLength={1} d="M22 2 2 22" />
      </g>
    </svg>
  )
}

export default MousePointer2OffIcon
