import { type SVGProps, useId } from 'react'

export interface SaveOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not saved: the slash is pulled back, the disk closes up and ink starts to rise in it, but the slash strikes
// across it, the ink runs out again and the gaps open along the cut.
const css = `
.la-save-off .la-save-off__fx-ink, .la-save-off .la-save-off__fx-patch, .la-save-off .la-save-off__fx-inner { opacity: 0; }
.la-save-off:hover .la-save-off__fx-ink, .la-save-off.la-on .la-save-off__fx-ink { animation: la-save-off-fx-ink 1s both; }
.la-save-off:hover .la-save-off__slash, .la-save-off.la-on .la-save-off__slash { animation: la-save-off-slash 1s both; }
.la-save-off:hover .la-save-off__fx-patch, .la-save-off.la-on .la-save-off__fx-patch { animation: la-save-off-fx-patch 1s both; }
.la-save-off:hover .la-save-off__fx-inner, .la-save-off.la-on .la-save-off__fx-inner { animation: la-save-off-fx-inner 1s both; }
@keyframes la-save-off-fx-ink {
  0%, 13% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  52%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  86%, 100% { opacity: 1; transform: translateY(19px); }
}
@keyframes la-save-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  14.2% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-save-off-fx-patch {
  0% { opacity: 1; stroke-dasharray: 0 1 0 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 59% { opacity: 1; stroke-dasharray: 0.5 0 0.5 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; stroke-dasharray: 0 1 0 5; animation-timing-function: steps(1, end); }
  83.5%, 100% { opacity: 0; stroke-dasharray: 0 1 0 5; }
}
@keyframes la-save-off-fx-inner {
  0% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 59% { opacity: 1; stroke-dasharray: 1.02 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  83.5%, 100% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-save-off .la-save-off__fx-ink, .la-save-off .la-save-off__slash, .la-save-off .la-save-off__fx-patch, .la-save-off .la-save-off__fx-inner { animation: none !important; } }
`

export function SaveOffIcon({ size = 24, animate, className, ...props }: SaveOffIconProps) {
  const id = `la-save-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-save-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-disk`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="none" />
          <path d="M8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1z" fill="#000" stroke="none" />
          <path d="M7 2h8.5v6H8a1 1 0 0 1-1-1z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M13 13H8a1 1 0 0 0-1 1v7" />
      <path d="M14 8h1" />
      <path d="M17 21v-4" />
      <path d="M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41" />
      <path d="M9 3h6.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V15" />
      <path className="la-save-off__fx-patch" pathLength={1} d="M3.59 3.59A2 2 0 0 1 5 3h4" />
      <path className="la-save-off__fx-patch" pathLength={1} d="M13 13h3a1 1 0 0 1 1 1v3" />
      <path className="la-save-off__fx-patch" pathLength={1} d="M21 15v4a2 2 0 0 1-.59 1.41" />
      <path className="la-save-off__fx-inner" pathLength={1} d="M14 8H8a1 1 0 0 1-1-1V3" />
      <g mask={`url(#${id}-disk)`}>
        <path className="la-save-off__fx-ink" fill="currentColor" stroke="none" d="M3 3h18v18H3z" />
      </g>
      <path className="la-save-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default SaveOffIcon
