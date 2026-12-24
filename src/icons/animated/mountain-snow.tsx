import { type SVGProps, useId } from 'react'

export interface MountainSnowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fresh snow: the cap fills up from the peak down to the snow line, lies there for a moment, and draws back up to
// the top.
const css = `
.la-mountain-snow .la-mountain-snow__fx-snow { opacity: 0; }
.la-mountain-snow:hover .la-mountain-snow__fx-snow, .la-mountain-snow.la-on .la-mountain-snow__fx-snow { animation: la-mountain-snow-snow 1.04s both; }
@keyframes la-mountain-snow-snow {
  0% { opacity: 1; transform: translate(0px, -15px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  40.38% { opacity: 1; transform: none; animation-timing-function: linear; }
  59.62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  97.12%, 100% { opacity: 1; transform: translate(0px, -15px); }
}
@media (prefers-reduced-motion: reduce) { .la-mountain-snow .la-mountain-snow__fx-snow { animation: none !important; } }
`

export function MountainSnowIcon({ size = 24, animate, className, ...props }: MountainSnowIconProps) {
  const id = `la-mountain-snow-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mountain-snow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-rock`}>
          <path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />
        </clipPath>
      </defs>
      <path d="m4.557 12.585 3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114" />
      <path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />
      <g clipPath={`url(#${id}-rock)`}>
        <path className="la-mountain-snow__fx-snow" fill="currentColor" stroke="none" d="M0-4V8.1L7.718 15.685a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076L24 7.7V-4z" />
      </g>
    </svg>
  )
}

export default MountainSnowIcon
