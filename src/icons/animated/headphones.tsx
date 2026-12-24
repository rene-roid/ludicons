import type { SVGProps } from 'react'

export interface HeadphonesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Listening to music: the left cup fills and thumps and a quaver jumps out of it, the right cup thumps and a beamed
// pair takes its place, then both cups thump together, the notes hop on the beat and everything draws in again.
const css = `
.la-headphones .la-headphones__fx-cup-l { opacity: 0; transform-box: fill-box; transform-origin: 100% 0; }
.la-headphones .la-headphones__fx-cup-r { opacity: 0; transform-box: fill-box; transform-origin: 0 0; }
.la-headphones .la-headphones__fx-note-1, .la-headphones .la-headphones__fx-note-2 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-headphones:hover .la-headphones__fx-cup-l, .la-headphones.la-on .la-headphones__fx-cup-l { animation: la-headphones-cup-l 1.2s both; }
.la-headphones:hover .la-headphones__fx-cup-r, .la-headphones.la-on .la-headphones__fx-cup-r { animation: la-headphones-cup-r 1.2s both; }
.la-headphones:hover .la-headphones__fx-note-1, .la-headphones.la-on .la-headphones__fx-note-1 { animation: la-headphones-note-1 1.2s both; }
.la-headphones:hover .la-headphones__fx-note-2, .la-headphones.la-on .la-headphones__fx-note-2 { animation: la-headphones-note-2 1.2s both; }
@keyframes la-headphones-cup-l {
  0% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: scale(0); }
}
@keyframes la-headphones-cup-r {
  0% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: scale(0); }
}
@keyframes la-headphones-note-1 {
  0%, 7% { opacity: 1; transform: translate(10px, 17px) rotate(-30deg) scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 25% { opacity: 1; transform: translate(12px, 10.2px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  36%, 100% { opacity: 1; transform: translate(12px, 9px) scale(0); }
}
@keyframes la-headphones-note-2 {
  0%, 36% { opacity: 1; transform: translate(14px, 17px) rotate(30deg) scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  48%, 61% { opacity: 1; transform: translate(12px, 9.6px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  69% { opacity: 1; transform: translate(12px, 8.8px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  79% { opacity: 1; transform: translate(12px, 9.6px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  95%, 100% { opacity: 1; transform: translate(12px, 9px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-headphones .la-headphones__fx-cup-l, .la-headphones .la-headphones__fx-cup-r, .la-headphones .la-headphones__fx-note-1, .la-headphones .la-headphones__fx-note-2 { animation: none !important; } }
`

export function HeadphonesIcon({ size = 24, animate, className, ...props }: HeadphonesIconProps) {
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
      className={`la-headphones${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
      {/* solid cups that swell over the outlined ones on their beat, and the notes that jump out of them */}
      <path className="la-headphones__fx-cup-l" fill="currentColor" d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path className="la-headphones__fx-cup-r" fill="currentColor" d="M21 14h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z" />
      <path className="la-headphones__fx-note-1" d="M-2.1 2.7a.95 .95 0 1 0 1.9 0a.95 .95 0 1 0-1.9 0M-.2 2.7V-3.4c.2 1.8 3 1.9 3 4.4" />
      <path className="la-headphones__fx-note-2" d="M-3.1 2.2a.9 .9 0 1 0 1.8 0a.9 .9 0 1 0-1.8 0M1.1 1.4a.9 .9 0 1 0 1.8 0a.9 .9 0 1 0-1.8 0M-1.3 2.2V-2.7l4.2-.8V1.4" />
    </svg>
  )
}

export default HeadphonesIcon
