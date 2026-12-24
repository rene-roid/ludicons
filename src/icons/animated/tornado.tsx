import { type SVGProps, useId } from 'react'

export interface TornadoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off to Oz: the twister gets spinning, a little house standing in its way is sucked up off the ground, whirls round and round
// the funnel, passing in front of it and behind it, higher and higher, and is flung out at the top.
const css = `
.la-tornado .la-tornado__fx-front, .la-tornado .la-tornado__fx-back, .la-tornado .la-tornado__fx-gap { opacity: 0; }
.la-tornado .la-tornado__house { transform-box: view-box; transform-origin: 12px 12px; }
.la-tornado .la-tornado__fx-front, .la-tornado .la-tornado__fx-back, .la-tornado .la-tornado__fx-gap { opacity: 0; }
.la-tornado:hover .la-tornado__line-1, .la-tornado.la-on .la-tornado__line-1 { animation: la-tornado-line-1 1.3s both; }
.la-tornado:hover .la-tornado__line-2, .la-tornado.la-on .la-tornado__line-2 { animation: la-tornado-line-2 1.3s both; }
.la-tornado:hover .la-tornado__line-3, .la-tornado.la-on .la-tornado__line-3 { animation: la-tornado-line-3 1.3s both; }
.la-tornado:hover .la-tornado__line-4, .la-tornado.la-on .la-tornado__line-4 { animation: la-tornado-line-4 1.3s both; }
.la-tornado:hover .la-tornado__line-5, .la-tornado.la-on .la-tornado__line-5 { animation: la-tornado-line-5 1.3s both; }
.la-tornado:hover .la-tornado__house, .la-tornado.la-on .la-tornado__house { animation: la-tornado-house 1.3s both; }
.la-tornado:hover .la-tornado__fx-front, .la-tornado.la-on .la-tornado__fx-front { animation: la-tornado-front 1.3s both; }
.la-tornado:hover .la-tornado__fx-back, .la-tornado.la-on .la-tornado__fx-back { animation: la-tornado-back 1.3s both; }
.la-tornado:hover .la-tornado__fx-gap, .la-tornado.la-on .la-tornado__fx-gap { animation: la-tornado-front 1.3s both; }
@keyframes la-tornado-line-1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.6% { transform: translate(0.9px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.2% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.7% { transform: translate(0.9px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.2% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.8% { transform: translate(0.9px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72.3% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.8% { transform: translate(0.9px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-tornado-line-2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.1% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.6% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.2% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.7% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.2% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  75.8% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  87.3% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-tornado-line-3 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.5% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.1% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.6% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.2% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  67.7% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  79.2% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.8% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-tornado-line-4 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.5% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.1% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.6% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  71.2% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82.7% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-tornado-line-5 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.5% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.5% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.1% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.6% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86.2% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-tornado-house {
  0% { transform: translate(6.6px, 7.6px) scale(.2); animation-timing-function: steps(1, end); }
  9.2% { transform: translate(6.6px, 7.6px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.4% { transform: translate(6.6px, 7.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.3% { transform: translate(3.93px, 7.86px) rotate(-3.97deg); animation-timing-function: linear; }
  21.3% { transform: translate(2.2px, 7.56px) rotate(-13.13deg); animation-timing-function: linear; }
  24.2% { transform: translate(0.09px, 7.08px) rotate(-20.84deg); animation-timing-function: linear; }
  27.1% { transform: translate(-2.09px, 6.42px) rotate(-18.28deg); animation-timing-function: linear; }
  30.1% { transform: translate(-4.01px, 5.6px) rotate(-4.93deg); animation-timing-function: linear; }
  33% { transform: translate(-5.36px, 4.64px) rotate(10.08deg); animation-timing-function: linear; }
  35.9% { transform: translate(-5.91px, 3.61px) rotate(21.7deg); animation-timing-function: linear; }
  38.9% { transform: translate(-5.56px, 2.58px) rotate(26deg); animation-timing-function: linear; }
  41.8% { transform: translate(-4.35px, 1.61px) rotate(21.54deg); animation-timing-function: linear; }
  44.8% { transform: translate(-2.43px, 0.77px) rotate(9.82deg); animation-timing-function: linear; }
  47.7% { transform: translate(-0.1px, 0.1px) rotate(-5.21deg); animation-timing-function: linear; }
  50.6% { transform: translate(2.31px, -0.39px) rotate(-18.49deg); animation-timing-function: linear; }
  53.6% { transform: translate(4.42px, -0.71px) rotate(-25.53deg); animation-timing-function: linear; }
  56.5% { transform: translate(5.89px, -0.89px) rotate(-23.97deg); animation-timing-function: linear; }
  59.4% { transform: translate(6.49px, -1.01px) rotate(-14.33deg); animation-timing-function: linear; }
  62.4% { transform: translate(6.1px, -1.12px) rotate(0.14deg); animation-timing-function: linear; }
  65.3% { transform: translate(4.77px, -1.3px) rotate(14.56deg); animation-timing-function: linear; }
  68.3% { transform: translate(2.66px, -1.61px) rotate(24.08deg); animation-timing-function: linear; }
  71.2% { transform: translate(0.11px, -2.08px) rotate(25.47deg); animation-timing-function: linear; }
  74.1% { transform: translate(-2.52px, -2.74px) rotate(18.28deg); animation-timing-function: linear; }
  77.1% { transform: translate(-4.82px, -3.57px) rotate(4.93deg); animation-timing-function: linear; }
  80% { transform: translate(-6.42px, -4.52px) rotate(-10.08deg); animation-timing-function: linear; }
  88.5% { transform: translate(-3px, -9.5px) rotate(-60deg) scale(0.15); animation-timing-function: steps(1, end); }
  88.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-tornado-front {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.2% { opacity: 1; animation-timing-function: steps(1, end); }
  37.4% { opacity: 0; animation-timing-function: steps(1, end); }
  60.9% { opacity: 1; animation-timing-function: steps(1, end); }
  88.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-tornado-back {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.2% { opacity: 0; animation-timing-function: steps(1, end); }
  37.4% { opacity: 1; animation-timing-function: steps(1, end); }
  60.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tornado .la-tornado__line-1, .la-tornado .la-tornado__line-2, .la-tornado .la-tornado__line-3, .la-tornado .la-tornado__line-4, .la-tornado .la-tornado__line-5, .la-tornado .la-tornado__house, .la-tornado .la-tornado__fx-front, .la-tornado .la-tornado__fx-back, .la-tornado .la-tornado__fx-gap { animation: none !important; } }
`

