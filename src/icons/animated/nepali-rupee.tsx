import { useId, type SVGProps } from 'react'

export interface NepaliRupeeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The eyes of Kathmandu: the great stupa is built up, dome, tower and spire; the painted eyes open and look left and right,
// and strings of prayer flags are thrown out from the top to both sides.
const css = `
.la-nepali-rupee { overflow: visible; }
.la-nepali-rupee .la-nepali-rupee__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-nepali-rupee .la-nepali-rupee__fx-dome, .la-nepali-rupee .la-nepali-rupee__fx-tower, .la-nepali-rupee .la-nepali-rupee__fx-spire, .la-nepali-rupee .la-nepali-rupee__fx-flags, .la-nepali-rupee .la-nepali-rupee__fx-open { opacity: 0; }
.la-nepali-rupee .la-nepali-rupee__fx-dome-in { transform-box: view-box; transform-origin: 12px 22px; }
.la-nepali-rupee .la-nepali-rupee__fx-tower-in { transform-box: view-box; transform-origin: 12px 15px; }
.la-nepali-rupee .la-nepali-rupee__fx-spire-in { transform-box: view-box; transform-origin: 12px 7px; }
.la-nepali-rupee .la-nepali-rupee__fx-flags-l, .la-nepali-rupee .la-nepali-rupee__fx-flags-r { transform-box: view-box; transform-origin: 12px -3px; }
.la-nepali-rupee:hover .la-nepali-rupee__sign, .la-nepali-rupee.la-on .la-nepali-rupee__sign { animation: la-nepali-rupee-sign 1.3s both; }
.la-nepali-rupee:hover .la-nepali-rupee__real, .la-nepali-rupee.la-on .la-nepali-rupee__real { animation: la-nepali-rupee-real 1.3s steps(1, end) both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-dome, .la-nepali-rupee.la-on .la-nepali-rupee__fx-dome { animation: la-nepali-rupee-fx-dome 1.3s steps(1, end) both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-dome-in, .la-nepali-rupee.la-on .la-nepali-rupee__fx-dome-in { animation: la-nepali-rupee-fx-dome-in 1.3s both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-tower, .la-nepali-rupee.la-on .la-nepali-rupee__fx-tower { animation: la-nepali-rupee-fx-tower 1.3s steps(1, end) both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-tower-in, .la-nepali-rupee.la-on .la-nepali-rupee__fx-tower-in { animation: la-nepali-rupee-fx-tower-in 1.3s both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-spire, .la-nepali-rupee.la-on .la-nepali-rupee__fx-spire { animation: la-nepali-rupee-fx-spire 1.3s steps(1, end) both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-spire-in, .la-nepali-rupee.la-on .la-nepali-rupee__fx-spire-in { animation: la-nepali-rupee-fx-spire-in 1.3s both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-open, .la-nepali-rupee.la-on .la-nepali-rupee__fx-open { animation: la-nepali-rupee-fx-open 1.3s both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-flags, .la-nepali-rupee.la-on .la-nepali-rupee__fx-flags { animation: la-nepali-rupee-fx-flags 1.3s steps(1, end) both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-flags-l, .la-nepali-rupee.la-on .la-nepali-rupee__fx-flags-l { animation: la-nepali-rupee-fx-flags-l 1.3s both; }
.la-nepali-rupee:hover .la-nepali-rupee__fx-flags-r, .la-nepali-rupee.la-on .la-nepali-rupee__fx-flags-r { animation: la-nepali-rupee-fx-flags-r 1.3s both; }
@keyframes la-nepali-rupee-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: scale(.3); stroke-width: 3.4px; animation-timing-function: steps(1, end); }
  83.85% { transform: scale(.3); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.69%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-nepali-rupee-real {
  0% { opacity: 1; }
  10% { opacity: 0; }
  83.85%, 100% { opacity: 1; }
}
@keyframes la-nepali-rupee-fx-dome {
  0% { opacity: 0; }
  10% { opacity: 1; }
  83.85%, 100% { opacity: 0; }
}
@keyframes la-nepali-rupee-fx-dome-in {
  0% { transform: translateY(6px) scale(.6); animation-timing-function: steps(1, end); }
  10% { transform: translateY(6px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.46%, 100% { transform: none; }
}
@keyframes la-nepali-rupee-fx-tower {
  0% { opacity: 0; }
  16.92% { opacity: 1; }
  81.54%, 100% { opacity: 0; }
}
@keyframes la-nepali-rupee-fx-tower-in {
  0% { transform: translateY(6px) scale(.6); animation-timing-function: steps(1, end); }
  16.92% { transform: translateY(6px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.38%, 100% { transform: none; }
}
@keyframes la-nepali-rupee-fx-spire {
  0% { opacity: 0; }
  23.85% { opacity: 1; }
  79.23%, 100% { opacity: 0; }
}
@keyframes la-nepali-rupee-fx-spire-in {
  0% { transform: translateY(6px) scale(.6); animation-timing-function: steps(1, end); }
  23.85% { transform: translateY(6px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.31%, 100% { transform: none; }
}
@keyframes la-nepali-rupee-fx-open {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  35.38% { opacity: 1; transform: translateX(0px); animation-timing-function: steps(1, end); }
  45.38% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.23% { opacity: 1; transform: translateX(-0.7px); animation-timing-function: steps(1, end); }
  57.69% { opacity: 1; transform: translateX(-0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.31% { opacity: 1; transform: translateX(0.7px); animation-timing-function: steps(1, end); }
  70.77% { opacity: 1; transform: translateX(0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.62% { opacity: 1; transform: translateX(0px); animation-timing-function: steps(1, end); }
  82.31%, 100% { opacity: 0; transform: none; }
}
@keyframes la-nepali-rupee-fx-flags {
  0% { opacity: 0; }
  33.08% { opacity: 1; }
  79.23%, 100% { opacity: 0; }
}
@keyframes la-nepali-rupee-fx-flags-l {
  0% { transform: rotate(-40deg) scale(.4); animation-timing-function: steps(1, end); }
  33.08% { transform: rotate(-40deg) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.92%, 100% { transform: none; }
}
@keyframes la-nepali-rupee-fx-flags-r {
  0% { transform: rotate(40deg) scale(.4); animation-timing-function: steps(1, end); }
  33.08% { transform: rotate(40deg) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-nepali-rupee .la-nepali-rupee__sign, .la-nepali-rupee .la-nepali-rupee__real, .la-nepali-rupee .la-nepali-rupee__fx-dome, .la-nepali-rupee .la-nepali-rupee__fx-dome-in, .la-nepali-rupee .la-nepali-rupee__fx-tower, .la-nepali-rupee .la-nepali-rupee__fx-tower-in, .la-nepali-rupee .la-nepali-rupee__fx-spire, .la-nepali-rupee .la-nepali-rupee__fx-spire-in, .la-nepali-rupee .la-nepali-rupee__fx-open, .la-nepali-rupee .la-nepali-rupee__fx-flags, .la-nepali-rupee .la-nepali-rupee__fx-flags-l, .la-nepali-rupee .la-nepali-rupee__fx-flags-r { animation: none !important; } }
`

