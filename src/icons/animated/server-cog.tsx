import { type SVGProps, useId } from 'react'

export interface ServerCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cranked up: the cog turns and drives the power round through the racks, left to right along the top one and back
// along the bottom one; they run solid with their lights blinking, and one more turn runs it out again.
const css = `
.la-server-cog__fx-on { opacity: 0; }
.la-server-cog__cog { transform-box: view-box; transform-origin: 12px 12px; }
.la-server-cog:hover .la-server-cog__fx-on, .la-server-cog.la-on .la-server-cog__fx-on { animation: la-server-cog-on 1.2s both; }
.la-server-cog:hover .la-server-cog__load1, .la-server-cog.la-on .la-server-cog__load1 { animation: la-server-cog-load1 1.2s both; }
.la-server-cog:hover .la-server-cog__load2, .la-server-cog.la-on .la-server-cog__load2 { animation: la-server-cog-load2 1.2s both; }
.la-server-cog:hover .la-server-cog__a, .la-server-cog.la-on .la-server-cog__a { animation: la-server-cog-a 1.2s both; }
.la-server-cog:hover .la-server-cog__b, .la-server-cog.la-on .la-server-cog__b { animation: la-server-cog-b 1.2s both; }
.la-server-cog:hover .la-server-cog__led1, .la-server-cog.la-on .la-server-cog__led1 { animation: la-server-cog-led1 1.2s both; }
.la-server-cog:hover .la-server-cog__led2, .la-server-cog.la-on .la-server-cog__led2 { animation: la-server-cog-led2 1.2s both; }
.la-server-cog:hover .la-server-cog__cog, .la-server-cog.la-on .la-server-cog__cog { animation: la-server-cog-cog 1.2s both; }
@keyframes la-server-cog-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  95% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-server-cog-load1 {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  5% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: none; }
  56% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-server-cog-load2 {
  0% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  24% { transform: translateX(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: none; }
  75% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-server-cog-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28% { opacity: 0; animation-timing-function: steps(1, end); }
  36% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-cog-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  36% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  52% { opacity: 0; animation-timing-function: steps(1, end); }
  60% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-cog-led1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  60.5% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-cog-led2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  85% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: rotate(180deg); }
  52% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  95.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-server-cog .la-server-cog__fx-on, .la-server-cog .la-server-cog__load1, .la-server-cog .la-server-cog__load2, .la-server-cog .la-server-cog__a, .la-server-cog .la-server-cog__b, .la-server-cog .la-server-cog__led1, .la-server-cog .la-server-cog__led2, .la-server-cog .la-server-cog__cog { animation: none !important; } }
`

export function ServerCogIcon({ size = 24, animate, className, ...props }: ServerCogIconProps) {
  const id = `la-server-cog-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-server-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}><rect className="la-server-cog__load1" x="0" y="0" width="24" height="12" /></clipPath>
        <clipPath id={`${id}-bottom`}><rect className="la-server-cog__load2" x="0" y="12" width="24" height="12" /></clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-server-cog__a" cx="6" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-cog__b" cx="18" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-cog__b" cx="6" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-cog__a" cx="18" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle cx="12" cy="12" r="6.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5" />
      <path d="M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5" />
      <path className="la-server-cog__led1" d="M6 6h.01" />
      <path className="la-server-cog__led2" d="M6 18h.01" />
      <g mask={`url(#${id}-face)`}>
        <g clipPath={`url(#${id}-top)`}><path className="la-server-cog__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /></g>
        <g clipPath={`url(#${id}-bottom)`}><path className="la-server-cog__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" /></g>
      </g>
      <g className="la-server-cog__cog">
        <path d="m10.852 14.772-.383.923" />
        <path d="M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923" />
        <path d="m13.148 9.228.383-.923" />
        <path d="m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544" />
        <path d="m14.772 10.852.923-.383" />
        <path d="m14.772 13.148.923.383" />
        <path d="m9.228 10.852-.923-.383" />
        <path d="m9.228 13.148-.923.383" />
      </g>
    </svg>
  )
}

export default ServerCogIcon
