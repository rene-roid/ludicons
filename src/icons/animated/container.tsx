import { type SVGProps, useId } from 'react'

export interface ContainerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and unloaded: cargo is pushed in from the near end until the container is full, its ribs showing white; it
// stands there for a beat, and the cargo is taken out again the way it went in.
const css = `
.la-container .la-container__fx-cargo { opacity: 0; }
.la-container:hover .la-container__fx-cargo, .la-container.la-on .la-container__fx-cargo { animation: la-container-cargo 1.08s both; }
@keyframes la-container-cargo {
  0% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  40.74%, 53.7% { opacity: 1; transform: translateX(24px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  95.37% { opacity: 1; transform: translateX(0px); animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; transform: translateX(0px); }
}
@media (prefers-reduced-motion: reduce) { .la-container .la-container__fx-cargo { animation: none !important; } }
`

export function ContainerIcon({ size = 24, animate, className, ...props }: ContainerIconProps) {
  const id = `la-container-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-container${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-hull`}>
          <path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={1.9}>
            <path d="M10 21.9V14L2.1 9.1" />
            <path d="m10 14 11.9-6.9" />
            <path d="M14 19.8v-8.1" />
            <path d="M18 17.5V9.4" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-hull)`}>
            <path className="la-container__fx-cargo" fill="#000" stroke="none" d="M-24 -4h24L1.6 28H-24z" />
          </g>
        </mask>
      </defs>
      <path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M10 21.9V14L2.1 9.1" />
        <path d="m10 14 11.9-6.9" />
        <path d="M14 19.8v-8.1" />
        <path d="M18 17.5V9.4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-hull)`}>
          <path className="la-container__fx-cargo" fill="currentColor" stroke="none" d="M-24 -4h24L1.6 28H-24z" />
        </g>
      </g>
    </svg>
  )
}

export default ContainerIcon
