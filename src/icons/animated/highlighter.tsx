import { useId, type SVGProps } from 'react'

export interface HighlighterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swipes a highlight: the marker is stood up on its chisel tip and swept across in one stroke, laying a thick band of ink
// behind it; the band sits a beat, then dries off from where it began as the marker swings back to its place.
// A mask riding with the marker keeps the ink clear of its outline.
const css = `
.la-highlighter .la-highlighter__pen { transform-box: view-box; transform-origin: 3px 20px; }
.la-highlighter .la-highlighter__fx-band { opacity: 0; }
.la-highlighter:hover .la-highlighter__pen, .la-highlighter.la-on .la-highlighter__pen { animation: la-highlighter-swipe 1.15s both; }
.la-highlighter:hover .la-highlighter__fx-band, .la-highlighter.la-on .la-highlighter__fx-band { animation: la-highlighter-band 1.15s both; }
@keyframes la-highlighter-swipe {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18%, 22% { transform: translate(1.5px, 0.9px) rotate(-32deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50%, 62% { transform: translate(13.2px, 1.3px) rotate(-52deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-highlighter-band {
  0%, 21.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50%, 62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-highlighter .la-highlighter__pen, .la-highlighter .la-highlighter__fx-band { animation: none !important; } }
`

export function HighlighterIcon({ size = 24, animate, className, ...props }: HighlighterIconProps) {
  const id = `la-highlighter-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-highlighter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-highlighter__pen" d="M9 11l-6 6v3h9l3-3L22 12 14 4z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        <path className="la-highlighter__fx-band" pathLength={1} strokeWidth={5} strokeLinecap="butt" d="M2.5 20H16.5" />
      </g>
      <g className="la-highlighter__pen">
        <path d="m9 11-6 6v3h9l3-3" />
        <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
      </g>
    </svg>
  )
}

export default HighlighterIcon
