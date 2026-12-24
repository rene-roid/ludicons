import { type SVGProps, useId } from 'react'

export interface ShrubIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Topiary: garden shears snip their way across the bush, clippings drop, and what they leave behind is a rabbit
// with two long ears. It sits there a moment, and then fresh growth swallows it up into a plain bush again.
const css = `
.la-shrub { overflow: visible; }
.la-shrub .la-shrub__fx-shears { opacity: 0; transform-box: view-box; transform-origin: 12px 5px; }
.la-shrub .la-shrub__blade-a { transform-box: view-box; transform-origin: 12px 5px; }
.la-shrub .la-shrub__blade-b { transform-box: view-box; transform-origin: 12px 5px; }
.la-shrub .la-shrub__fx-rabbit { opacity: 0; }
.la-shrub .la-shrub__fx-growth { opacity: 0; transform-box: view-box; transform-origin: 12px 17px; }
.la-shrub .la-shrub__fx-bit-1 { opacity: 0; transform-box: view-box; transform-origin: 6px 8px; }
.la-shrub .la-shrub__fx-bit-3 { opacity: 0; transform-box: view-box; transform-origin: 19px 9px; }
.la-shrub:hover .la-shrub__cut, .la-shrub.la-on .la-shrub__cut { animation: la-shrub-cut 1.32s both; }
.la-shrub:hover .la-shrub__keep, .la-shrub.la-on .la-shrub__keep { animation: la-shrub-keep 1.32s both; }
.la-shrub:hover .la-shrub__fx-shears, .la-shrub.la-on .la-shrub__fx-shears { animation: la-shrub-fx-shears 1.32s both; }
.la-shrub:hover .la-shrub__blade-a, .la-shrub.la-on .la-shrub__blade-a { animation: la-shrub-blade-a 1.32s both; }
.la-shrub:hover .la-shrub__blade-b, .la-shrub.la-on .la-shrub__blade-b { animation: la-shrub-blade-b 1.32s both; }
.la-shrub:hover .la-shrub__fx-rabbit, .la-shrub.la-on .la-shrub__fx-rabbit { animation: la-shrub-fx-rabbit 1.32s both; }
.la-shrub:hover .la-shrub__bush, .la-shrub.la-on .la-shrub__bush { animation: la-shrub-bush 1.32s both; }
.la-shrub:hover .la-shrub__trunk, .la-shrub.la-on .la-shrub__trunk { animation: la-shrub-trunk 1.32s both; }
.la-shrub:hover .la-shrub__fx-growth, .la-shrub.la-on .la-shrub__fx-growth { animation: la-shrub-fx-growth 1.32s both; }
.la-shrub:hover .la-shrub__fx-bit-1, .la-shrub.la-on .la-shrub__fx-bit-1 { animation: la-shrub-fx-bit-1 1.32s both; }
.la-shrub:hover .la-shrub__fx-bit-3, .la-shrub.la-on .la-shrub__fx-bit-3 { animation: la-shrub-fx-bit-3 1.32s both; }
@keyframes la-shrub-cut {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.48% { transform: translateX(24px); animation-timing-function: steps(1, end); }
  76.52% { transform: none; }
  100% { transform: none; }
}
@keyframes la-shrub-keep {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.48% { transform: translateX(24px); animation-timing-function: steps(1, end); }
  76.52% { transform: none; }
  100% { transform: none; }
}
@keyframes la-shrub-fx-shears {
  0% { opacity: 0; transform: translate(-9px, -1px) scale(.4); animation-timing-function: steps(1, end); }
  5.3% { opacity: 1; transform: translate(-9px, -1px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.64% { opacity: 1; transform: translate(-8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.48% { opacity: 1; transform: translate(9px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.06% { opacity: 1; transform: translate(12px, -2px) scale(.3); animation-timing-function: steps(1, end); }
  56.14% { opacity: 0; transform: translate(-9px, -1px) scale(.4); }
  100% { opacity: 0; transform: translate(-9px, -1px) scale(.4); }
}
@keyframes la-shrub-blade-a {
  0% { transform: none; animation-timing-function: steps(1, end); }
  14.39% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.56% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.11% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.27% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.82% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.98% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.53% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.7% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: none; }
  100% { transform: none; }
}
@keyframes la-shrub-blade-b {
  0% { transform: none; animation-timing-function: steps(1, end); }
  14.39% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.56% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.11% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.27% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.82% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.98% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.53% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.7% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: none; }
  100% { transform: none; }
}
@keyframes la-shrub-fx-rabbit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.39% { opacity: 1; animation-timing-function: steps(1, end); }
  85.61% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-shrub-bush {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  85.61% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-shrub-trunk {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  72.73% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-shrub-fx-growth {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  72.73% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.61% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  96.21% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-shrub-fx-bit-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  22.73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.39% { opacity: 1; transform: translate(-2px, 12px) rotate(120deg); animation-timing-function: steps(1, end); }
  39.47% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-shrub-fx-bit-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.58% { opacity: 1; transform: translate(2px, 11px) rotate(-120deg); animation-timing-function: steps(1, end); }
  57.65% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shrub .la-shrub__cut, .la-shrub .la-shrub__keep, .la-shrub .la-shrub__fx-shears, .la-shrub .la-shrub__blade-a, .la-shrub .la-shrub__blade-b, .la-shrub .la-shrub__fx-rabbit, .la-shrub .la-shrub__bush, .la-shrub .la-shrub__trunk, .la-shrub .la-shrub__fx-growth, .la-shrub .la-shrub__fx-bit-1, .la-shrub .la-shrub__fx-bit-3 { animation: none !important; } }
`

