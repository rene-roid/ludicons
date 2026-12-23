import type { SVGProps } from 'react'

export interface MidiPortIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It plays a tune: the five pins thump one after the other like keys, a quaver and then a beamed pair hop to them in
// the middle of the port, and all five strike the last chord together.
const css = `
.la-midi-port__pin-1 { transform-box: view-box; transform-origin: 6px 12px; }
.la-midi-port__pin-2 { transform-box: view-box; transform-origin: 8px 16px; }
.la-midi-port__pin-3 { transform-box: view-box; transform-origin: 12px 18px; }
.la-midi-port__pin-4 { transform-box: view-box; transform-origin: 16px 16px; }
.la-midi-port__pin-5 { transform-box: view-box; transform-origin: 18px 12px; }
.la-midi-port .la-midi-port__fx-note-a, .la-midi-port .la-midi-port__fx-note-b { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-midi-port:hover .la-midi-port__pin-1, .la-midi-port.la-on .la-midi-port__pin-1 { animation: la-midi-port-pin-1 1.2s both; }
.la-midi-port:hover .la-midi-port__pin-2, .la-midi-port.la-on .la-midi-port__pin-2 { animation: la-midi-port-pin-2 1.2s both; }
.la-midi-port:hover .la-midi-port__pin-3, .la-midi-port.la-on .la-midi-port__pin-3 { animation: la-midi-port-pin-3 1.2s both; }
.la-midi-port:hover .la-midi-port__pin-4, .la-midi-port.la-on .la-midi-port__pin-4 { animation: la-midi-port-pin-4 1.2s both; }
.la-midi-port:hover .la-midi-port__pin-5, .la-midi-port.la-on .la-midi-port__pin-5 { animation: la-midi-port-pin-5 1.2s both; }
.la-midi-port:hover .la-midi-port__fx-note-a, .la-midi-port.la-on .la-midi-port__fx-note-a { animation: la-midi-port-note-a 1.2s both; }
.la-midi-port:hover .la-midi-port__fx-note-b, .la-midi-port.la-on .la-midi-port__fx-note-b { animation: la-midi-port-note-b 1.2s both; }
@keyframes la-midi-port-pin-1 {
  0%, 4% { transform: none; animation-timing-function: steps(1, end); }
  5% { transform: scale(1.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: scale(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: scale(1.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-midi-port-pin-2 {
  0%, 15% { transform: none; animation-timing-function: steps(1, end); }
  16% { transform: scale(1.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: scale(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: scale(1.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-midi-port-pin-3 {
  0%, 26% { transform: none; animation-timing-function: steps(1, end); }
  27% { transform: scale(1.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: scale(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: scale(1.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-midi-port-pin-4 {
  0%, 37% { transform: none; animation-timing-function: steps(1, end); }
  38% { transform: scale(1.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: scale(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: scale(1.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-midi-port-pin-5 {
  0%, 48% { transform: none; animation-timing-function: steps(1, end); }
  49% { transform: scale(1.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: scale(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: scale(1.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-midi-port-note-a {
  0% { opacity: 0; transform: translate(12px, 13.5px) scale(.5); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translate(12px, 13.5px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { opacity: 1; transform: translate(12px, 11.4px); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(12px, 12.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23% { opacity: 1; transform: translate(12px, 11.4px); animation-timing-function: steps(1, end); }
  27%, 100% { opacity: 0; transform: translate(12px, 11.4px); }
}
@keyframes la-midi-port-note-b {
  0% { opacity: 0; transform: translate(12px, 12.4px); animation-timing-function: steps(1, end); }
  27% { opacity: 1; transform: translate(12px, 12.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { opacity: 1; transform: translate(12px, 11.4px); animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: translate(12px, 12.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { opacity: 1; transform: translate(12px, 11.4px); animation-timing-function: steps(1, end); }
  49% { opacity: 1; transform: translate(12px, 12.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; transform: translate(12px, 11.4px); animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: translate(12px, 12.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 82% { opacity: 1; transform: translate(12px, 11.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { opacity: 0; transform: translate(12px, 11.4px) scale(.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 11.4px) scale(.5); }
}
@media (prefers-reduced-motion: reduce) { .la-midi-port .la-midi-port__pin-1, .la-midi-port .la-midi-port__pin-2, .la-midi-port .la-midi-port__pin-3, .la-midi-port .la-midi-port__pin-4, .la-midi-port .la-midi-port__pin-5, .la-midi-port .la-midi-port__fx-note-a, .la-midi-port .la-midi-port__fx-note-b { animation: none !important; } }
`

export function MidiPortIcon({ size = 24, animate, className, ...props }: MidiPortIconProps) {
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
      className={`la-midi-port${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-midi-port__pin-3" d="M12 18h.01" />
      <path d="M15 2.458V5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V2.458" />
      <path className="la-midi-port__pin-4" d="M16 16h.01" />
      <path className="la-midi-port__pin-5" d="M18 12h.01" />
      <path className="la-midi-port__pin-1" d="M6 12h.01" />
      <path className="la-midi-port__pin-2" d="M8 16h.01" />
      <circle cx="12" cy="12" r="10" />
      {/* the notes it plays */}
      <path className="la-midi-port__fx-note-a" strokeWidth={1.8} d="M-1.7 1.9a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M-.1 1.9V-2.6c.2 1.4 2.3 1.4 2.3 3.2" />
      <path className="la-midi-port__fx-note-b" strokeWidth={1.8} d="M-2.9 1.9a.7.7 0 1 0 1.4 0a.7.7 0 1 0-1.4 0M1.1 1.3a.7.7 0 1 0 1.4 0a.7.7 0 1 0-1.4 0M-1.5 1.9V-2.1l4-.6V1.3" />
    </svg>
  )
}

export default MidiPortIcon
