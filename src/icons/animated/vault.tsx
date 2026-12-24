import { type SVGProps, useId } from 'react'

export interface VaultIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cracked: the big wheel is spun half a turn, the bolts give and the heavy door swings open on its left hinge;
// inside, a stack of gold bars gleams. Then the door is pushed shut and the wheel is spun back.
const css = `
.la-vault .la-vault__wheel { transform-box: view-box; transform-origin: 12px 12px; }
.la-vault .la-vault__swing { transform-box: view-box; transform-origin: 3px 12px; }
.la-vault .la-vault__fx-ajar { opacity: 0; }
.la-vault .la-vault__fx-heavy { opacity: 0; }
.la-vault .la-vault__fx-inside { opacity: 0; }
.la-vault .la-vault__fx-gleam { opacity: 0; transform-box: view-box; transform-origin: 17.4px 7.4px; }
.la-vault:hover .la-vault__wheel, .la-vault.la-on .la-vault__wheel { animation: la-vault-wheel 1.25s both; }
.la-vault:hover .la-vault__swing, .la-vault.la-on .la-vault__swing { animation: la-vault-swing 1.25s both; }
.la-vault:hover .la-vault__fx-ajar-door, .la-vault.la-on .la-vault__fx-ajar-door { animation: la-vault-door 1.25s both; }
.la-vault:hover .la-vault__fx-heavy-slab, .la-vault.la-on .la-vault__fx-heavy-slab { animation: la-vault-door 1.25s both; }
.la-vault:hover .la-vault__fx-ajar, .la-vault.la-on .la-vault__fx-ajar { animation: la-vault-ajar-show 1.25s both; }
.la-vault:hover .la-vault__fx-heavy, .la-vault.la-on .la-vault__fx-heavy { animation: la-vault-heavy-show 1.25s both; }
.la-vault:hover .la-vault__fx-inside, .la-vault.la-on .la-vault__fx-inside { animation: la-vault-inside-show 1.25s both; }
.la-vault:hover .la-vault__near, .la-vault.la-on .la-vault__near { animation: la-vault-near-hide 1.25s both; }
.la-vault:hover .la-vault__fx-gleam, .la-vault.la-on .la-vault__fx-gleam { animation: la-vault-gleam 1.25s both; }
@keyframes la-vault-wheel {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  23.2% { transform: rotate(180deg); animation-timing-function: linear; }
  80% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.4% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  99.2%, 100% { transform: none; }
}
@keyframes la-vault-swing {
  0% { transform: none; animation-timing-function: linear; }
  23.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { transform: scaleX(0.2); animation-timing-function: linear; }
  68.8% { transform: scaleX(0.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-vault-door {
  0% { d: path("M3 3L21 3L21 21L3 21Z"); animation-timing-function: linear; }
  23.2% { d: path("M3 3L21 3L21 21L3 21Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { d: path("M3 3L6.6 1.4L6.6 22.6L3 21Z"); animation-timing-function: linear; }
  68.8% { d: path("M3 3L6.6 1.4L6.6 22.6L3 21Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { d: path("M3 3L21 3L21 21L3 21Z"); }
}
@keyframes la-vault-ajar-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.2% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-vault-heavy-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.2% { opacity: 1; animation-timing-function: steps(1, end); }
  74.4%, 100% { opacity: 0; }
}
@keyframes la-vault-inside-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.28% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-vault-near-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29.2% { opacity: 0; animation-timing-function: steps(1, end); }
  74.4%, 100% { opacity: 1; }
}
@keyframes la-vault-gleam {
  0% { opacity: 0; transform: rotate(-45deg) scale(0.2); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: rotate(-45deg) scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  57.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.4% { opacity: 1; transform: rotate(45deg) scale(0.2); animation-timing-function: steps(1, end); }
  66.48%, 100% { opacity: 0; transform: rotate(45deg) scale(0.2); }
}
@media (prefers-reduced-motion: reduce) { .la-vault .la-vault__wheel, .la-vault .la-vault__swing, .la-vault .la-vault__fx-ajar-door, .la-vault .la-vault__fx-heavy-slab, .la-vault .la-vault__fx-ajar, .la-vault .la-vault__fx-heavy, .la-vault .la-vault__fx-inside, .la-vault .la-vault__near, .la-vault .la-vault__fx-gleam { animation: none !important; } }
`

export function VaultIcon({ size = 24, animate, className, ...props }: VaultIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-vault${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-vault-behind-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path className="la-vault__fx-ajar-door" fill="#000" stroke="#000" strokeWidth={3.6} d="M3 3h18v18H3z" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-vault__fx-inside">
        <g mask={`url(#la-vault-behind-${uid})`}>
          <path className="la-vault__fx-inside-gold" fill="currentColor" strokeWidth={.6} d="M9.8 14.8h2.9l.9 4H8.9zM15.4 14.8h2.9l.9 4H14.5zM12.6 9.6h2.9l.9 4H11.7z" />
          <path className="la-vault__fx-gleam" fill="currentColor" stroke="none" d="M17.4 4.4q.5 2.5 2.4 3-1.9.5-2.4 3-.5-2.5-2.4-3 1.9-.5 2.4-3z" />
        </g>
      </g>
      <g className="la-vault__swing">
        <g className="la-vault__near">
          <g className="la-vault__wheel">
            <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
            <path d="m7.9 7.9 2.7 2.7" />
            <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
            <path d="m13.4 10.6 2.7-2.7" />
            <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
            <path d="m7.9 16.1 2.7-2.7" />
            <circle cx="16.5" cy="16.5" r=".5" fill="currentColor" />
            <path d="m13.4 13.4 2.7 2.7" />
            <circle cx="12" cy="12" r="2" />
          </g>
        </g>
      </g>
      <g className="la-vault__fx-ajar">
        <path className="la-vault__fx-ajar-door" d="M3 3h18v18H3z" />
      </g>
      <g className="la-vault__fx-heavy">
        <path className="la-vault__fx-heavy-slab" fill="currentColor" d="M3 3h18v18H3z" />
      </g>
    </svg>
  )
}

export default VaultIcon
