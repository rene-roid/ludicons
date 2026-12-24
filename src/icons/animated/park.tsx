import { type SVGProps } from 'react'

export interface ParkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picnic in the park: the sun climbs and comes out bright, a hamper is dropped on the picnic table, which gives under
// it, and it stays there for lunch; then it is taken away and the sun comes down again.
const css = `
.la-park { overflow: visible; }
.la-park .la-park__fx-basket, .la-park .la-park__fx-sun { opacity: 0; }
.la-park:hover .la-park__sun, .la-park.la-on .la-park__sun { animation: la-park-sun 1.2s both; }
.la-park:hover .la-park__fx-sun, .la-park.la-on .la-park__fx-sun { animation: la-park-prop-sun 1.2s both; }
.la-park:hover .la-park__table, .la-park.la-on .la-park__table { animation: la-park-table 1.2s both; }
.la-park:hover .la-park__fx-basket, .la-park.la-on .la-park__fx-basket { animation: la-park-prop-basket 1.2s both; }
@keyframes la-park-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { transform: translate(2px, -3px); animation-timing-function: linear; }
  77.5% { transform: translate(2px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.33%, 100% { transform: none; }
}
@keyframes la-park-prop-sun {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-park-table {
  0% { transform: none; animation-timing-function: linear; }
  39.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33%, 100% { transform: none; }
}
@keyframes la-park-prop-basket {
  0% { opacity: 0; transform: translate(-3px, -13px); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translate(-3px, -13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { opacity: 1; transform: translate(-2px, -4px); animation-timing-function: linear; }
  39.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  68.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; transform: translate(-2px, -4px); animation-timing-function: linear; }
  84.17% { opacity: 1; transform: translate(-3px, -13px); animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; transform: translate(-3px, -13px); }
}
@media (prefers-reduced-motion: reduce) { .la-park .la-park__sun, .la-park .la-park__fx-sun, .la-park .la-park__table, .la-park .la-park__fx-basket { animation: none !important; } }
`

export function ParkIcon({ size = 24, animate, className, ...props }: ParkIconProps) {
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
      className={`la-park${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13.248 9.998A4.5 4.5 0 0 0 11.75 8.6V8a1 1 0 0 0-7.5 0 4.9 4.9 0 0 0 2.25 9H8" />
      <path d="M8 20v-5.922a2 2 0 0 0-.586-1.414L6.5 11.75" />
      <path d="M9.205 12.795 8 14" />
      <g className="la-park__table">
        <path d="M12 18h10" />
        <path d="m15 14-2 6" />
        <path d="m19 14 2 6" />
        <path d="M21 14h-8" />
      </g>
      <g className="la-park__sun">
        <circle cx="19" cy="6" r="2" />
        <circle className="la-park__fx-sun" cx="19" cy="6" r="2" fill="currentColor" />
      </g>
      <path className="la-park__fx-basket" fill="currentColor" fillRule="evenodd" stroke="none" d="M14.2 9.6h.5a3.4 3 0 0 1 6.6 0h.5a.5.5 0 0 1 .5.6l-.9 3h-6.8l-.9-3a.5.5 0 0 1 .5-.6zM16 9.6h4a2.2 1.8 0 0 0-4 0zM14.9 11v.7h6.2V11z" />
    </svg>
  )
}

export default ParkIcon
