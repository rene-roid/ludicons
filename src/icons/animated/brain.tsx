import type { SVGProps } from 'react'

export interface BrainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brainpower: the brain clenches, squeezing in toward its middle (line weight held) and trembling with the
// effort, until sparks of thought crackle out of its top corners (two flickers); then it lets go and eases back.
const css = `
.la-brain__clench { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain__fx-zap-l, .la-brain__fx-zap-r { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-brain__fx-zap-l { --x: .5px; --y: .5px; }
.la-brain__fx-zap-r { --x: -.5px; --y: .5px; }
.la-brain:hover .la-brain__clench, .la-brain.la-on .la-brain__clench { animation: la-brain-clench 1.2s both; }
.la-brain:hover .la-brain__shiver, .la-brain.la-on .la-brain__shiver { animation: la-brain-shiver 1.2s linear both; }
.la-brain:hover .la-brain__fx-zap-l, .la-brain.la-on .la-brain__fx-zap-l { animation: la-brain-zap 1.2s steps(1, end) both; }
.la-brain:hover .la-brain__fx-zap-r, .la-brain.la-on .la-brain__fx-zap-r { animation: la-brain-zap 1.2s .03s steps(1, end) both; }
@keyframes la-brain-clench {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22%, 50% { transform: scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  76%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-brain-shiver {
  0%, 14% { transform: none; }
  17%, 23%, 29%, 35%, 41% { transform: translateX(.45px); }
  20%, 26%, 32%, 38%, 44% { transform: translateX(-.45px); }
  47%, 100% { transform: none; }
}
@keyframes la-brain-zap {
  0%, 30% { opacity: 0; transform: translate(var(--x), var(--y)) scale(.6); }
  30.5% { opacity: 1; transform: none; }
  36% { opacity: 0; transform: none; }
  40% { opacity: 1; transform: translate(var(--x), var(--y)) scale(.85); }
  47% { opacity: 1; transform: none; }
  52%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brain .la-brain__clench, .la-brain .la-brain__shiver, .la-brain .la-brain__fx-zap-l, .la-brain .la-brain__fx-zap-r { animation: none !important; } }
`

export function BrainIcon({ size = 24, animate, className, ...props }: BrainIconProps) {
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
      className={`la-brain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brain__clench">
        <g className="la-brain__shiver">
          <path d="M12 18V5" />
          <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
          <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
          <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
          <path d="M18 18a4 4 0 0 0 2-7.465" />
          <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
          <path d="M6 18a4 4 0 0 1-2-7.465" />
          <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
        </g>
      </g>
      {/* sparks of thought crackling out of the top corners */}
      <path className="la-brain__fx-zap-l" strokeWidth={1.5} d="M4.4 5.4 2.4 4.1l2.2-.9-2.6-1.8" />
      <path className="la-brain__fx-zap-r" strokeWidth={1.5} d="m19.6 5.4 2-1.3-2.2-.9 2.6-1.8" />
    </svg>
  )
}

export default BrainIcon
