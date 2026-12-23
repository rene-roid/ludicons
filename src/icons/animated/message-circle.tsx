import type { SVGProps } from 'react'

export interface MessageCircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A message arrives: the bubble is drawn back down into the tip of its tail, leaning over, then pops up out of it to full
// size, tipping forward, hangs there a beat and eases upright.
// Everything scales and turns about the tail's tip, where the voice comes from, so the tail stays planted.
const css = `
.la-message-circle .la-message-circle__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle:hover .la-message-circle__bubble, .la-message-circle.la-on .la-message-circle__bubble { animation: la-message-circle-pop 0.9s both; }
@keyframes la-message-circle-pop {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  26%, 30% { transform: scale(.5) rotate(-8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 56% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle .la-message-circle__bubble { animation: none !important; } }
`

export function MessageCircleIcon({ size = 24, animate, className, ...props }: MessageCircleIconProps) {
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
      className={`la-message-circle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      </g>
    </svg>
  )
}

export default MessageCircleIcon
