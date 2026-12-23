import { useId, type SVGProps } from 'react'

export interface PointerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls back into its corner and the hand heals whole; it cocks back, swings in and taps with its index
// finger like the plain pointer, and as it comes back up the slash strikes down through the hand, opening each cut as
// it passes and knocking the hand a pixel. The moving finger is a stand-in clipped at the knuckle.
const css = `
.la-pointer-off .la-pointer-off__hand { transform-box: view-box; transform-origin: 14px 14px; }
.la-pointer-off .la-pointer-off__fx-tap, .la-pointer-off .la-pointer-off__fx-tip, .la-pointer-off .la-pointer-off__fx-wave, .la-pointer-off .la-pointer-off__fx-mid, .la-pointer-off .la-pointer-off__fx-br, .la-pointer-off .la-pointer-off__fx-index { opacity: 0; }
.la-pointer-off:hover .la-pointer-off__sign, .la-pointer-off.la-on .la-pointer-off__sign { animation: la-pointer-off-jolt 1.15s steps(1, end) both; }
.la-pointer-off:hover .la-pointer-off__hand, .la-pointer-off.la-on .la-pointer-off__hand { animation: la-pointer-off-swing 1.15s both; }
.la-pointer-off:hover .la-pointer-off__finger, .la-pointer-off.la-on .la-pointer-off__finger { animation: la-pointer-off-finger 1.15s steps(1, end) both; }
.la-pointer-off:hover .la-pointer-off__fx-index, .la-pointer-off.la-on .la-pointer-off__fx-index { animation: la-pointer-off-index 1.15s steps(1, end) both; }
.la-pointer-off:hover .la-pointer-off__fx-mid, .la-pointer-off.la-on .la-pointer-off__fx-mid { animation: la-pointer-off-mid 1.15s steps(1, end) both; }
.la-pointer-off:hover .la-pointer-off__fx-br, .la-pointer-off.la-on .la-pointer-off__fx-br { animation: la-pointer-off-br 1.15s steps(1, end) both; }
.la-pointer-off:hover .la-pointer-off__fx-tap, .la-pointer-off.la-on .la-pointer-off__fx-tap { animation: la-pointer-off-tap 1.15s steps(1, end) both; }
.la-pointer-off:hover .la-pointer-off__fx-tip, .la-pointer-off.la-on .la-pointer-off__fx-tip { animation: la-pointer-off-tap 1.15s steps(1, end) both, la-pointer-off-press 1.15s both; }
.la-pointer-off:hover .la-pointer-off__fx-wave, .la-pointer-off.la-on .la-pointer-off__fx-wave { animation: la-pointer-off-wave 1.15s steps(1, end) both; }
.la-pointer-off:hover .la-pointer-off__slash, .la-pointer-off.la-on .la-pointer-off__slash { animation: la-pointer-off-slash 1.15s both; }
.la-pointer-off:hover .la-pointer-off__gate, .la-pointer-off.la-on .la-pointer-off__gate { animation: la-pointer-off-gate 1.15s steps(1, end) both; }
@keyframes la-pointer-off-jolt {
  0% { transform: none; }
  70% { transform: translate(1px, 1px); }
  80%, 100% { transform: none; }
}
@keyframes la-pointer-off-swing {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  27%, 30% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 100% { transform: none; }
}
@keyframes la-pointer-off-finger {
  0% { opacity: 1; }
  13.5% { opacity: 0; }
  60%, 100% { opacity: 1; }
}
@keyframes la-pointer-off-index {
  0% { opacity: 0; }
  12.4% { opacity: 1; }
  13.5% { opacity: 0; }
  60% { opacity: 1; }
  66.8%, 100% { opacity: 0; }
}
@keyframes la-pointer-off-mid {
  0% { opacity: 0; }
  10.7% { opacity: 1; }
  68.8%, 100% { opacity: 0; }
}
@keyframes la-pointer-off-br {
  0% { opacity: 0; }
  6.6% { opacity: 1; }
  69.9%, 100% { opacity: 0; }
}
@keyframes la-pointer-off-tap {
  0% { opacity: 0; }
  13.5% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@keyframes la-pointer-off-press {
  0%, 31% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 49% { transform: translateY(4.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  59.5%, 100% { transform: none; }
}
@keyframes la-pointer-off-wave {
  0% { opacity: 0; }
  38% { opacity: 1; }
  52%, 100% { opacity: 0; }
}
@keyframes la-pointer-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  13%, 61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-pointer-off-gate {
  0% { opacity: 1; }
  12.6% { opacity: 0; }
  63%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-pointer-off .la-pointer-off__sign, .la-pointer-off .la-pointer-off__hand, .la-pointer-off .la-pointer-off__finger, .la-pointer-off .la-pointer-off__fx-index, .la-pointer-off .la-pointer-off__fx-mid, .la-pointer-off .la-pointer-off__fx-br, .la-pointer-off .la-pointer-off__fx-tap, .la-pointer-off .la-pointer-off__fx-tip, .la-pointer-off .la-pointer-off__fx-wave, .la-pointer-off .la-pointer-off__slash, .la-pointer-off .la-pointer-off__gate { animation: none !important; } }
`

export function PointerOffIcon({ size = 24, animate, className, ...props }: PointerOffIconProps) {
  const clip = `la-pointer-off-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-pointer-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clip}>
          <rect x="0" y="0" width="24" height="9.5" />
        </clipPath>
      </defs>
      <g className="la-pointer-off__sign">
        <g className="la-pointer-off__hand">
          <g className="la-pointer-off__finger">
            <path d="M10 4.5V4a2 2 0 0 0-2.41-1.957" />
            <path d="M6 6v8" />
          </g>
          <path d="M13.9 8.4a2 2 0 0 0-1.26-1.295" />
          <path d="M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158" />
          <path d="m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343" />
          <path className="la-pointer-off__fx-index" d="M7.59 2.043A2 2 0 0 0 6 4v2M10 4.5v5" />
          <path className="la-pointer-off__fx-mid" d="M12.64 7.105A2 2 0 0 0 10 9v1M13.9 8.4A2 2 0 0 1 14 9v1M14 10a2 2 0 0 1 .37-1.158" />
          <path className="la-pointer-off__fx-br" d="M21.7 16.2a8 8 0 0 1-2.043 3.457" />
          <g>
            <path className="la-pointer-off__fx-tap" d="M6 9.5V14" />
            <g clipPath={`url(#${clip})`}>
              <path className="la-pointer-off__fx-tip" d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v5.5" />
            </g>
            <path className="la-pointer-off__fx-tap" d="M10 9.5v.01" />
          </g>
        </g>
        <path className="la-pointer-off__fx-wave" d="M3.4 4.65A6 6 0 0 1 10.8 3.2" />
        <g className="la-pointer-off__gate">
          <path className="la-pointer-off__slash" pathLength={1} d="m2 2 20 20" />
        </g>
      </g>
    </svg>
  )
}

export default PointerOffIcon
