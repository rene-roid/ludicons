import { type SVGProps, useId } from 'react'

export interface GpuIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Under load: the slot connector powers up solid, blades unfold around the two hubs and spin in opposite directions,
// then slow down and fold back into the hubs as the power drains away.
const css = `
.la-gpu .la-gpu__fx-power { transform-box: view-box; transform-origin: 10.5px 17px; transform: scale(0); }
.la-gpu .la-gpu__fx-fan-l { transform-box: view-box; transform-origin: 8px 11px; transform: scale(0); }
.la-gpu .la-gpu__fx-fan-r { transform-box: view-box; transform-origin: 16px 11px; transform: scale(0); }
.la-gpu:hover .la-gpu__fx-power, .la-gpu.la-on .la-gpu__fx-power { animation: la-gpu-power 1s both; }
.la-gpu:hover .la-gpu__fx-fan-l, .la-gpu.la-on .la-gpu__fx-fan-l { animation: la-gpu-fan-l 1s both; }
.la-gpu:hover .la-gpu__fx-fan-r, .la-gpu.la-on .la-gpu__fx-fan-r { animation: la-gpu-fan-r 1s both; }
@keyframes la-gpu-power {
  0% { transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: scaleY(0); }
}
@keyframes la-gpu-fan-l {
  0%, 6% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .6, .6); }
  27% { transform: rotate(120deg); animation-timing-function: linear; }
  62% { transform: rotate(480deg); animation-timing-function: cubic-bezier(.4, .5, .6, 1); }
  96%, 100% { transform: rotate(640deg) scale(0); }
}
@keyframes la-gpu-fan-r {
  0%, 6% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .6, .6); }
  27% { transform: rotate(-120deg); animation-timing-function: linear; }
  62% { transform: rotate(-480deg); animation-timing-function: cubic-bezier(.4, .5, .6, 1); }
  96%, 100% { transform: rotate(-640deg) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-gpu .la-gpu__fx-power, .la-gpu .la-gpu__fx-fan-l, .la-gpu .la-gpu__fx-fan-r { animation: none !important; } }
`

export function GpuIcon({ size = 24, animate, className, ...props }: GpuIconProps) {
  const id = `la-gpu-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-gpu${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hubs`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="8" cy="11" r="1" fill="#000" stroke="none" />
          <circle cx="16" cy="11" r="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2" />
      <path d="M2 21V3" />
      <path d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />
      <circle cx="16" cy="11" r="2" />
      <circle cx="8" cy="11" r="2" />
      <rect className="la-gpu__fx-power" x="7" y="17" width="7" height="4" fill="currentColor" stroke="none" />
      <g mask={`url(#${id}-hubs)`} fill="currentColor" stroke="none">
        <path className="la-gpu__fx-fan-l" d="M8.00 11.00C5.40 10.40 5.00 7.40 7.10 6.80C9.40 6.30 10.20 8.80 8.00 11.00zM8.00 11.00C9.82 9.05 12.62 10.20 12.09 12.32C11.37 14.56 8.81 14.01 8.00 11.00zM8.00 11.00C8.78 13.55 6.38 15.40 4.81 13.88C3.23 12.14 4.99 10.19 8.00 11.00z" />
        <path className="la-gpu__fx-fan-r" d="M16.00 11.00C13.40 10.40 13.00 7.40 15.10 6.80C17.40 6.30 18.20 8.80 16.00 11.00zM16.00 11.00C17.82 9.05 20.62 10.20 20.09 12.32C19.37 14.56 16.81 14.01 16.00 11.00zM16.00 11.00C16.78 13.55 14.38 15.40 12.81 13.88C11.23 12.14 12.99 10.19 16.00 11.00z" />
      </g>
    </svg>
  )
}

export default GpuIcon
