import type { SVGProps } from 'react'

export interface EarOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Deaf to it: the slash pulls out and the ear heals, it perks up at a sound wave flying in, but the slash strikes
// through before the sound gets inside and the ear snaps back, hearing nothing.
const css = `
.la-ear-off .la-ear-off__perk { transform-box: view-box; transform-origin: 9.5px 22px; }
.la-ear-off .la-ear-off__fx-whole, .la-ear-off .la-ear-off__fx-wave { opacity: 0; }
.la-ear-off:hover .la-ear-off__all, .la-ear-off.la-on .la-ear-off__all { animation: la-ear-off-jolt 1.1s both; }
.la-ear-off:hover .la-ear-off__slash, .la-ear-off.la-on .la-ear-off__slash { animation: la-ear-off-slash 1.1s both; }
.la-ear-off:hover .la-ear-off__cut, .la-ear-off.la-on .la-ear-off__cut { animation: la-ear-off-cut 1.1s steps(1, end) both; }
.la-ear-off:hover .la-ear-off__fx-whole, .la-ear-off.la-on .la-ear-off__fx-whole { animation: la-ear-off-whole 1.1s steps(1, end) both; }
.la-ear-off:hover .la-ear-off__perk, .la-ear-off.la-on .la-ear-off__perk { animation: la-ear-off-perk 1.1s both; }
.la-ear-off:hover .la-ear-off__fx-wave, .la-ear-off.la-on .la-ear-off__fx-wave { animation: la-ear-off-wave 1.1s both; }
@keyframes la-ear-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14%, 47% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  47.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  54%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-ear-off-cut {
  0% { opacity: 1; }
  10%, 51.9% { opacity: 0; }
  52%, 100% { opacity: 1; }
}
@keyframes la-ear-off-whole {
  0% { opacity: 0; }
  10%, 51.9% { opacity: 1; }
  52%, 100% { opacity: 0; }
}
@keyframes la-ear-off-jolt {
  0%, 52% { transform: none; animation-timing-function: steps(1, end); }
  54%, 63% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84%, 100% { transform: none; }
}

@keyframes la-ear-off-wave {
  0%, 20% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, .2, .8, .8); }
  52% { opacity: 1; transform: translateX(4.4px); animation-timing-function: steps(1, end); }
  52.1%, 100% { opacity: 0; transform: translateX(4.4px); }
}
@keyframes la-ear-off-perk {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 44% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ear-off .la-ear-off__all, .la-ear-off .la-ear-off__slash, .la-ear-off .la-ear-off__cut, .la-ear-off .la-ear-off__fx-whole, .la-ear-off .la-ear-off__perk, .la-ear-off .la-ear-off__fx-wave { animation: none !important; } }
`

export function EarOffIcon({ size = 24, animate, className, ...props }: EarOffIconProps) {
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
      className={`la-ear-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ear-off__all">
        <g className="la-ear-off__perk">
          <g className="la-ear-off__cut">
            <path d="M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46" />
            <path d="M6 8.5c0-.75.13-1.47.36-2.14" />
            <path d="M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76" />
            <path d="M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18" />
          </g>
          {/* the uncut ear, shown only while the slash is away */}
          <path className="la-ear-off__fx-whole" d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
          <path className="la-ear-off__fx-whole" d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
        </g>
        <line className="la-ear-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
      </g>
      <path className="la-ear-off__fx-wave" d="M1.8 11.2a4.2 4.2 0 0 1 0 4.4" />
    </svg>
  )
}

export default EarOffIcon
