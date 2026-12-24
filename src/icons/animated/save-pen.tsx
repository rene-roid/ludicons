import { type SVGProps, useId } from 'react'

export interface SavePenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the shutter of the disk slides open and ink rises in it until it is full; meanwhile the pen goes over to
// the label, writes on it with short strokes and returns to its corner, and the ink runs out again. The outline
// cut away behind the pen is a whole stand-in while the pen is off, masked by the pen itself.
const css = `
.la-save-pen .la-save-pen__fx-ink, .la-save-pen .la-save-pen__fx-whole { opacity: 0; }
.la-save-pen:hover .la-save-pen__shutter, .la-save-pen.la-on .la-save-pen__shutter { animation: la-save-pen-shutter 1s both; }
.la-save-pen:hover .la-save-pen__fx-ink, .la-save-pen.la-on .la-save-pen__fx-ink { animation: la-save-pen-fx-ink 1s both; }
.la-save-pen:hover .la-save-pen__cut, .la-save-pen.la-on .la-save-pen__cut { animation: la-save-pen-cut 1s both; }
.la-save-pen:hover .la-save-pen__fx-whole, .la-save-pen.la-on .la-save-pen__fx-whole { animation: la-save-pen-fx-whole 1s both; }
.la-save-pen:hover .la-save-pen__pen, .la-save-pen.la-on .la-save-pen__pen { animation: la-save-pen-pen 1s both; }
@keyframes la-save-pen-shutter {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 43% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-save-pen-fx-ink {
  0%, 9% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  46%, 64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  97%, 100% { opacity: 1; transform: translateY(19px); }
}
@keyframes la-save-pen-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7% { opacity: 0; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 1; }
}
@keyframes la-save-pen-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7% { opacity: 1; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; }
}
@keyframes la-save-pen-pen {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  23% { transform: translate(-3.6px, -2.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32% { transform: translate(-3px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41% { transform: translate(-2.3px, -2.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: translate(-1.7px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59% { transform: translate(-1px, -2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-save-pen .la-save-pen__shutter, .la-save-pen .la-save-pen__fx-ink, .la-save-pen .la-save-pen__cut, .la-save-pen .la-save-pen__fx-whole, .la-save-pen .la-save-pen__pen { animation: none !important; } }
`

export function SavePenIcon({ size = 24, animate, className, ...props }: SavePenIconProps) {
  const id = `la-save-pen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-save-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-disk`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="none" />
          <path d="M8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1z" fill="#000" stroke="none" />
          <path className="la-save-pen__shutter" d="M7 2h8.5v6H8a1 1 0 0 1-1-1z" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-halo`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-save-pen__pen" d="M14.363 17.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004z" fill="#000" stroke="#000" strokeWidth={4.6} />
        </mask>
      </defs>
      <g className="la-save-pen__cut">
        <path d="M13.33 13H8a1 1 0 0 0-1 1v7" />
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4v.3" />
      </g>
      <path className="la-save-pen__shutter" d="M7 3v4a1 1 0 0 0 1 1h7" />
      <g mask={`url(#${id}-halo)`}>
        <path className="la-save-pen__fx-whole" d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
        <g mask={`url(#${id}-disk)`}>
          <path className="la-save-pen__fx-ink" fill="currentColor" stroke="none" d="M3 3h18v18H3z" />
        </g>
      </g>
      <path className="la-save-pen__pen" d="M14.363 17.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004z" />
    </svg>
  )
}

export default SavePenIcon
