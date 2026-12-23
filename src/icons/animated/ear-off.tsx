import type { SVGProps } from 'react'

export interface EarOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Deaf to it: the slash pulls out and the ear heals, a note floats up and heads for the opening, but the slash strikes
// through first, and the note bounces off and drops like a stone.
const css = `
.la-ear-off { overflow: visible; }
.la-ear-off .la-ear-off__fx-note { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-ear-off .la-ear-off__fx-whole { opacity: 0; }
.la-ear-off:hover .la-ear-off__all, .la-ear-off.la-on .la-ear-off__all { animation: la-ear-off-all 1.15s both; }
.la-ear-off:hover .la-ear-off__slash, .la-ear-off.la-on .la-ear-off__slash { animation: la-ear-off-slash 1.15s both; }
.la-ear-off:hover .la-ear-off__cut, .la-ear-off.la-on .la-ear-off__cut { animation: la-ear-off-cut 1.15s both; }
.la-ear-off:hover .la-ear-off__fx-whole, .la-ear-off.la-on .la-ear-off__fx-whole { animation: la-ear-off-whole 1.15s both; }
.la-ear-off:hover .la-ear-off__fx-note, .la-ear-off.la-on .la-ear-off__fx-note { animation: la-ear-off-note 1.15s both; }
@keyframes la-ear-off-all {
  0%, 46.5% { transform: none; animation-timing-function: steps(1, end); }
  48%, 55% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-ear-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  48%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-ear-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  46.5%, 100% { opacity: 1; }
}
@keyframes la-ear-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  46.5%, 100% { opacity: 0; }
}
@keyframes la-ear-off-note {
  0% { opacity: 0; transform: translate(-5px, 15px) scale(0.4); animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: translate(-5px, 15px) rotate(-20deg) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: translate(-1.6px, 11.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34% { opacity: 1; transform: translate(-2.4px, 12.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47% { opacity: 1; transform: translate(1px, 12.6px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  58% { opacity: 1; transform: translate(-3.5px, 10px) rotate(-50deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: translate(-5px, 22px) rotate(-110deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-5px, 22px) rotate(-110deg); }
}
@media (prefers-reduced-motion: reduce) { .la-ear-off .la-ear-off__all, .la-ear-off .la-ear-off__slash, .la-ear-off .la-ear-off__cut, .la-ear-off .la-ear-off__fx-whole, .la-ear-off .la-ear-off__fx-note { animation: none !important; } }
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
        <g className="la-ear-off__cut">
          <path d="M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46" />
          <path d="M6 8.5c0-.75.13-1.47.36-2.14" />
          <path d="M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76" />
          <path d="M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18" />
        </g>
        {/* the uncut ear, shown only while the slash is away */}
        <path className="la-ear-off__fx-whole" d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
        <path className="la-ear-off__fx-whole" d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
        <line className="la-ear-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
      </g>
      <path className="la-ear-off__fx-note" d="M-2.1 2.7a.95 .95 0 1 0 1.9 0a.95 .95 0 1 0-1.9 0M-.2 2.7V-3.4c.2 1.8 3 1.9 3 4.4" />
    </svg>
  )
}

export default EarOffIcon