export function ShrubIcon({ size = 24, animate, className, ...props }: ShrubIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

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
      className={`la-shrub${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shrub-cut-${uid}`}>
          <rect className="la-shrub__cut" x="-24" y="-4" width="24" height="32" />
        </clipPath>
        <clipPath id={`la-shrub-keep-${uid}`}>
          <rect className="la-shrub__keep" x="0" y="-4" width="26" height="32" />
        </clipPath>
      </defs>
      <g className="la-shrub__trunk">
        <path d="M12 22v-5.172a2 2 0 0 0-.586-1.414L9.5 13.5" />
        <path d="M14.5 14.5 12 17" />
      </g>
      <g clipPath={`url(#la-shrub-keep-${uid})`}>
        <path className="la-shrub__bush" d="M17 8.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0z" />
      </g>
      <g clipPath={`url(#la-shrub-cut-${uid})`}>
        <path className="la-shrub__fx-rabbit" d="M9.7 9.6C7.5 7.5 6.3 4.5 7.3 3.1 8.5 1.6 10.9 3.9 11.4 8.7h1.2C13.1 3.9 15.5 1.6 16.7 3.1 17.7 4.5 16.5 7.5 14.3 9.6A6 5.5 0 0 1 14 20H10A6 5.5 0 0 1 9.7 9.6z" />
      </g>
      <path className="la-shrub__fx-growth" fill="currentColor" d="M17 8.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0z" />
      <path className="la-shrub__fx-bit-1" fill="currentColor" stroke="none" d="M4 8.5 7 6l1 3-3 1.5z" />
      <path className="la-shrub__fx-bit-3" fill="currentColor" stroke="none" d="M17 8.5 20 7l1 3-3 1z" />
      <g className="la-shrub__fx-shears">
        <g className="la-shrub__blade-a">
          <path className="la-shrub__fx-shears-a" fill="currentColor" strokeWidth={1} d="M10.9 5.5 13.3 4.8 13.9 13.5z" />
          <path className="la-shrub__fx-shears-grip-a" strokeWidth={1.5} d="M12 5 10.6 2.6a1.7 1.7 0 1 1 1-.8" />
        </g>
        <g className="la-shrub__blade-b">
          <path className="la-shrub__fx-shears-b" fill="currentColor" strokeWidth={1} d="M13.1 5.5 10.7 4.8 10.1 13.5z" />
          <path className="la-shrub__fx-shears-grip-b" strokeWidth={1.5} d="M12 5 13.4 2.6a1.7 1.7 0 1 0-1-.8" />
        </g>
      </g>
    </svg>
  )
}

export default ShrubIcon