export function TornadoIcon({ size = 24, animate, className, ...props }: TornadoIconProps) {
  const id = `la-tornado-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-tornado${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <g className="la-tornado__house">
            <path className="la-tornado__fx-gap" d="M12 7.7 16.6 11.7H15.4V16H13V13.2H11V16H8.6V11.7H7.4ZM11 13h2v3h-2z" fill="#000" stroke="#000" strokeWidth={2.6} />
          </g>
        </mask>
        <mask id={`${id}-back`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-tornado__line-1" d="M21 4H3" stroke="#000" strokeWidth={4.4} />
          <path className="la-tornado__line-2" d="M18 8H6" stroke="#000" strokeWidth={4.4} />
          <path className="la-tornado__line-3" d="M19 12H9" stroke="#000" strokeWidth={4.4} />
          <path className="la-tornado__line-4" d="M16 16h-6" stroke="#000" strokeWidth={4.4} />
          <path className="la-tornado__line-5" d="M11 20H9" stroke="#000" strokeWidth={4.4} />
        </mask>
      </defs>
      <g mask={`url(#${id}-back)`}>
        <g className="la-tornado__house">
          <path className="la-tornado__fx-back" fill="currentColor" stroke="none" d="M12 7.7 16.6 11.7H15.4V16H13V13.2H11V16H8.6V11.7H7.4Z" />
        </g>
      </g>
      <g mask={`url(#${id}-front)`}>
        <path className="la-tornado__line-1" d="M21 4H3" />
        <path className="la-tornado__line-2" d="M18 8H6" />
        <path className="la-tornado__line-3" d="M19 12H9" />
        <path className="la-tornado__line-4" d="M16 16h-6" />
        <path className="la-tornado__line-5" d="M11 20H9" />
      </g>
      <g className="la-tornado__house">
        <path className="la-tornado__fx-front" fill="currentColor" stroke="none" d="M12 7.7 16.6 11.7H15.4V16H13V13.2H11V16H8.6V11.7H7.4Z" />
      </g>
    </svg>
  )
}

export default TornadoIcon
