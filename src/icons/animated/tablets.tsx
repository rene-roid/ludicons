import { useId, type SVGProps } from 'react'

export interface TabletsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One in the morning, one at night: the first tablet turns into a sun, its rays shoot out and turn; as it sets back into a
// tablet, the second one becomes the moon, with a star; and then it is a tablet again too.
const css = `
.la-tablets .la-tablets__fx-sun, .la-tablets .la-tablets__fx-moon { opacity: 0; }
.la-tablets .la-tablets__fx-sun-disc, .la-tablets .la-tablets__fx-sun-rays { transform-box: view-box; transform-origin: 7px 7px; }
.la-tablets .la-tablets__fx-star { transform-box: view-box; transform-origin: 20px 13.6px; transform: scale(0); }
.la-tablets .la-tablets__bite { transform-box: view-box; transform-origin: 17px 17px; }
.la-tablets:hover .la-tablets__sun-off, .la-tablets.la-on .la-tablets__sun-off { animation: la-tablets-sun-off 1.2s steps(1, end) both; }
.la-tablets:hover .la-tablets__fx-sun, .la-tablets.la-on .la-tablets__fx-sun { animation: la-tablets-fx-sun 1.2s steps(1, end) both; }
.la-tablets:hover .la-tablets__fx-sun-disc, .la-tablets.la-on .la-tablets__fx-sun-disc { animation: la-tablets-fx-sun-disc 1.2s both; }
.la-tablets:hover .la-tablets__fx-sun-rays, .la-tablets.la-on .la-tablets__fx-sun-rays { animation: la-tablets-fx-sun-rays 1.2s both; }
.la-tablets:hover .la-tablets__moon-off, .la-tablets.la-on .la-tablets__moon-off { animation: la-tablets-moon-off 1.2s steps(1, end) both; }
.la-tablets:hover .la-tablets__fx-moon, .la-tablets.la-on .la-tablets__fx-moon { animation: la-tablets-fx-moon 1.2s steps(1, end) both; }
.la-tablets:hover .la-tablets__bite, .la-tablets.la-on .la-tablets__bite { animation: la-tablets-bite 1.2s both; }
.la-tablets:hover .la-tablets__fx-star, .la-tablets.la-on .la-tablets__fx-star { animation: la-tablets-fx-star 1.2s both; }
@keyframes la-tablets-sun-off {
  0% { opacity: 1; }
  7.5% { opacity: 0; }
  49.17%, 100% { opacity: 1; }
}
@keyframes la-tablets-fx-sun {
  0% { opacity: 0; }
  7.5% { opacity: 1; }
  49.17%, 100% { opacity: 0; }
}
@keyframes la-tablets-fx-sun-disc {
  0% { transform: scale(1.9); animation-timing-function: steps(1, end); }
  7.5% { transform: scale(1.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.5% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.17%, 100% { transform: scale(1.9); }
}
@keyframes la-tablets-fx-sun-rays {
  0% { transform: scale(.5); animation-timing-function: steps(1, end); }
  7.5% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { transform: rotate(10deg); animation-timing-function: linear; }
  40% { transform: rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.17%, 100% { transform: rotate(50deg) scale(.5); }
}
@keyframes la-tablets-moon-off {
  0% { opacity: 1; }
  43.33% { opacity: 0; }
  90%, 100% { opacity: 1; }
}
@keyframes la-tablets-fx-moon {
  0% { opacity: 0; }
  43.33% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@keyframes la-tablets-bite {
  0% { transform: translate(9px, -9px); animation-timing-function: steps(1, end); }
  43.33% { transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.17% { transform: none; animation-timing-function: steps(1, end); }
  76.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { transform: translate(9px, -9px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-tablets-fx-star {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  54.17% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { transform: none; animation-timing-function: steps(1, end); }
  74.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-tablets .la-tablets__sun-off, .la-tablets .la-tablets__fx-sun, .la-tablets .la-tablets__fx-sun-disc, .la-tablets .la-tablets__fx-sun-rays, .la-tablets .la-tablets__moon-off, .la-tablets .la-tablets__fx-moon, .la-tablets .la-tablets__bite, .la-tablets .la-tablets__fx-star { animation: none !important; } }
`

export function TabletsIcon({ size = 24, animate, className, ...props }: TabletsIconProps) {
  const id = `la-tablets-${useId().replace(/\W/g, '')}`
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
      className={`la-tablets${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-moon`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-tablets__bite" cx="20.2" cy="13.8" r="5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-tablets__sun-off">
        <circle cx="7" cy="7" r="5" />
        <path d="m3.46 10.54 7.08-7.08" />
      </g>
      <g className="la-tablets__moon-off">
        <circle cx="17" cy="17" r="5" />
        <path d="M12 17h10" />
      </g>
      <g className="la-tablets__fx-sun">
        <circle className="la-tablets__fx-sun-disc" cx="7" cy="7" r="3.1" fill="currentColor" stroke="none" />
        <path className="la-tablets__fx-sun-rays" strokeWidth={1.9} d="M11.90 7.00L12.70 7.00M10.46 10.46L11.03 11.03M7.00 11.90L7.00 12.70M3.54 10.46L2.97 11.03M2.10 7.00L1.30 7.00M3.54 3.54L2.97 2.97M7.00 2.10L7.00 1.30M10.46 3.54L11.03 2.97" />
      </g>
      <g className="la-tablets__fx-moon" fill="currentColor" stroke="none">
        <circle className="la-tablets__fx-moon-art" mask={`url(#${id}-moon)`} cx="17" cy="17" r="6" />
        <path className="la-tablets__fx-star" d="M20 10.7Q20.348 13.252 22.9 13.6Q20.348 13.948 20 16.5Q19.652 13.948 17.1 13.6Q19.652 13.252 20 10.7z" />
      </g>
    </svg>
  )
}

export default TabletsIcon
