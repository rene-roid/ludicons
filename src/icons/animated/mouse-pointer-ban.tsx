import { type SVGProps, useId } from 'react'

export interface MousePointerBanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not allowed: the pointer draws back and darts forward to click, and at the hit the sign answers: ink closes in
// until it is solid and its bar is struck across in white; after a beat it opens up again from the middle.
const css = `
.la-mouse-pointer-ban .la-mouse-pointer-ban__hole { transform-box: view-box; transform-origin: 16px 16px; }
.la-mouse-pointer-ban .la-mouse-pointer-ban__fx-ink, .la-mouse-pointer-ban .la-mouse-pointer-ban__fx-bar { opacity: 0; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__pointer, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__pointer { animation: la-mouse-pointer-ban-pointer 1.05s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__hole, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__hole { animation: la-mouse-pointer-ban-hole 1.05s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__fx-ink, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__fx-ink { animation: la-mouse-pointer-ban-ink 1.05s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__fx-bar, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__fx-bar { animation: la-mouse-pointer-ban-bar 1.05s both; }
@keyframes la-mouse-pointer-ban-pointer {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.9% { transform: translate(1.8px, 1.8px); animation-timing-function: linear; }
  25.71% { transform: translate(1.8px, 1.8px); animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  36.19% { transform: translate(-0.9px, -0.9px); animation-timing-function: linear; }
  53.33% { transform: translate(-0.9px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-ban-hole {
  0% { transform: none; animation-timing-function: linear; }
  31.43% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  45.71% { transform: scale(0); animation-timing-function: linear; }
  72.38% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-ban-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.24%, 100% { opacity: 0; }
}
@keyframes la-mouse-pointer-ban-bar {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  44.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  57.14%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-ban .la-mouse-pointer-ban__pointer, .la-mouse-pointer-ban .la-mouse-pointer-ban__hole, .la-mouse-pointer-ban .la-mouse-pointer-ban__fx-ink, .la-mouse-pointer-ban .la-mouse-pointer-ban__fx-bar { animation: none !important; } }
`

export function MousePointerBanIcon({ size = 24, animate, className, ...props }: MousePointerBanIconProps) {
  const id = `la-mouse-pointer-ban-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mouse-pointer-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-mouse-pointer-ban__fx-bar" pathLength={1} d="M12.5 12.5l7 7" />
            <path className="la-mouse-pointer-ban__hole" fill="#000" d="M16 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-mouse-pointer-ban__hole" fill="#fff" stroke="#fff" d="M16 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" />
        </mask>
      </defs>
      <path className="la-mouse-pointer-ban__pointer" d="M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z" />
      <circle cx="16" cy="16" r="6" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m11.8 11.8 8.4 8.4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-mouse-pointer-ban__fx-ink" fill="currentColor" stroke="none" d="M16 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" />
      </g>
    </svg>
  )
}

export default MousePointerBanIcon
