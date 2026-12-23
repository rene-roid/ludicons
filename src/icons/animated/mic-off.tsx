import type { SVGProps } from 'react'

export interface MicOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the slash pulls out and the mic heals, it tips toward the speaker and the level climbs up inside the capsule,
// then the slash strikes through, the level drops out at once and the mic stands dead.
const css = `
.la-mic-off .la-mic-off__tip { transform-box: view-box; transform-origin: 12px 22px; }
.la-mic-off .la-mic-off__fx-whole, .la-mic-off .la-mic-off__fx-level { opacity: 0; }
.la-mic-off:hover .la-mic-off__all, .la-mic-off.la-on .la-mic-off__all { animation: la-mic-off-jolt 1.1s both; }
.la-mic-off:hover .la-mic-off__slash, .la-mic-off.la-on .la-mic-off__slash { animation: la-mic-off-slash 1.1s both; }
.la-mic-off:hover .la-mic-off__cut, .la-mic-off.la-on .la-mic-off__cut { animation: la-mic-off-cut 1.1s steps(1, end) both; }
.la-mic-off:hover .la-mic-off__fx-whole, .la-mic-off.la-on .la-mic-off__fx-whole { animation: la-mic-off-whole 1.1s steps(1, end) both; }
.la-mic-off:hover .la-mic-off__tip, .la-mic-off.la-on .la-mic-off__tip { animation: la-mic-off-tip 1.1s both; }
.la-mic-off:hover .la-mic-off__fx-level, .la-mic-off.la-on .la-mic-off__fx-level { animation: la-mic-off-level 1.1s both; }
@keyframes la-mic-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14%, 47% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  47.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  54%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mic-off-cut {
  0% { opacity: 1; }
  10%, 51.9% { opacity: 0; }
  52%, 100% { opacity: 1; }
}
@keyframes la-mic-off-whole {
  0% { opacity: 0; }
  10%, 51.9% { opacity: 1; }
  52%, 100% { opacity: 0; }
}
@keyframes la-mic-off-jolt {
  0%, 52% { transform: none; animation-timing-function: steps(1, end); }
  54%, 63% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84%, 100% { transform: none; }
}

@keyframes la-mic-off-tip {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 45% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  52%, 100% { transform: none; }
}
@keyframes la-mic-off-level {
  0%, 20% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  20.1% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  38%, 51.9% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  52%, 100% { opacity: 0; stroke-dasharray: .01 2; }
}
@media (prefers-reduced-motion: reduce) { .la-mic-off .la-mic-off__all, .la-mic-off .la-mic-off__slash, .la-mic-off .la-mic-off__cut, .la-mic-off .la-mic-off__fx-whole, .la-mic-off .la-mic-off__tip, .la-mic-off .la-mic-off__fx-level { animation: none !important; } }
`

export function MicOffIcon({ size = 24, animate, className, ...props }: MicOffIconProps) {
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
      className={`la-mic-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mic-off__all">
        <g className="la-mic-off__tip">
          <path d="M12 19v3" />
          <g className="la-mic-off__cut">
            <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
            <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" />
            <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" />
            <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
          </g>
          {/* the uncut mic, shown only while the slash is away */}
          <path className="la-mic-off__fx-whole" d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <rect className="la-mic-off__fx-whole" x="9" y="2" width="6" height="13" rx="3" />
          <path className="la-mic-off__fx-level" pathLength={1} strokeWidth={5} d="M12 12V5" />
        </g>
        <path className="la-mic-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MicOffIcon
