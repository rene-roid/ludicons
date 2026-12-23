import type { SVGProps } from 'react'

export interface HeadphoneOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The music is cut: the slash pulls out, the headphones heal and play, a quaver jumps out of the left cup and a beamed
// pair out of the right one, both cups thump at full volume, and right then the slash strikes through: cups and notes
// are dead at once.
const css = `
.la-headphone-off .la-headphone-off__fx-cup-l { opacity: 0; transform-box: fill-box; transform-origin: 100% 0; }
.la-headphone-off .la-headphone-off__fx-cup-r { opacity: 0; transform-box: fill-box; transform-origin: 0 0; }
.la-headphone-off .la-headphone-off__fx-note-1, .la-headphone-off .la-headphone-off__fx-note-2 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-headphone-off .la-headphone-off__fx-whole { opacity: 0; }
.la-headphone-off:hover .la-headphone-off__all, .la-headphone-off.la-on .la-headphone-off__all { animation: la-headphone-off-all 1.2s both; }
.la-headphone-off:hover .la-headphone-off__slash, .la-headphone-off.la-on .la-headphone-off__slash { animation: la-headphone-off-slash 1.2s both; }
.la-headphone-off:hover .la-headphone-off__cut, .la-headphone-off.la-on .la-headphone-off__cut { animation: la-headphone-off-cut 1.2s both; }
.la-headphone-off:hover .la-headphone-off__fx-whole, .la-headphone-off.la-on .la-headphone-off__fx-whole { animation: la-headphone-off-whole 1.2s both; }
.la-headphone-off:hover .la-headphone-off__fx-cup-l, .la-headphone-off.la-on .la-headphone-off__fx-cup-l { animation: la-headphone-off-cup-l 1.2s both; }
.la-headphone-off:hover .la-headphone-off__fx-cup-r, .la-headphone-off.la-on .la-headphone-off__fx-cup-r { animation: la-headphone-off-cup-r 1.2s both; }
.la-headphone-off:hover .la-headphone-off__fx-note-1, .la-headphone-off.la-on .la-headphone-off__fx-note-1 { animation: la-headphone-off-note-1 1.2s both; }
.la-headphone-off:hover .la-headphone-off__fx-note-2, .la-headphone-off.la-on .la-headphone-off__fx-note-2 { animation: la-headphone-off-note-2 1.2s both; }
@keyframes la-headphone-off-all {
  0%, 58.5% { transform: none; animation-timing-function: steps(1, end); }
  60%, 67% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-headphone-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-headphone-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  58.5%, 100% { opacity: 1; }
}
@keyframes la-headphone-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  58.5%, 100% { opacity: 0; }
}
@keyframes la-headphone-off-cup-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: scale(1.152); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  25.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { opacity: 1; transform: scale(1.2); animation-timing-function: steps(1, end); }
  58.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-headphone-off-cup-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: scale(1.152); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  44.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { opacity: 1; transform: scale(1.2); animation-timing-function: steps(1, end); }
  58.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-headphone-off-note-1 {
  0% { opacity: 0; transform: translate(10px, 17px) scale(0.35); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: translate(10px, 17px) rotate(-30deg) scale(0.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; transform: translate(12px, 10.2px); animation-timing-function: linear; }
  29% { opacity: 1; transform: translate(12px, 10.2px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  33% { opacity: 0; transform: translate(12px, 8.7px) scale(0.6); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 8.7px) scale(0.6); }
}
@keyframes la-headphone-off-note-2 {
  0% { opacity: 0; transform: translate(14px, 17px) scale(0.35); animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: translate(14px, 17px) rotate(30deg) scale(0.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { opacity: 1; transform: translate(12px, 9.6px); animation-timing-function: steps(1, end); }
  58.5%, 100% { opacity: 0; transform: translate(12px, 9.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-headphone-off .la-headphone-off__all, .la-headphone-off .la-headphone-off__slash, .la-headphone-off .la-headphone-off__cut, .la-headphone-off .la-headphone-off__fx-whole, .la-headphone-off .la-headphone-off__fx-cup-l, .la-headphone-off .la-headphone-off__fx-cup-r, .la-headphone-off .la-headphone-off__fx-note-1, .la-headphone-off .la-headphone-off__fx-note-2 { animation: none !important; } }
`

export function HeadphoneOffIcon({ size = 24, animate, className, ...props }: HeadphoneOffIconProps) {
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
      className={`la-headphone-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-headphone-off__all">
        <g className="la-headphone-off__cut">
          <path d="M21 14h-1.343" />
          <path d="M9.128 3.47A9 9 0 0 1 21 12v3.343" />
          <path d="M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3" />
          <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364" />
        </g>
        {/* the uncut headphones, their solid cups on the beat and the notes, shown only while the slash is away */}
        <path className="la-headphone-off__fx-whole" d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
        <path className="la-headphone-off__fx-cup-l" fill="currentColor" d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path className="la-headphone-off__fx-cup-r" fill="currentColor" d="M21 14h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z" />
        <path className="la-headphone-off__fx-note-1" d="M-2.1 2.7a.95 .95 0 1 0 1.9 0a.95 .95 0 1 0-1.9 0M-.2 2.7V-3.4c.2 1.8 3 1.9 3 4.4" />
        <path className="la-headphone-off__fx-note-2" d="M-3.1 2.2a.9 .9 0 1 0 1.8 0a.9 .9 0 1 0-1.8 0M1.1 1.4a.9 .9 0 1 0 1.8 0a.9 .9 0 1 0-1.8 0M-1.3 2.2V-2.7l4.2-.8V1.4" />
        <path className="la-headphone-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default HeadphoneOffIcon
