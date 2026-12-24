import { useId, type SVGProps } from 'react'

export interface NigerianNairaPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Life of the party: at a Nigerian party you spray the dancer with banknotes. The naira hops to the beat while solid notes
// flutter down around it and pile up on the floor at its feet.
const css = `
.la-nigerian-naira-playful { overflow: visible; }
.la-nigerian-naira-playful .la-nigerian-naira-playful__sign { transform-box: view-box; transform-origin: 12px 20px; }
.la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n0, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n1, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n2, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n3 { opacity: 0; }
.la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n0-in, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n1-in, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n2-in, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n3-in { transform-box: view-box; transform-origin: 0px 0px; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__sign, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__sign { animation: la-nigerian-naira-playful-sign 1.3s both; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__fx-n0, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__fx-n0 { animation: la-nigerian-naira-playful-fx-n0 1.3s steps(1, end) both; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__fx-n1, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__fx-n1 { animation: la-nigerian-naira-playful-fx-n1 1.3s steps(1, end) both; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__fx-n2, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__fx-n2 { animation: la-nigerian-naira-playful-fx-n2 1.3s steps(1, end) both; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__fx-n3, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__fx-n3 { animation: la-nigerian-naira-playful-fx-n3 1.3s steps(1, end) both; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__fx-n0-in, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__fx-n0-in { animation: la-nigerian-naira-playful-fx-n0-in 1.3s both; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__fx-n1-in, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__fx-n1-in { animation: la-nigerian-naira-playful-fx-n1-in 1.3s both; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__fx-n2-in, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__fx-n2-in { animation: la-nigerian-naira-playful-fx-n2-in 1.3s both; }
.la-nigerian-naira-playful:hover .la-nigerian-naira-playful__fx-n3-in, .la-nigerian-naira-playful.la-on .la-nigerian-naira-playful__fx-n3-in { animation: la-nigerian-naira-playful-fx-n3-in 1.3s both; }
@keyframes la-nigerian-naira-playful-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: translateY(1px) rotate(0deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.46% { transform: translateY(-3.4px) rotate(-9deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: translateY(1px) rotate(0deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.85% { transform: translateY(-3.4px) rotate(9deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.38% { transform: translateY(1px) rotate(0deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.23% { transform: translateY(-3.4px) rotate(-9deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.77% { transform: translateY(1px) rotate(0deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.62% { transform: translateY(-3.4px) rotate(9deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.15% { transform: translateY(1px) rotate(0deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.62% { transform: translateY(1px) rotate(0deg) scale(.6); stroke-width: 3px; animation-timing-function: steps(1, end); }
  76.15% { transform: translateY(1px) rotate(0deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.69%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-nigerian-naira-playful-fx-n0 {
  0% { opacity: 0; }
  8.46% { opacity: 1; }
  88.46%, 100% { opacity: 0; }
}
@keyframes la-nigerian-naira-playful-fx-n1 {
  0% { opacity: 0; }
  15.38% { opacity: 1; }
  88.46%, 100% { opacity: 0; }
}
@keyframes la-nigerian-naira-playful-fx-n2 {
  0% { opacity: 0; }
  24.62% { opacity: 1; }
  88.46%, 100% { opacity: 0; }
}
@keyframes la-nigerian-naira-playful-fx-n3 {
  0% { opacity: 0; }
  32.31% { opacity: 1; }
  88.46%, 100% { opacity: 0; }
}
@keyframes la-nigerian-naira-playful-fx-n0-in {
  0% { transform: translate(1.6px, -9px) rotate(24deg); animation-timing-function: steps(1, end); }
  8.46% { transform: translate(1.6px, -9px) rotate(24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.92% { transform: translate(2.9px, -1.5px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25.38% { transform: translate(0.3px, 5.9px) rotate(24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.85% { transform: translate(2.9px, 13.4px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.31% { transform: translate(1.6px, 20.8px); animation-timing-function: steps(1, end); }
  77.69% { transform: translate(1.6px, 20.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.46%, 100% { transform: translate(1.6px, 21.8px) scale(0); }
}
@keyframes la-nigerian-naira-playful-fx-n1-in {
  0% { transform: translate(22.4px, -9px) rotate(-26deg); animation-timing-function: steps(1, end); }
  15.38% { transform: translate(22.4px, -9px) rotate(-26deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23.85% { transform: translate(23.7px, -1.5px) rotate(26deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.31% { transform: translate(21.1px, 5.9px) rotate(-26deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.77% { transform: translate(23.7px, 13.4px) rotate(26deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.23% { transform: translate(22.4px, 20.8px); animation-timing-function: steps(1, end); }
  77.69% { transform: translate(22.4px, 20.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.46%, 100% { transform: translate(22.4px, 21.8px) scale(0); }
}
@keyframes la-nigerian-naira-playful-fx-n2-in {
  0% { transform: translate(22px, -9px) rotate(22deg); animation-timing-function: steps(1, end); }
  24.62% { transform: translate(22px, -9px) rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.08% { transform: translate(23.3px, -2.8px) rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.54% { transform: translate(20.7px, 3.5px) rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: translate(23.3px, 9.8px) rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.46% { transform: translate(22px, 16px); animation-timing-function: steps(1, end); }
  77.69% { transform: translate(22px, 16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.46%, 100% { transform: translate(22px, 17px) scale(0); }
}
@keyframes la-nigerian-naira-playful-fx-n3-in {
  0% { transform: translate(2px, -9px) rotate(-24deg); animation-timing-function: steps(1, end); }
  32.31% { transform: translate(2px, -9px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.77% { transform: translate(3.3px, -2.8px) rotate(24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.23% { transform: translate(0.7px, 3.5px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.69% { transform: translate(3.3px, 9.8px) rotate(24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.15% { transform: translate(2px, 16px); animation-timing-function: steps(1, end); }
  77.69% { transform: translate(2px, 16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.46%, 100% { transform: translate(2px, 17px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-nigerian-naira-playful .la-nigerian-naira-playful__sign, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n0, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n1, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n2, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n3, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n0-in, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n1-in, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n2-in, .la-nigerian-naira-playful .la-nigerian-naira-playful__fx-n3-in { animation: none !important; } }
`

