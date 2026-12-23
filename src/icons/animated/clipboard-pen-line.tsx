import { useId, type SVGProps } from 'react'

export interface ClipboardPenLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed on the dotted line: the pen goes up and signs with one tall and one small wave, hops back to the short
// line at the foot of the board and underlines the name with one stroke, ending almost where it lives. Then the
// ink runs off.
const css = `
.la-clipboard-pen-line { overflow: visible; }
.la-clipboard-pen-line .la-clipboard-pen-line__pen { transform-box: view-box; transform-origin: 13.1px 17.8px; }
.la-clipboard-pen-line .la-clipboard-pen-line__fx-halo { opacity: 0; }
.la-clipboard-pen-line .la-clipboard-pen-line__fx-ink1 { opacity: 0; }
.la-clipboard-pen-line .la-clipboard-pen-line__fx-ink2 { opacity: 0; }
.la-clipboard-pen-line:hover .la-clipboard-pen-line__pen, .la-clipboard-pen-line.la-on .la-clipboard-pen-line__pen { animation: la-clipboard-pen-line-pen 1.35s both; }
.la-clipboard-pen-line:hover .la-clipboard-pen-line__fx-ink1, .la-clipboard-pen-line.la-on .la-clipboard-pen-line__fx-ink1 { animation: la-clipboard-pen-line-ink1 1.35s both; }
.la-clipboard-pen-line:hover .la-clipboard-pen-line__fx-ink2, .la-clipboard-pen-line.la-on .la-clipboard-pen-line__fx-ink2 { animation: la-clipboard-pen-line-ink2 1.35s both; }
.la-clipboard-pen-line:hover .la-clipboard-pen-line__fx-halo, .la-clipboard-pen-line.la-on .la-clipboard-pen-line__fx-halo { animation: la-clipboard-pen-line-halo 1.35s both; }
@keyframes la-clipboard-pen-line-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15% { transform: translate(-6.1px, -3.8px) rotate(34deg); animation-timing-function: linear; }
  17% { transform: translate(-5.48px, -5.11px) rotate(31.52deg); animation-timing-function: linear; }
  19% { transform: translate(-5.06px, -6.32px) rotate(29.84deg); animation-timing-function: linear; }
  21% { transform: translate(-4.61px, -7.57px) rotate(28.02deg); animation-timing-function: linear; }
  23% { transform: translate(-3.89px, -8.67px) rotate(25.16deg); animation-timing-function: linear; }
  25% { transform: translate(-2.85px, -8.23px) rotate(20.99deg); animation-timing-function: linear; }
  27% { transform: translate(-2.45px, -6.86px) rotate(19.41deg); animation-timing-function: linear; }
  29% { transform: translate(-2.22px, -5.64px) rotate(18.5deg); animation-timing-function: linear; }
  31% { transform: translate(-1.9px, -4.26px) rotate(17.22deg); animation-timing-function: linear; }
  33% { transform: translate(-1.17px, -3.3px) rotate(14.27deg); animation-timing-function: linear; }
  35% { transform: translate(-0.28px, -4.19px) rotate(10.71deg); animation-timing-function: linear; }
  37% { transform: translate(0.22px, -5.42px) rotate(8.74deg); animation-timing-function: linear; }
  39% { transform: translate(1.25px, -5.88px) rotate(4.59deg); animation-timing-function: linear; }
  41% { transform: translate(2.02px, -4.75px) rotate(1.51deg); animation-timing-function: linear; }
  43% { transform: translate(3.1px, -4.2px) rotate(-2.8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: translate(-4.1px, 0.2px) rotate(26deg); animation-timing-function: linear; }
  60%, 66% { transform: translate(2.4px, 0.2px) rotate(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-clipboard-pen-line-ink1 {
  0%, 14.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: linear; }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: linear; }
  19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: linear; }
  21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.83; animation-timing-function: linear; }
  23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: linear; }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.67; animation-timing-function: linear; }
  27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: linear; }
  29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.53; animation-timing-function: linear; }
  31% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.45; animation-timing-function: linear; }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.37; animation-timing-function: linear; }
  35% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.3; animation-timing-function: linear; }
  37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.23; animation-timing-function: linear; }
  39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.15; animation-timing-function: linear; }
  41% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.07; animation-timing-function: linear; }
  43%, 70% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-pen-line-ink2 {
  0%, 49.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: linear; }
  60%, 74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-pen-line-halo {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-pen-line .la-clipboard-pen-line__pen, .la-clipboard-pen-line .la-clipboard-pen-line__fx-ink1, .la-clipboard-pen-line .la-clipboard-pen-line__fx-ink2, .la-clipboard-pen-line .la-clipboard-pen-line__fx-halo { animation: none !important; } }
`

export function ClipboardPenLineIcon({ size = 24, animate, className, ...props }: ClipboardPenLineIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-clipboard-pen-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clipboard-pen-line-under-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <g className="la-clipboard-pen-line__fx-halo">
            <path className="la-clipboard-pen-line__pen" d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" fill="#000" stroke="#000" strokeWidth={4.4} />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-clipboard-pen-line-under-${id})`}>
        <rect width="8" height="4" x="8" y="2" rx="1" />
        <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5" />
        <path d="M16 4h2a2 2 0 0 1 1.73 1" />
        <path d="M8 18h1" />
      </g>
      <path className="la-clipboard-pen-line__fx-ink1" pathLength={1} d="M7 14C8 12.5 8.4 9 9.6 9C11 9 10.6 14.5 12 14.5C13 14.5 13 11.8 14 11.8C14.9 11.8 14.9 13.8 16.2 13.6" />
      <path className="la-clipboard-pen-line__fx-ink2" pathLength={1} d="M9 18C11.166666666666666 18 13.333333333333334 18 15.5 18" />
      <path className="la-clipboard-pen-line__pen" d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default ClipboardPenLineIcon
