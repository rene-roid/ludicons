import { useId, type SVGProps } from 'react'

export interface MailOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The letter is pulled out and read: a written sheet rises out of the open envelope, in front of its raised
// flap, stands there for a beat and slips back into the pocket.
const css = `
.la-mail-open__fx-sheet, .la-mail-open__fx-shade { opacity: 0; }
.la-mail-open:hover .la-mail-open__fx-sheet, .la-mail-open.la-on .la-mail-open__fx-sheet { animation: la-mail-open-rise 1.1s both; }
.la-mail-open:hover .la-mail-open__fx-shade, .la-mail-open.la-on .la-mail-open__fx-shade { animation: la-mail-open-rise 1.1s both; }
@keyframes la-mail-open-rise {
  0% { opacity: 0; transform: translateY(15px); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  38%, 58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  88% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: translateY(15px); }
}
@media (prefers-reduced-motion: reduce) { .la-mail-open .la-mail-open__fx-sheet, .la-mail-open .la-mail-open__fx-shade { animation: none !important; } }
`

export function MailOpenIcon({ size = 24, animate, className, ...props }: MailOpenIconProps) {
  const id = `la-mail-open-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-pocket)`}>
            <path className="la-mail-open__fx-shade" d="M6 20V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17z" fill="#000" stroke="none" />
          </g>
        </mask>
        <clipPath id={`${id}-pocket`}>
          <path d="M2-6h20v16l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-pocket)`}>
        <path className="la-mail-open__fx-sheet" d="M6 20V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
        <path className="la-mail-open__fx-sheet" d="M10 6h4" />
        <path className="la-mail-open__fx-sheet" d="M10 10h4" />
      </g>
      <g mask={`url(#${id}-front)`}>
        <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z" />
      </g>
      <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
    </svg>
  )
}

export default MailOpenIcon
