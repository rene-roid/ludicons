import { type SVGProps, useId } from 'react'

export interface DramaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In the spotlight: the comedy mask closes in until it is solid with its face left light, and as it opens up again the
// tragedy mask behind it has its turn.
const css = `
.la-drama .la-drama__hole-joy { transform-box: view-box; transform-origin: 16px 8px; }
.la-drama .la-drama__hole-woe { transform-box: view-box; transform-origin: 8.4px 14.4px; }
.la-drama .la-drama__fx-joy, .la-drama .la-drama__fx-woe { opacity: 0; }
.la-drama:hover .la-drama__hole-joy, .la-drama.la-on .la-drama__hole-joy { animation: la-drama-hole-joy 1.15s both; }
.la-drama:hover .la-drama__hole-woe, .la-drama.la-on .la-drama__hole-woe { animation: la-drama-hole-woe 1.15s both; }
.la-drama:hover .la-drama__fx-joy, .la-drama.la-on .la-drama__fx-joy { animation: la-drama-fx-joy 1.15s both; }
.la-drama:hover .la-drama__fx-woe, .la-drama.la-on .la-drama__fx-woe { animation: la-drama-fx-joy 1.15s both; }
@keyframes la-drama-hole-joy {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.13%, 38.26% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62.61%, 100% { transform: none; }
}
@keyframes la-drama-hole-woe {
  0%, 36.52% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.39%, 73.04% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.39%, 100% { transform: none; }
}
@keyframes la-drama-fx-joy {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.26%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-drama .la-drama__hole-joy, .la-drama .la-drama__hole-woe, .la-drama .la-drama__fx-joy, .la-drama .la-drama__fx-woe { animation: none !important; } }
`

export function DramaIcon({ size = 24, animate, className, ...props }: DramaIconProps) {
  const id = `la-drama-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-drama${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-joy`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-drama__hole-joy" fill="#000" stroke="none" d="M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3" />
          <path stroke="#000" d="M14 6h.01M18 6h.01M17.4 9.9c-.8.8-2 .8-2.8 0" />
        </mask>
        <mask id={`${id}-joy-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-drama__hole-joy" fill="#fff" stroke="none" d="M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3" />
        </mask>
        <mask id={`${id}-woe`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-drama__hole-woe" fill="#000" stroke="none" d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7" />
          <path stroke="#000" d="M10 11h.01M6.5 13.1h.01M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4" />
          <path fill="#000" stroke="#000" strokeWidth={4.4} d="M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3" />
        </mask>
        <mask id={`${id}-woe-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-drama__hole-woe" fill="#fff" stroke="none" d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7" />
        </mask>
      </defs>
      <g mask={`url(#${id}-woe-dry)`}>
        <path d="M10 11h.01" />
        <path d="M6.5 13.1h.01" />
        <path d="M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4" />
      </g>
      <g mask={`url(#${id}-joy-dry)`}>
        <path d="M14 6h.01" />
        <path d="M18 6h.01" />
        <path d="M17.4 9.9c-.8.8-2 .8-2.8 0" />
      </g>
      <g mask={`url(#${id}-woe)`}><path className="la-drama__fx-woe" fill="currentColor" stroke="none" d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7" /></g>
      <g mask={`url(#${id}-joy)`}><path className="la-drama__fx-joy" fill="currentColor" stroke="none" d="M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3" /></g>
      <path d="M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3" />
      <path d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7" />
    </svg>
  )
}

export default DramaIcon
