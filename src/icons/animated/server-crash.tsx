import { type SVGProps, useId } from 'react'

export interface ServerCrashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crash: the racks run solid with their lights blinking faster and faster while the bolt is drawn up out of them; it
// strikes back down between them, they go dead and are knocked askew with smoke coming out, and then they are set
// straight again.
const css = `
.la-server-crash { overflow: visible; }
.la-server-crash__fx-on { opacity: 0; }
.la-server-crash__fx-puff1, .la-server-crash__fx-puff2 { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-server-crash__rack1 { transform-box: view-box; transform-origin: 20px 8px; }
.la-server-crash__rack2 { transform-box: view-box; transform-origin: 4px 16px; }
.la-server-crash:hover .la-server-crash__fx-on, .la-server-crash.la-on .la-server-crash__fx-on { animation: la-server-crash-on 1.2s both; }
.la-server-crash:hover .la-server-crash__load1, .la-server-crash.la-on .la-server-crash__load1 { animation: la-server-crash-load1 1.2s both; }
.la-server-crash:hover .la-server-crash__load2, .la-server-crash.la-on .la-server-crash__load2 { animation: la-server-crash-load2 1.2s both; }
.la-server-crash:hover .la-server-crash__a, .la-server-crash.la-on .la-server-crash__a { animation: la-server-crash-a 1.2s both; }
.la-server-crash:hover .la-server-crash__b, .la-server-crash.la-on .la-server-crash__b { animation: la-server-crash-b 1.2s both; }
.la-server-crash:hover .la-server-crash__led, .la-server-crash.la-on .la-server-crash__led { animation: la-server-crash-led 1.2s both; }
.la-server-crash:hover .la-server-crash__rack1, .la-server-crash.la-on .la-server-crash__rack1 { animation: la-server-crash-rack1 1.2s both; }
.la-server-crash:hover .la-server-crash__rack2, .la-server-crash.la-on .la-server-crash__rack2 { animation: la-server-crash-rack2 1.2s both; }
.la-server-crash:hover .la-server-crash__bolt, .la-server-crash.la-on .la-server-crash__bolt { animation: la-server-crash-bolt 1.2s both; }
.la-server-crash:hover .la-server-crash__fx-puff1, .la-server-crash.la-on .la-server-crash__fx-puff1 { animation: la-server-crash-puff1 1.2s both; }
.la-server-crash:hover .la-server-crash__fx-puff2, .la-server-crash.la-on .la-server-crash__fx-puff2 { animation: la-server-crash-puff2 1.2s both; }
@keyframes la-server-crash-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  42% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-server-crash-load1 {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  3% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: none; }
  100% { transform: none; }
}
@keyframes la-server-crash-load2 {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  7% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: none; }
  100% { transform: none; }
}
@keyframes la-server-crash-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  17% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 1; animation-timing-function: steps(1, end); }
  37% { opacity: 0; animation-timing-function: steps(1, end); }
  42% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-crash-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  22% { opacity: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  37% { opacity: 1; animation-timing-function: steps(1, end); }
  42% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-crash-led {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-crash-rack1 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(0px, -1.5px) rotate(-8deg); }
  74% { transform: translate(0px, -1.5px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92% { transform: none; }
  100% { transform: none; }
}
@keyframes la-server-crash-rack2 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(0px, 1px) rotate(7deg); }
  74% { transform: translate(0px, 1px) rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92% { transform: none; }
  100% { transform: none; }
}
@keyframes la-server-crash-bolt {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  6% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translate(3px, -22px); animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; transform: translate(3px, -22px); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translate(3px, -22px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-server-crash-puff1 {
  0% { opacity: 0; transform: translate(0px, 1px) scale(0.6); animation-timing-function: steps(1, end); }
  47% { opacity: 1; transform: translate(0px, 1px) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { opacity: 1; transform: translate(-0.5px, -3px); }
  76% { opacity: 0; transform: translate(-1px, -6px) scale(1.15); }
  100% { opacity: 0; transform: translate(-1px, -6px) scale(1.15); }
}
@keyframes la-server-crash-puff2 {
  0% { opacity: 0; transform: translate(0px, 1px) scale(0.6); animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: translate(0px, 1px) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(0.5px, -3px); }
  80% { opacity: 0; transform: translate(1px, -6px) scale(1.15); }
  100% { opacity: 0; transform: translate(1px, -6px) scale(1.15); }
}
@media (prefers-reduced-motion: reduce) { .la-server-crash .la-server-crash__fx-on, .la-server-crash .la-server-crash__load1, .la-server-crash .la-server-crash__load2, .la-server-crash .la-server-crash__a, .la-server-crash .la-server-crash__b, .la-server-crash .la-server-crash__led, .la-server-crash .la-server-crash__rack1, .la-server-crash .la-server-crash__rack2, .la-server-crash .la-server-crash__bolt, .la-server-crash .la-server-crash__fx-puff1, .la-server-crash .la-server-crash__fx-puff2 { animation: none !important; } }
`

export function ServerCrashIcon({ size = 24, animate, className, ...props }: ServerCrashIconProps) {
  const id = `la-server-crash-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-server-crash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}><rect className="la-server-crash__load1" x="0" y="0" width="24" height="12" /></clipPath>
        <clipPath id={`${id}-bottom`}><rect className="la-server-crash__load2" x="0" y="12" width="24" height="12" /></clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-server-crash__a" cx="6" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-crash__b" cx="18" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-crash__b" cx="6" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-crash__a" cx="18" cy="18" r="1.3" fill="#000" stroke="none" />
          <path className="la-server-crash__bolt" d="m13 6-4 6h6l-4 6" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <g className="la-server-crash__rack1">
        <path d="M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
        <path className="la-server-crash__led" d="M6 6h.01" />
      </g>
      <g className="la-server-crash__rack2">
        <path d="M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2" />
        <path className="la-server-crash__led" d="M6 18h.01" />
      </g>
      <g mask={`url(#${id}-face)`}>
        <g clipPath={`url(#${id}-top)`}><path className="la-server-crash__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /></g>
        <g clipPath={`url(#${id}-bottom)`}><path className="la-server-crash__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" /></g>
      </g>
      <path className="la-server-crash__fx-puff1" d="M6-3c-3-2 3-4 0-6" />
      <path className="la-server-crash__fx-puff2" d="M12.5-3.5c-3-2 3-4 0-6" />
      <path className="la-server-crash__bolt" d="m13 6-4 6h6l-4 6" />
    </svg>
  )
}

export default ServerCrashIcon
