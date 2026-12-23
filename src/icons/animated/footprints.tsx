import { useId, type SVGProps } from 'react'

export interface FootprintsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody walks by: the right print is swept away, a foot comes down on the left one, rolling from the heel to the
// toes, and as it peels off again the other foot rolls down and stamps a fresh right print one step on.
const css = `
.la-footprints .la-footprints__fx-l, .la-footprints .la-footprints__fx-r, .la-footprints .la-footprints__fx-wipe { opacity: 0; }
.la-footprints:hover .la-footprints__fx-l, .la-footprints.la-on .la-footprints__fx-l { animation: la-footprints-fx-l 1.2s both; }
.la-footprints:hover .la-footprints__fx-r, .la-footprints.la-on .la-footprints__fx-r { animation: la-footprints-fx-r 1.2s both; }
.la-footprints:hover .la-footprints__lp, .la-footprints.la-on .la-footprints__lp { animation: la-footprints-lp 1.2s both; }
.la-footprints:hover .la-footprints__fx-wipe, .la-footprints.la-on .la-footprints__fx-wipe { animation: la-footprints-fx-wipe 1.2s both; }
.la-footprints:hover .la-footprints__rp, .la-footprints.la-on .la-footprints__rp { animation: la-footprints-rp 1.2s both; }
@keyframes la-footprints-fx-l {
  0% { opacity: 0; transform: translateY(18px); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: translateY(18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19% { opacity: 1; transform: none; }
  28% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43% { opacity: 1; transform: translateY(-18px); animation-timing-function: steps(1, end); }
  43.1% { opacity: 0; transform: translateY(-18px); }
  100% { opacity: 0; transform: translateY(-18px); }
}
@keyframes la-footprints-fx-r {
  0% { opacity: 0; transform: translateY(18px); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: translateY(18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59% { opacity: 1; transform: none; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; transform: translateY(-18px); animation-timing-function: steps(1, end); }
  83.1% { opacity: 0; transform: translateY(-18px); }
  100% { opacity: 0; transform: translateY(-18px); }
}
@keyframes la-footprints-lp {
  0% { transform: none; }
  12% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: translateY(.9px); }
  28% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42% { transform: none; }
  100% { transform: none; }
}
@keyframes la-footprints-fx-wipe {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { opacity: 1; transform: translateY(-24px); }
  46% { opacity: 1; transform: translateY(-24px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59% { opacity: 1; transform: translateY(-48px); }
  60% { opacity: 0; transform: translateY(-48px); }
  100% { opacity: 0; transform: translateY(-48px); }
}
@keyframes la-footprints-rp {
  0% { transform: none; }
  52% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59% { transform: translateY(.9px); }
  68% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-footprints .la-footprints__fx-l, .la-footprints .la-footprints__fx-r, .la-footprints .la-footprints__lp, .la-footprints .la-footprints__fx-wipe, .la-footprints .la-footprints__rp { animation: none !important; } }
`

export function FootprintsIcon({ size = 24, animate, className, ...props }: FootprintsIconProps) {
  const id = `la-footprints-${useId().replace(/\W/g, '')}`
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
      className={`la-footprints${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-w`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <path fill="#fff" stroke="none" d="M-4-4h32v32h-32z" />
          <path className="la-footprints__fx-wipe" fill="#000" stroke="none" d="M10 24h16v24H10z" />
        </mask>
        <clipPath id={`${id}-l`}>
          <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" />
        </clipPath>
        <clipPath id={`${id}-r`}>
          <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" />
        </clipPath>
      </defs>
      <g className="la-footprints__lp">
        <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" />
        <path d="M4 13h4" />
        <g clipPath={`url(#${id}-l)`}>
          <path className="la-footprints__fx-l" fill="currentColor" stroke="none" d="M2 1h9v18H2z" />
        </g>
      </g>
      <g className="la-footprints__rp" mask={`url(#${id}-w)`}>
        <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" />
        <path d="M16 17h4" />
        <g clipPath={`url(#${id}-r)`}>
          <path className="la-footprints__fx-r" fill="currentColor" stroke="none" d="M13 5h9v18h-9z" />
        </g>
      </g>
    </svg>
  )
}

export default FootprintsIcon
