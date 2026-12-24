import { type SVGProps, useId } from 'react'

export interface StoreIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open for business: the shutter comes down over the door, then it is run up again and the awning is let down in stripes; it hangs there for
// a beat and the stripes are wound up. Shutter and stripes slide behind fixed clips.
const css = `
.la-store .la-store__fx-shutter, .la-store .la-store__fx-stripes { opacity: 0; }
.la-store:hover .la-store__fx-shutter, .la-store.la-on .la-store__fx-shutter { animation: la-store-shutter 0.92s both; }
.la-store:hover .la-store__fx-stripes, .la-store.la-on .la-store__fx-stripes { animation: la-store-stripes 0.92s both; }
@keyframes la-store-shutter {
  0% { opacity: 0; transform: translateY(-8px); animation-timing-function: steps(1, end); }
  1.09% { opacity: 1; transform: translateY(-8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.48%, 26.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.57% { opacity: 1; transform: translateY(-8px); animation-timing-function: steps(1, end); }
  45.11%, 100% { opacity: 0; transform: translateY(-8px); }
}
@keyframes la-store-stripes {
  0% { opacity: 0; transform: translateY(-10px); animation-timing-function: steps(1, end); }
  30.43% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  54.35%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.74% { opacity: 1; transform: translateY(-10px); animation-timing-function: steps(1, end); }
  97.28%, 100% { opacity: 0; transform: translateY(-10px); }
}
@media (prefers-reduced-motion: reduce) { .la-store .la-store__fx-shutter, .la-store .la-store__fx-stripes { animation: none !important; } }
`

export function StoreIcon({ size = 24, animate, className, ...props }: StoreIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const doorId = `la-store-door-${uid}`
  const clothId = `la-store-cloth-${uid}`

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
      className={`la-store${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clothId}>
          <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
        </clipPath>
        <clipPath id={doorId}>
          <path d="M9 22v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${doorId})`}>
        <path className="la-store__fx-shutter" fill="currentColor" stroke="none" d="M9 14h6v8H9z" />
      </g>
      <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
      <g clipPath={`url(#${clothId})`}>
        <path className="la-store__fx-stripes" fill="currentColor" stroke="none" d="M7.1 9.9C8.3 11.2 10.9 11.2 12 10L12 2L9 2zM17 10C18.2 11.3 20.8 11.2 21.9 9.5C22.5 8.5 22 7.6 21.5 7.1L18.6 2.9C18.2 2.2 17.7 2 17 2L15 2z" />
      </g>
      <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
      <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
    </svg>
  )
}

export default StoreIcon
