import { useId, type SVGProps } from 'react'

export interface BadgeOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Revoked: the slash is pulled back and the badge closes up whole (two arcs fill the cuts as the tip passes them);
// its rim floods inward until it is a solid seal, as on badge; then the slash strikes back across it, cutting the
// seal in two, and the ink drains away from the cut until only the cut-up outline is left.
const css = `
.la-badge-off .la-badge-off__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-off .la-badge-off__fx-ink, .la-badge-off .la-badge-off__fx-cut { opacity: 0; }
.la-badge-off .la-badge-off__fx-gap-tl, .la-badge-off .la-badge-off__fx-gap-br { opacity: 0; }
.la-badge-off:hover .la-badge-off__slash, .la-badge-off.la-on .la-badge-off__slash { animation: la-badge-off-slash 1.3s both; }
.la-badge-off:hover .la-badge-off__fx-gap-br, .la-badge-off.la-on .la-badge-off__fx-gap-br { animation: la-badge-off-gap-br 1.3s both; }
.la-badge-off:hover .la-badge-off__fx-gap-tl, .la-badge-off.la-on .la-badge-off__fx-gap-tl { animation: la-badge-off-gap-tl 1.3s both; }
.la-badge-off:hover .la-badge-off__hole, .la-badge-off.la-on .la-badge-off__hole { animation: la-badge-off-hole 1.3s both; }
.la-badge-off:hover .la-badge-off__fx-ink, .la-badge-off.la-on .la-badge-off__fx-ink { animation: la-badge-off-ink 1.3s both; }
.la-badge-off:hover .la-badge-off__fx-cut, .la-badge-off.la-on .la-badge-off__fx-cut { animation: la-badge-off-cut 1.3s both; }
@keyframes la-badge-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  12.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-off-gap-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.9% { opacity: 1; animation-timing-function: steps(1, end); }
  51.68%, 100% { opacity: 0; }
}
@keyframes la-badge-off-gap-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.81% { opacity: 1; animation-timing-function: steps(1, end); }
  47.6%, 100% { opacity: 0; }
}
@keyframes la-badge-off-hole {
  0% { transform: none; animation-timing-function: linear; }
  14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  27% { transform: scale(0); animation-timing-function: steps(1, end); }
  84%, 100% { transform: none; }
}
@keyframes la-badge-off-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; }
}
@keyframes la-badge-off-cut {
  0% { opacity: 0; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 1; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  58% { opacity: 1; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  83.9% { opacity: 1; stroke-width: 23; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-off .la-badge-off__slash, .la-badge-off .la-badge-off__fx-gap-br, .la-badge-off .la-badge-off__fx-gap-tl, .la-badge-off .la-badge-off__hole, .la-badge-off .la-badge-off__fx-ink, .la-badge-off .la-badge-off__fx-cut { animation: none !important; } }
`

export function BadgeOffIcon({ size = 24, animate, className, ...props }: BadgeOffIconProps) {
  const id = `la-badge-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-off__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
            <path className="la-badge-off__fx-cut" pathLength={1} d="m2 2 20 20" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-off__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
      <path d="M19.074 19.074a4 4 0 0 1-3.694 1.076 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76 4 4 0 0 1 1.076-3.694" />
      <path d="M9.008 3.35a4 4 0 0 1 6.362.5 4 4 0 0 1 4.78 4.78 4 4 0 0 1 .5 6.362" />
      <path className="la-badge-off__fx-gap-tl" d="M4.926 4.926A4 4 0 0 1 8.63 3.85 4 4 0 0 1 9.008 3.35" />
      <path className="la-badge-off__fx-gap-br" d="M20.65 14.992A4 4 0 0 1 20.15 15.37 4 4 0 0 1 19.074 19.074" />
      <path className="la-badge-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default BadgeOffIcon
