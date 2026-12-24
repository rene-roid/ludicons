import { type SVGProps, useId } from 'react'

export interface SaveAllIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved, both of them: ink rises in the disk at the back and then in the one in front, whose shutter slides open
// for it, and as the shutter closes the ink runs out of both again.
const css = `
.la-save-all .la-save-all__fx-ink, .la-save-all .la-save-all__fx-back { opacity: 0; }
.la-save-all:hover .la-save-all__shutter, .la-save-all.la-on .la-save-all__shutter { animation: la-save-all-shutter 1.02s both; }
.la-save-all:hover .la-save-all__fx-ink, .la-save-all.la-on .la-save-all__fx-ink { animation: la-save-all-fx-ink 1.02s both; }
.la-save-all:hover .la-save-all__fx-back, .la-save-all.la-on .la-save-all__fx-back { animation: la-save-all-fx-back 1.02s both; }
@keyframes la-save-all-shutter {
  0%, 9.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.43%, 48.04% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.55%, 100% { transform: none; }
}
@keyframes la-save-all-fx-ink {
  0%, 16.67% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  52.94%, 65.69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  97.06%, 100% { opacity: 1; transform: translateY(19px); }
}
@keyframes la-save-all-fx-back {
  0%, 3.92% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  33.33%, 54.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  85.29%, 100% { opacity: 1; transform: translateY(19px); }
}
@media (prefers-reduced-motion: reduce) { .la-save-all .la-save-all__shutter, .la-save-all .la-save-all__fx-ink, .la-save-all .la-save-all__fx-back { animation: none !important; } }
`

export function SaveAllIcon({ size = 24, animate, className, ...props }: SaveAllIconProps) {
  const id = `la-save-all-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-save-all${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-disk`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" fill="#fff" stroke="none" />
          <path d="M11 11h6a1 1 0 0 1 1 1v6h-8v-6a1 1 0 0 1 1-1z" fill="#000" stroke="none" />
          <path className="la-save-all__shutter" d="M10 1h6.4v5H11a1 1 0 0 1-1-1z" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M4 22a2 2 0 0 1-2-2V6h16v16z" fill="#fff" stroke="none" />
          <path d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <path className="la-save-all__shutter" d="M10 2v3a1 1 0 0 0 1 1h5" />
      <path d="M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6" />
      <path d="M18 22H4a2 2 0 0 1-2-2V6" />
      <path d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" />
      <g mask={`url(#${id}-disk)`}>
        <path className="la-save-all__fx-ink" fill="currentColor" stroke="none" d="M5 1h18v17.5H5z" />
      </g>
      <g mask={`url(#${id}-behind)`}>
        <path className="la-save-all__fx-back" fill="currentColor" stroke="none" d="M1 5h18v18H1z" />
      </g>
    </svg>
  )
}

export default SaveAllIcon
