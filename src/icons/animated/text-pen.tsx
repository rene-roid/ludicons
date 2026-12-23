import { useId, type SVGProps } from 'react'

export interface TextPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rewriting the last line: the pen drags its tip back along it, taking the ink off, then writes it out again in three
// small strokes and goes back to its place.
const css = `
.la-text-pen .la-text-pen__pen { transform-box: view-box; transform-origin: 12px 20.8px; }
.la-text-pen:hover .la-text-pen__pen, .la-text-pen.la-on .la-text-pen__pen { animation: la-text-pen-pen 1.1s both; }
.la-text-pen:hover .la-text-pen__ink, .la-text-pen.la-on .la-text-pen__ink { animation: la-text-pen-ink 1.1s both; }
@keyframes la-text-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { transform: translate(-2.5px, -1.9px) rotate(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 36% { transform: translate(-8.6px, -1.9px) rotate(0deg); animation-timing-function: linear; }
  38.5% { transform: translate(-8.167px, -2.678px) rotate(3.536deg); animation-timing-function: linear; }
  41% { transform: translate(-7.733px, -3px) rotate(5deg); animation-timing-function: linear; }
  43.5% { transform: translate(-7.3px, -2.678px) rotate(3.536deg); animation-timing-function: linear; }
  46% { transform: translate(-6.867px, -1.9px) rotate(0deg); animation-timing-function: linear; }
  48.5% { transform: translate(-6.433px, -2.678px) rotate(-3.536deg); animation-timing-function: linear; }
  51% { transform: translate(-6px, -3px) rotate(-5deg); animation-timing-function: linear; }
  53.5% { transform: translate(-5.567px, -2.678px) rotate(-3.536deg); animation-timing-function: linear; }
  56% { transform: translate(-5.133px, -1.9px) rotate(0deg); animation-timing-function: linear; }
  58.5% { transform: translate(-4.7px, -2.678px) rotate(3.536deg); animation-timing-function: linear; }
  61% { transform: translate(-4.267px, -3px) rotate(5deg); animation-timing-function: linear; }
  63.5% { transform: translate(-3.833px, -2.678px) rotate(3.536deg); animation-timing-function: linear; }
  66% { transform: translate(-3.4px, -1.9px) rotate(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-text-pen-ink {
  0%, 6% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 36% { stroke-dasharray: .1 3; stroke-dashoffset: -.98; animation-timing-function: linear; }
  38.5% { stroke-dasharray: 0.18 3; stroke-dashoffset: -0.898; animation-timing-function: linear; }
  41% { stroke-dasharray: 0.26 3; stroke-dashoffset: -0.817; animation-timing-function: linear; }
  43.5% { stroke-dasharray: 0.34 3; stroke-dashoffset: -0.735; animation-timing-function: linear; }
  46% { stroke-dasharray: 0.42 3; stroke-dashoffset: -0.653; animation-timing-function: linear; }
  48.5% { stroke-dasharray: 0.5 3; stroke-dashoffset: -0.572; animation-timing-function: linear; }
  51% { stroke-dasharray: 0.58 3; stroke-dashoffset: -0.49; animation-timing-function: linear; }
  53.5% { stroke-dasharray: 0.66 3; stroke-dashoffset: -0.408; animation-timing-function: linear; }
  56% { stroke-dasharray: 0.74 3; stroke-dashoffset: -0.327; animation-timing-function: linear; }
  58.5% { stroke-dasharray: 0.82 3; stroke-dashoffset: -0.245; animation-timing-function: linear; }
  61% { stroke-dasharray: 0.9 3; stroke-dashoffset: -0.163; animation-timing-function: linear; }
  63.5% { stroke-dasharray: 0.98 3; stroke-dashoffset: -0.082; animation-timing-function: linear; }
  66% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  70%, 100% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-text-pen .la-text-pen__pen, .la-text-pen .la-text-pen__ink { animation: none !important; } }
`

export function TextPenIcon({ size = 24, animate, className, ...props }: TextPenIconProps) {
  const id = `la-text-pen-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-text-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-text-pen__pen" fill="#000" stroke="#000" strokeWidth={4.6} d="M21.377 14.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        </mask>
      </defs>
      <path d="M21 5H3" />
      <path mask={`url(#${id})`} d="M12 12H3" />
      <path className="la-text-pen__ink" pathLength={1} d="M8 19H3" />
      <path className="la-text-pen__pen" d="M21.377 14.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default TextPenIcon
