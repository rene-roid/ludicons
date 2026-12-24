import { type SVGProps } from 'react'

export interface VaultIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked: the wheel is wound back and spun half a turn, and the four bolts shoot out into the corners of the door; they hold for a
// beat and ease back.
const css = `
.la-vault .la-vault__wheel { transform-box: view-box; transform-origin: 12px 12px; }
.la-vault:hover .la-vault__wheel, .la-vault.la-on .la-vault__wheel { animation: la-vault-wheel 0.86s both; }
.la-vault:hover .la-vault__nw, .la-vault.la-on .la-vault__nw { animation: la-vault-nw 0.86s both; }
.la-vault:hover .la-vault__ne, .la-vault.la-on .la-vault__ne { animation: la-vault-ne 0.86s both; }
.la-vault:hover .la-vault__sw, .la-vault.la-on .la-vault__sw { animation: la-vault-sw 0.86s both; }
.la-vault:hover .la-vault__se, .la-vault.la-on .la-vault__se { animation: la-vault-se 0.86s both; }
@keyframes la-vault-wheel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.28% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  52.33% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  52.56%, 100% { transform: none; }
}
@keyframes la-vault-nw {
  0%, 51.16% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.47%, 70.93% { transform: translate(-1.5px, -1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.86%, 100% { transform: none; }
}
@keyframes la-vault-ne {
  0%, 51.16% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.47%, 70.93% { transform: translate(1.5px, -1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.86%, 100% { transform: none; }
}
@keyframes la-vault-sw {
  0%, 51.16% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.47%, 70.93% { transform: translate(-1.5px, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.86%, 100% { transform: none; }
}
@keyframes la-vault-se {
  0%, 51.16% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.47%, 70.93% { transform: translate(1.5px, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-vault .la-vault__wheel, .la-vault .la-vault__nw, .la-vault .la-vault__ne, .la-vault .la-vault__sw, .la-vault .la-vault__se { animation: none !important; } }
`

export function VaultIcon({ size = 24, animate, className, ...props }: VaultIconProps) {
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
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-vault__wheel">
        <g className="la-vault__nw">
          <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
          <path d="m7.9 7.9 2.7 2.7" />
        </g>
        <g className="la-vault__ne">
          <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
          <path d="m13.4 10.6 2.7-2.7" />
        </g>
        <g className="la-vault__sw">
          <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
          <path d="m7.9 16.1 2.7-2.7" />
        </g>
        <g className="la-vault__se">
          <circle cx="16.5" cy="16.5" r=".5" fill="currentColor" />
          <path d="m13.4 13.4 2.7 2.7" />
        </g>
      </g>
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}

export default VaultIcon
