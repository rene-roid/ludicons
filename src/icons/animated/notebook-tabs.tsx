import { useId, type SVGProps } from 'react'

export interface NotebookTabsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leafing through the index: one solid marker slides out at the first tab, steps down over the second and third
// to the last, and slides back in under the cover.
const css = `
.la-notebook-tabs .la-notebook-tabs__fx-tab { opacity: 0; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-tab, .la-notebook-tabs.la-on .la-notebook-tabs__fx-tab { animation: la-notebook-tabs-tab 1.1s both; }
@keyframes la-notebook-tabs-tab {
  0% { opacity: 1; transform: translate(-9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15%, 21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  32%, 38% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  49%, 55% { opacity: 1; transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  66%, 74% { opacity: 1; transform: translate(0px, 15px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95% { opacity: 1; transform: translate(-9px, 15px); animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: translate(-9px, 15px); }
}
@media (prefers-reduced-motion: reduce) { .la-notebook-tabs .la-notebook-tabs__fx-tab { animation: none !important; } }
`

export function NotebookTabsIcon({ size = 24, animate, className, ...props }: NotebookTabsIconProps) {
  const id = `la-notebook-tabs-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-notebook-tabs${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-side`}><path d="M15 0h9v24h-9z" /></clipPath>
      </defs>
      <path d="M2 6h4" />
      <path d="M2 10h4" />
      <path d="M2 14h4" />
      <path d="M2 18h4" />
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <path d="M15 2v20" />
      <path d="M15 7h5" />
      <path d="M15 12h5" />
      <path d="M15 17h5" />
      <g clipPath={`url(#${id}-side)`}>
        <rect className="la-notebook-tabs__fx-tab" x="15" y="2" width="7" height="5" rx=".5" fill="currentColor" />
      </g>
    </svg>
  )
}

export default NotebookTabsIcon
