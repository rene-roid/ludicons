import { type SVGProps } from 'react'

export interface PaperBagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A paper-bag puppet: the bag opens its eyes, glances to one side and the other, says two words with a big mouth,
// hopping on each, blinks, and is only a bag again.
const css = `
.la-paper-bag .la-paper-bag__fx-eyes, .la-paper-bag .la-paper-bag__fx-mouth { opacity: 0; }
.la-paper-bag .la-paper-bag__fx-eyes { transform-box: view-box; transform-origin: 14.5px 12px; }
.la-paper-bag .la-paper-bag__fx-mouth { transform-box: view-box; transform-origin: 14.5px 15.2px; }
.la-paper-bag:hover .la-paper-bag__bag, .la-paper-bag.la-on .la-paper-bag__bag { animation: la-paper-bag-bag 1.2s both; }
.la-paper-bag:hover .la-paper-bag__fx-eyes, .la-paper-bag.la-on .la-paper-bag__fx-eyes { animation: la-paper-bag-prop-eyes 1.2s both; }
.la-paper-bag:hover .la-paper-bag__fx-mouth, .la-paper-bag.la-on .la-paper-bag__fx-mouth { animation: la-paper-bag-prop-mouth 1.2s both; }
@keyframes la-paper-bag-bag {
  0% { transform: none; animation-timing-function: linear; }
  27.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: none; animation-timing-function: linear; }
  45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.83% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.5%, 100% { transform: none; }
}
@keyframes la-paper-bag-prop-eyes {
  0% { opacity: 0; transform: scaleY(.2); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { opacity: 1; transform: translateX(-1.3px); animation-timing-function: linear; }
  20.83% { opacity: 1; transform: translateX(-1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  64.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33% { opacity: 1; transform: scaleY(.2); animation-timing-function: linear; }
  70.83% { opacity: 1; transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  86.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scaleY(.2); animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; transform: scaleY(.2); }
}
@keyframes la-paper-bag-prop-mouth {
  0% { opacity: 0; transform: scaleY(.38); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: scaleY(.38); animation-timing-function: linear; }
  27.5% { opacity: 1; transform: scaleY(.38); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  35.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { opacity: 1; transform: scaleY(.38); animation-timing-function: linear; }
  45% { opacity: 1; transform: scaleY(.38); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.83% { opacity: 1; transform: scaleY(.38); animation-timing-function: linear; }
  91.67% { opacity: 1; transform: scaleY(.38); animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; transform: scaleY(.38); }
}
@media (prefers-reduced-motion: reduce) { .la-paper-bag .la-paper-bag__bag, .la-paper-bag .la-paper-bag__fx-eyes, .la-paper-bag .la-paper-bag__fx-mouth { animation: none !important; } }
`

export function PaperBagIcon({ size = 24, animate, className, ...props }: PaperBagIconProps) {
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
      className={`la-paper-bag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-paper-bag__bag">
        <path d="M5.364 3.848C4 6 3 9.652 3 12.652V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5c0-2.334-1.816-4.668-2.622-7.002" />
        <path d="M7 3h11.379a2 2 0 0 1 1.789 1.106l.723 1.447A1 1 0 0 1 19.997 7h-8.525a2 2 0 0 1-1.789-1.106L8.79 4.105a2 2 0 1 0-3.579 1.789l2.261 4.522A5 5 0 0 1 8 12.652V21" />
        <path className="la-paper-bag__fx-eyes" fill="currentColor" stroke="none" d="M10.7 11.8a1.4 1.7 0 0 1 2.8 0 1.4 1.7 0 0 1-2.8 0zM15.5 11.8a1.4 1.7 0 0 1 2.8 0 1.4 1.7 0 0 1-2.8 0z" />
        <path className="la-paper-bag__fx-mouth" fill="currentColor" stroke="none" d="M11.6 14.9h5.8c.4 0 .6.3.6.6a3.5 3.3 0 0 1-7 0c0-.3.2-.6.6-.6z" />
      </g>
    </svg>
  )
}

export default PaperBagIcon
