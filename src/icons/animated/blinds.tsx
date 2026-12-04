import type { SVGProps } from 'react'

export interface BlindsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulling the cord: the knob is yanked down and the slats ride up under the top rail, bunched tight (spacing 4 → 2.8,
// never touching), hold a beat; then the cord is let go, the knob slides back up swinging on its cord, and the slats
// drop back one after another from the bottom.
const css = `
.la-blinds .la-blinds__swing { transform-box: view-box; transform-origin: 4px 3px; }
.la-blinds .la-blinds__cord { transform-box: view-box; transform-origin: 4px 3px; }
.la-blinds:hover .la-blinds__swing, .la-blinds.la-on .la-blinds__swing { animation: la-blinds-swing 1.2s ease-in-out both; }
.la-blinds:hover .la-blinds__cord, .la-blinds.la-on .la-blinds__cord { animation: la-blinds-cord 1.2s both; }
.la-blinds:hover .la-blinds__knob, .la-blinds.la-on .la-blinds__knob { animation: la-blinds-knob 1.2s both; }
.la-blinds:hover .la-blinds__slat-1, .la-blinds.la-on .la-blinds__slat-1 { animation: la-blinds-slat-1 1.2s both; }
.la-blinds:hover .la-blinds__slat-2, .la-blinds.la-on .la-blinds__slat-2 { animation: la-blinds-slat-2 1.2s both; }
.la-blinds:hover .la-blinds__slat-3, .la-blinds.la-on .la-blinds__slat-3 { animation: la-blinds-slat-3 1.2s both; }
.la-blinds:hover .la-blinds__slat-4, .la-blinds.la-on .la-blinds__slat-4 { animation: la-blinds-slat-4 1.2s both; }
@keyframes la-blinds-knob {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 42% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-blinds-cord {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: scaleY(.957); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 42% { transform: scaleY(1.121); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-blinds-swing {
  0%, 8% { transform: none; }
  20%, 42% { transform: rotate(-3deg); }
  54% { transform: rotate(2.4deg); }
  66% { transform: rotate(-1.2deg); animation-timing-function: ease-out; }
  80%, 100% { transform: none; }
}
@keyframes la-blinds-slat-4 {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21%, 44% { transform: translateY(-4.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-blinds-slat-3 {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21%, 50% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 100% { transform: none; }
}
@keyframes la-blinds-slat-2 {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21%, 57% { transform: translateY(-2.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { transform: none; }
}
@keyframes la-blinds-slat-1 {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21%, 64% { transform: translateY(-1.1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-blinds .la-blinds__swing, .la-blinds .la-blinds__cord, .la-blinds .la-blinds__knob, .la-blinds .la-blinds__slat-1, .la-blinds .la-blinds__slat-2, .la-blinds .la-blinds__slat-3, .la-blinds .la-blinds__slat-4 { animation: none !important; } }
`

export function BlindsIcon({ size = 24, animate, className, ...props }: BlindsIconProps) {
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
      className={`la-blinds${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3h18" />
      <path className="la-blinds__slat-1" d="M20 7H8" />
      <path className="la-blinds__slat-2" d="M20 11H8" />
      <path className="la-blinds__slat-4" d="M10 19h10" />
      <path className="la-blinds__slat-3" d="M8 15h12" />
      <g className="la-blinds__swing">
        <path className="la-blinds__cord" d="M4 3v14" />
        <circle className="la-blinds__knob" cx="4" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default BlindsIcon
