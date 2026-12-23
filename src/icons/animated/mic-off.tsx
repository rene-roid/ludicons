import type { SVGProps } from 'react'

export interface MicOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the slash pulls out and the mic heals, sound waves run in from both sides and the level leaps up inside the
// capsule, then the slash strikes through: the waves are gone and the mic is empty at once.
const css = `
.la-mic-off .la-mic-off__fx-whole, .la-mic-off .la-mic-off__fx-level, .la-mic-off .la-mic-off__fx-in-1l, .la-mic-off .la-mic-off__fx-in-1r, .la-mic-off .la-mic-off__fx-in-2l, .la-mic-off .la-mic-off__fx-in-2r, .la-mic-off .la-mic-off__fx-in-3l, .la-mic-off .la-mic-off__fx-in-3r { opacity: 0; }
.la-mic-off:hover .la-mic-off__all, .la-mic-off.la-on .la-mic-off__all { animation: la-mic-off-all 1.15s both; }
.la-mic-off:hover .la-mic-off__slash, .la-mic-off.la-on .la-mic-off__slash { animation: la-mic-off-slash 1.15s both; }
.la-mic-off:hover .la-mic-off__cut, .la-mic-off.la-on .la-mic-off__cut { animation: la-mic-off-cut 1.15s both; }
.la-mic-off:hover .la-mic-off__fx-whole, .la-mic-off.la-on .la-mic-off__fx-whole { animation: la-mic-off-whole 1.15s both; }
.la-mic-off:hover .la-mic-off__fx-level, .la-mic-off.la-on .la-mic-off__fx-level { animation: la-mic-off-level 1.15s both; }
.la-mic-off:hover .la-mic-off__fx-in-1l, .la-mic-off.la-on .la-mic-off__fx-in-1l { animation: la-mic-off-in-1l 1.15s both; }
.la-mic-off:hover .la-mic-off__fx-in-1r, .la-mic-off.la-on .la-mic-off__fx-in-1r { animation: la-mic-off-in-1r 1.15s both; }
.la-mic-off:hover .la-mic-off__fx-in-2l, .la-mic-off.la-on .la-mic-off__fx-in-2l { animation: la-mic-off-in-2l 1.15s both; }
.la-mic-off:hover .la-mic-off__fx-in-2r, .la-mic-off.la-on .la-mic-off__fx-in-2r { animation: la-mic-off-in-2r 1.15s both; }
.la-mic-off:hover .la-mic-off__fx-in-3l, .la-mic-off.la-on .la-mic-off__fx-in-3l { animation: la-mic-off-in-3l 1.15s both; }
.la-mic-off:hover .la-mic-off__fx-in-3r, .la-mic-off.la-on .la-mic-off__fx-in-3r { animation: la-mic-off-in-3r 1.15s both; }
@keyframes la-mic-off-all {
  0%, 56.5% { transform: none; animation-timing-function: steps(1, end); }
  58%, 65% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-mic-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  58%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mic-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  56.5%, 100% { opacity: 1; }
}
@keyframes la-mic-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  56.5%, 100% { opacity: 0; }
}
@keyframes la-mic-off-level {
  0% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 0.01 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37% { opacity: 1; stroke-dasharray: 0.45 2; animation-timing-function: steps(1, end); }
  45% { opacity: 1; stroke-dasharray: 0.45 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  56.5%, 100% { opacity: 0; stroke-dasharray: .01 2; }
}
@keyframes la-mic-off-in-1l {
  0% { opacity: 0; transform: translate(-2.9px, 0px); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translate(-2.9px, 0px); animation-timing-function: linear; }
  31% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: steps(1, end); }
  31.1%, 100% { opacity: 0; transform: translate(1.6px, 0px); }
}
@keyframes la-mic-off-in-1r {
  0% { opacity: 0; transform: translate(2.9px, 0px); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translate(2.9px, 0px); animation-timing-function: linear; }
  31% { opacity: 1; transform: translate(-1.6px, 0px); animation-timing-function: steps(1, end); }
  31.1%, 100% { opacity: 0; transform: translate(-1.6px, 0px); }
}
@keyframes la-mic-off-in-2l {
  0% { opacity: 0; transform: translate(-2.9px, 0px); animation-timing-function: steps(1, end); }
  27% { opacity: 1; transform: translate(-2.9px, 0px); animation-timing-function: linear; }
  46% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: steps(1, end); }
  46.1%, 100% { opacity: 0; transform: translate(1.6px, 0px); }
}
@keyframes la-mic-off-in-2r {
  0% { opacity: 0; transform: translate(2.9px, 0px); animation-timing-function: steps(1, end); }
  27% { opacity: 1; transform: translate(2.9px, 0px); animation-timing-function: linear; }
  46% { opacity: 1; transform: translate(-1.6px, 0px); animation-timing-function: steps(1, end); }
  46.1%, 100% { opacity: 0; transform: translate(-1.6px, 0px); }
}
@keyframes la-mic-off-in-3l {
  0% { opacity: 0; transform: translate(-2.9px, 0px); animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: translate(-2.9px, 0px); animation-timing-function: linear; }
  56.5% { opacity: 1; transform: translate(0.3625px, 0px); animation-timing-function: steps(1, end); }
  56.6%, 100% { opacity: 0; transform: translate(0.3625px, 0px); }
}
@keyframes la-mic-off-in-3r {
  0% { opacity: 0; transform: translate(2.9px, 0px); animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: translate(2.9px, 0px); animation-timing-function: linear; }
  56.5% { opacity: 1; transform: translate(-0.3625px, 0px); animation-timing-function: steps(1, end); }
  56.6%, 100% { opacity: 0; transform: translate(-0.3625px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-mic-off .la-mic-off__all, .la-mic-off .la-mic-off__slash, .la-mic-off .la-mic-off__cut, .la-mic-off .la-mic-off__fx-whole, .la-mic-off .la-mic-off__fx-level, .la-mic-off .la-mic-off__fx-in-1l, .la-mic-off .la-mic-off__fx-in-1r, .la-mic-off .la-mic-off__fx-in-2l, .la-mic-off .la-mic-off__fx-in-2r, .la-mic-off .la-mic-off__fx-in-3l, .la-mic-off .la-mic-off__fx-in-3r { animation: none !important; } }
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
        <path className="la-mic-off__fx-in-1l" d="M3.6 1.6a5 5 0 0 1 0 5.4" />
        <path className="la-mic-off__fx-in-1r" d="M20.4 1.6a5 5 0 0 0 0 5.4" />
        <path className="la-mic-off__fx-in-2l" d="M3.6 1.6a5 5 0 0 1 0 5.4" />
        <path className="la-mic-off__fx-in-2r" d="M20.4 1.6a5 5 0 0 0 0 5.4" />
        <path className="la-mic-off__fx-in-3l" d="M3.6 1.6a5 5 0 0 1 0 5.4" />
        <path className="la-mic-off__fx-in-3r" d="M20.4 1.6a5 5 0 0 0 0 5.4" />
        <path className="la-mic-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MicOffIcon
