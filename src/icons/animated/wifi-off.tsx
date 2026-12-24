import { type SVGProps, useId } from 'react'

export interface WifiOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut off: the slash pulls out and the signal swells the waves bold one after another as in wifi, until the slash is
// drawn across them again and they thin out.
const css = `
.la-wifi-off .la-wifi-off__near, .la-wifi-off .la-wifi-off__mid, .la-wifi-off .la-wifi-off__far { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-off .la-wifi-off__fx-whole { opacity: 0; }
.la-wifi-off:hover .la-wifi-off__slash, .la-wifi-off.la-on .la-wifi-off__slash { animation: la-wifi-off-slash 1.1s both; }
.la-wifi-off:hover .la-wifi-off__cut, .la-wifi-off.la-on .la-wifi-off__cut { animation: la-wifi-off-cut 1.1s both; }
.la-wifi-off:hover .la-wifi-off__parts, .la-wifi-off.la-on .la-wifi-off__parts { animation: la-wifi-off-parts 1.1s both; }
.la-wifi-off:hover .la-wifi-off__fx-whole, .la-wifi-off.la-on .la-wifi-off__fx-whole { animation: la-wifi-off-fx-whole 1.1s both; }
.la-wifi-off:hover .la-wifi-off__dot, .la-wifi-off.la-on .la-wifi-off__dot { animation: la-wifi-off-dot 1.1s both; }
.la-wifi-off:hover .la-wifi-off__near, .la-wifi-off.la-on .la-wifi-off__near { animation: la-wifi-off-near 1.1s both; }
.la-wifi-off:hover .la-wifi-off__mid, .la-wifi-off.la-on .la-wifi-off__mid { animation: la-wifi-off-mid 1.1s both; }
.la-wifi-off:hover .la-wifi-off__far, .la-wifi-off.la-on .la-wifi-off__far { animation: la-wifi-off-far 1.1s both; }
@keyframes la-wifi-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  13.73% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  57.27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wifi-off-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  13.73% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  57.27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wifi-off-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.64% { opacity: 0; animation-timing-function: steps(1, end); }
  57.45%, 100% { opacity: 1; }
}
@keyframes la-wifi-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.64% { opacity: 1; animation-timing-function: steps(1, end); }
  57.45%, 100% { opacity: 0; }
}
@keyframes la-wifi-off-dot {
  0%, 10% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.82% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.64%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-off-near {
  0%, 11.82% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  31.82%, 58.18% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-off-mid {
  0%, 19.09% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.18% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  39.09%, 58.18% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-off-far {
  0%, 26.36% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.45% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46.36%, 58.18% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-off .la-wifi-off__slash, .la-wifi-off .la-wifi-off__cut, .la-wifi-off .la-wifi-off__parts, .la-wifi-off .la-wifi-off__fx-whole, .la-wifi-off .la-wifi-off__dot, .la-wifi-off .la-wifi-off__near, .la-wifi-off .la-wifi-off__mid, .la-wifi-off .la-wifi-off__far { animation: none !important; } }
`

export function WifiOffIcon({ size = 24, animate, className, ...props }: WifiOffIconProps) {
  const id = `la-wifi-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wifi-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-wifi-off__cut" pathLength={1} stroke="#000" strokeWidth={3.6} strokeLinecap="butt" d="m3.24.76 20 20" />
        </mask>
      </defs>
      <path className="la-wifi-off__dot" d="M12 20h.01" />
      <path className="la-wifi-off__near" d="M8.5 16.429a5 5 0 0 1 7 0" />
      <g className="la-wifi-off__parts">
        <path className="la-wifi-off__mid" d="M5 12.859a10 10 0 0 1 5.17-2.69" />
        <path className="la-wifi-off__mid" d="M19 12.859a10 10 0 0 0-2.007-1.523" />
        <path className="la-wifi-off__far" d="M2 8.82a15 15 0 0 1 4.177-2.643" />
        <path className="la-wifi-off__far" d="M22 8.82a15 15 0 0 0-11.288-3.764" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-wifi-off__fx-whole">
          <path className="la-wifi-off__fx-whole-p la-wifi-off__mid" d="M5 12.859a10 10 0 0 1 14 0" />
          <path className="la-wifi-off__fx-whole-p la-wifi-off__far" d="M2 8.82a15 15 0 0 1 20 0" />
        </g>
      </g>
      <path className="la-wifi-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default WifiOffIcon