export function NigerianNairaPlayfulIcon({ size = 24, animate, className, ...props }: NigerianNairaPlayfulIconProps) {
  const id = `la-nigerian-naira-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-nigerian-naira-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dot`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle cx="0" cy="0" r="1.1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-nigerian-naira-playful__sign">
        <path d="M4 10h16" />
        <path d="M4 14h16" />
        <path d="M6 20V4.25a.25.25 0 0 1 .455-.143l11.09 15.786a.25.25 0 0 0 .455-.144V4" />
      </g>
      <g fill="currentColor" stroke="none">
        <g className="la-nigerian-naira-playful__fx-n0"><g className="la-nigerian-naira-playful__fx-n0-in"><path className="la-nigerian-naira-playful__fx-n0-in-art" mask={`url(#${id}-dot)`} d="M-3.4-2h6.8a.6.6 0 0 1 .6.6v2.8a.6.6 0 0 1-.6.6h-6.8a.6.6 0 0 1-.6-.6v-2.8a.6.6 0 0 1 .6-.6z" /></g></g>
        <g className="la-nigerian-naira-playful__fx-n1"><g className="la-nigerian-naira-playful__fx-n1-in"><path className="la-nigerian-naira-playful__fx-n1-in-art" mask={`url(#${id}-dot)`} d="M-3.4-2h6.8a.6.6 0 0 1 .6.6v2.8a.6.6 0 0 1-.6.6h-6.8a.6.6 0 0 1-.6-.6v-2.8a.6.6 0 0 1 .6-.6z" /></g></g>
        <g className="la-nigerian-naira-playful__fx-n2"><g className="la-nigerian-naira-playful__fx-n2-in"><path className="la-nigerian-naira-playful__fx-n2-in-art" mask={`url(#${id}-dot)`} d="M-3.4-2h6.8a.6.6 0 0 1 .6.6v2.8a.6.6 0 0 1-.6.6h-6.8a.6.6 0 0 1-.6-.6v-2.8a.6.6 0 0 1 .6-.6z" /></g></g>
        <g className="la-nigerian-naira-playful__fx-n3"><g className="la-nigerian-naira-playful__fx-n3-in"><path className="la-nigerian-naira-playful__fx-n3-in-art" mask={`url(#${id}-dot)`} d="M-3.4-2h6.8a.6.6 0 0 1 .6.6v2.8a.6.6 0 0 1-.6.6h-6.8a.6.6 0 0 1-.6-.6v-2.8a.6.6 0 0 1 .6-.6z" /></g></g>
      </g>
    </svg>
  )
}

export default NigerianNairaPlayfulIcon
