import type { SVGProps } from 'react'

export interface NutOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No nuts: the slash pulls back and the nut heals; a crack zigzags up the shell and it bursts open on its kernel,
// but the slash cuts back down, claps it shut and stops it dead.
const css = `
.la-nut-off .la-nut-off__sign { will-change: transform; }
.la-nut-off .la-nut-off__fx-nut { opacity: 0; }
.la-nut-off .la-nut-off__fx-nut-half-a { transform-box: view-box; transform-origin: 11.5px 12px; }
.la-nut-off .la-nut-off__fx-nut-half-b { transform-box: view-box; transform-origin: 11.5px 12px; }
.la-nut-off .la-nut-off__fx-nut-kernel { transform-box: view-box; transform-origin: 15.8px 15.8px; }
.la-nut-off:hover .la-nut-off__sign, .la-nut-off.la-on .la-nut-off__sign { animation: la-nut-off-sign 1.15s both; }
.la-nut-off:hover .la-nut-off__cut, .la-nut-off.la-on .la-nut-off__cut { animation: la-nut-off-cut 1.15s both; }
.la-nut-off:hover .la-nut-off__fx-nut, .la-nut-off.la-on .la-nut-off__fx-nut { animation: la-nut-off-nut 1.15s both; }
.la-nut-off:hover .la-nut-off__fx-nut-shell, .la-nut-off.la-on .la-nut-off__fx-nut-shell { animation: la-nut-off-nut-shell 1.15s both; }
.la-nut-off:hover .la-nut-off__fx-nut-crack, .la-nut-off.la-on .la-nut-off__fx-nut-crack { animation: la-nut-off-nut-crack 1.15s both; }
.la-nut-off:hover .la-nut-off__fx-nut-half-a, .la-nut-off.la-on .la-nut-off__fx-nut-half-a { animation: la-nut-off-nut-half-a 1.15s both; }
.la-nut-off:hover .la-nut-off__fx-nut-half-b, .la-nut-off.la-on .la-nut-off__fx-nut-half-b { animation: la-nut-off-nut-half-b 1.15s both; }
.la-nut-off:hover .la-nut-off__fx-nut-kernel, .la-nut-off.la-on .la-nut-off__fx-nut-kernel { animation: la-nut-off-nut-kernel 1.15s both; }
.la-nut-off:hover .la-nut-off__slash, .la-nut-off.la-on .la-nut-off__slash { animation: la-nut-off-slash 1.15s both; }
@keyframes la-nut-off-sign {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59% { transform: translate(.9px, .9px); animation-timing-function: steps(1, end); }
  72% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-nut-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 1; }
}
@keyframes la-nut-off-nut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 0; }
}
@keyframes la-nut-off-nut-shell {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  34% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-nut-off-nut-crack {
  0% { opacity: 0; stroke-dasharray: .2 2;  animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: .2 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { opacity: 1; stroke-dasharray: .55 2; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-dasharray: .55 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  34%, 100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-nut-off-nut-half-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: rotate(-7.700000000000001deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity: 1; transform: rotate(-14deg); animation-timing-function: steps(1, end); }
  49% { opacity: 1; transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-nut-off-nut-half-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: rotate(7.700000000000001deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity: 1; transform: rotate(14deg); animation-timing-function: steps(1, end); }
  49% { opacity: 1; transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-nut-off-nut-kernel {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  49% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  57.1%, 100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-nut-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  9%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-nut-off .la-nut-off__sign, .la-nut-off .la-nut-off__cut, .la-nut-off .la-nut-off__fx-nut, .la-nut-off .la-nut-off__fx-nut-shell, .la-nut-off .la-nut-off__fx-nut-crack, .la-nut-off .la-nut-off__fx-nut-half-a, .la-nut-off .la-nut-off__fx-nut-half-b, .la-nut-off .la-nut-off__fx-nut-kernel, .la-nut-off .la-nut-off__slash { animation: none !important; } }
`

export function NutOffIcon({ size = 24, animate, className, ...props }: NutOffIconProps) {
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
      className={`la-nut-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-nut-off__sign">
        <g className="la-nut-off__cut">
            <path d="M11.868 11.868a.88.88 0 0 1-.488.252c-1.78.28-3.54-.17-4.88-.62 0 1.272-.229 3.578-.653 5.347a10 10 0 0 1-.417 1.363c-.21.52-.82.55-1.17.12a10 10 0 0 1 .677-13.393" />
          <path d="M12.14 6.485a27.4 27.4 0 0 0 4.707-.638L20 9a7.23 7.23 0 0 1 1.706 7.05" />
          <path d="M20.707 20.707A1 1 0 0 1 20 21h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20l-3.155-3.153" />
          <path d="M8.356 2.7a10 10 0 0 1 9.974 1.56c.43.35.4.97-.12 1.17a10 10 0 0 1-1.363.417" />
        </g>
        {/* the whole, uncut nut */}
        <g className="la-nut-off__fx-nut">
          <path className="la-nut-off__fx-nut-shell" d="M16.847 5.847 20 9a7.23 7.23 0 0 1 1.551 7.516C21.241 17.352 21 17.932 21 19v1a1 1 0 0 1-1 1h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20l-3.155-3.153" />
          <path className="la-nut-off__fx-nut-crack" pathLength={1} d="M20.6 20.6 18.2 16.5 15.6 18.2 13.9 13.6" />
          <path className="la-nut-off__fx-nut-half-a" d="M18.4 7.4 20 9a7.23 7.23 0 0 1 1.551 7.516C21.241 17.352 21 17.932 21 19v1a1 1 0 0 1-.293.707" />
          <path className="la-nut-off__fx-nut-half-b" d="M20.707 20.707A1 1 0 0 1 20 21h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20L7.4 18.4" />
          <path className="la-nut-off__fx-nut-kernel" fill="currentColor" stroke="none" d="M12.6 12.6c2.2-1 4.9-.4 6.2 1.4 1.4 1.9.9 4-.1 5-1 1-3.2 1.5-5 .1-1.9-1.4-2.3-4.2-1.1-6.5z" />
            <path className="la-nut-off__fx-nut-cap" d="M18.21 5.43c-1.71.69-5.07 1.07-6.71 1.07.46 1.38.91 2.74.61 4.88a.88.88 0 0 1-.73.74c-1.78.28-3.54-.17-4.88-.62 0 1.64-.38 5-1.07 6.71-.21.52-.82.55-1.17.12A10 10 0 0 1 18.33 4.26c.43.35.4.97-.12 1.17" />
          <path className="la-nut-off__fx-nut-cap" d="M4.93 4.93 3 3a.7.7 0 0 1 0-1" />
        </g>
        <path className="la-nut-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default NutOffIcon
