import type { SVGProps } from 'react'

export interface HeartOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of love: the slash pulls out and the heart heals whole and gives one strong beat, but as it gathers for the
// second the slash strikes down through it again and it stops dead, knocked down, before easing back.
const css = `
.la-heart-off .la-heart-off__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-off .la-heart-off__fx-tl, .la-heart-off .la-heart-off__fx-br { opacity: 0; }
.la-heart-off:hover .la-heart-off__sign, .la-heart-off.la-on .la-heart-off__sign { animation: la-heart-off-knock 1.1s both; }
.la-heart-off:hover .la-heart-off__heart, .la-heart-off.la-on .la-heart-off__heart { animation: la-heart-off-beat 1.1s both; }
.la-heart-off:hover .la-heart-off__gate, .la-heart-off.la-on .la-heart-off__gate { animation: la-heart-off-gate 1.1s steps(1, end) both; }
.la-heart-off:hover .la-heart-off__slash, .la-heart-off.la-on .la-heart-off__slash { animation: la-heart-off-slash 1.1s both; }
.la-heart-off:hover .la-heart-off__fx-br, .la-heart-off.la-on .la-heart-off__fx-br { animation: la-heart-off-heal-br 1.1s steps(1, end) both; }
.la-heart-off:hover .la-heart-off__fx-tl, .la-heart-off.la-on .la-heart-off__fx-tl { animation: la-heart-off-heal-tl 1.1s steps(1, end) both; }
@keyframes la-heart-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  14%, 53% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-heart-off-gate {
  0% { opacity: 1; }
  13.4% { opacity: 0; }
  54.5%, 100% { opacity: 1; }
}
@keyframes la-heart-off-heal-br {
  0% { opacity: 0; }
  7% { opacity: 1; }
  58.6%, 100% { opacity: 0; }
}
@keyframes la-heart-off-heal-tl {
  0% { opacity: 0; }
  12% { opacity: 1; }
  57%, 100% { opacity: 0; }
}
@keyframes la-heart-off-beat {
  0%, 12% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  24%, 26% { transform: scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 39% { transform: scale(1.07); stroke-width: 1.9px; animation-timing-function: ease-in-out; }
  50% { transform: scale(.86); stroke-width: 2.3px; animation-timing-function: ease-in; }
  57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-heart-off-knock {
  0%, 59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63%, 74% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-off .la-heart-off__sign, .la-heart-off .la-heart-off__heart, .la-heart-off .la-heart-off__gate, .la-heart-off .la-heart-off__slash, .la-heart-off .la-heart-off__fx-br, .la-heart-off .la-heart-off__fx-tl { animation: none !important; } }
`

export function HeartOffIcon({ size = 24, animate, className, ...props }: HeartOffIconProps) {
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
      className={`la-heart-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-heart-off__sign">
        <g className="la-heart-off__heart">
          <path d="M10.5 4.893a5.5 5.5 0 0 1 1.091.931.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 1.872-1.002 3.356-2.187 4.655" />
          <path d="m16.967 16.967-3.459 3.346a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 2.747-4.761" />
          <path className="la-heart-off__fx-tl" d="M4.747 4.739A5.5 5.5 0 0 1 10.5 4.893" />
          <path className="la-heart-off__fx-br" d="M19.813 14.155C19.55 14.44 19.28 14.72 19 15L16.967 16.967" />
        </g>
        <g className="la-heart-off__gate">
          <path className="la-heart-off__slash" pathLength={1} d="m2 2 20 20" />
        </g>
      </g>
    </svg>
  )
}

export default HeartOffIcon