export function NepaliRupeeIcon({ size = 24, animate, className, ...props }: NepaliRupeeIconProps) {
  const id = `la-nepali-rupee-${useId().replace(/\W/g, '')}`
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
      className={`la-nepali-rupee${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-rings`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1} strokeLinecap="butt" d="M7 1.4h10M7 4h10" />
        </mask>
      </defs>
      <g className="la-nepali-rupee__real">
        <g className="la-nepali-rupee__sign">
          <path d="m14 20-8-8h4c5.333 0 5.333-8 0-8" />
          <path d="M14 8c4.078 0 5.038 4.678 2.88 6.88" />
          <path d="M6 4h12" />
        </g>
      </g>
      <g className="la-nepali-rupee__fx-dome" fill="currentColor" stroke="none"><path className="la-nepali-rupee__fx-dome-in" d="M1.6 21.4a10.4 5.9 0 0 1 20.8 0zM.4 22.4h23.2V24H.4z" /></g>
      <g className="la-nepali-rupee__fx-tower">
        <g className="la-nepali-rupee__fx-tower-in">
          <rect className="la-nepali-rupee__fx-tower-in-art" x="6" y="7.6" width="12" height="6.7" strokeWidth={1.5} />
          <path className="la-nepali-rupee__fx-tower-in-art" strokeWidth={1.4} d="M7.9 10.6q1.5-1.1 3 0M13.1 10.6q1.5-1.1 3 0" />
          <path className="la-nepali-rupee__fx-open" strokeWidth={2} d="M9.4 11.7v.1M14.6 11.7v.1" />
        </g>
      </g>
      <g className="la-nepali-rupee__fx-spire" fill="currentColor" stroke="none"><path className="la-nepali-rupee__fx-spire-in" mask={`url(#${id}-rings)`} d="M12-4 15.4 6.2H8.6z" /></g>
      <g className="la-nepali-rupee__fx-flags" fill="currentColor" stroke="none">
        <g className="la-nepali-rupee__fx-flags-l"><path className="la-nepali-rupee__fx-flags-l-art" strokeWidth={.8} stroke="currentColor" fill="none" d="M12-3.2Q5 6 -4 9.6" /><path className="la-nepali-rupee__fx-flags-l-art" d="M8 2.6l-2.4 1.5v2.6l2.4-1.5z M4.2 5.8l-2.4 1.5v2.6l2.4-1.5z M0.2 8.2l-2.4 1.5v2.6l2.4-1.5z" /></g>
        <g className="la-nepali-rupee__fx-flags-r"><path className="la-nepali-rupee__fx-flags-r-art" strokeWidth={.8} stroke="currentColor" fill="none" d="M12-3.2Q19 6 28 9.6" /><path className="la-nepali-rupee__fx-flags-r-art" d="M16 2.6l2.4 1.5v2.6l-2.4-1.5z M19.8 5.8l2.4 1.5v2.6l-2.4-1.5z M23.8 8.2l2.4 1.5v2.6l-2.4-1.5z" /></g>
      </g>
    </svg>
  )
}

export default NepaliRupeeIcon
