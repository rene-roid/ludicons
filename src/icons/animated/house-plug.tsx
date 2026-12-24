import { type SVGProps, useId } from 'react'

export interface HousePlugIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the mains: night comes down over the house and only the plug shows, white on the dark; the current comes up the
// cord and fills it, and the moment it is full the light in the attic flickers and stays on. Then it goes out and
// day breaks from the ground up, as in house.
const css = `
.la-house-plug .la-house-plug__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-house-plug .la-house-plug__fx-lamp { opacity: 0; }
.la-house-plug .la-house-plug__fx-charge { opacity: 0; transform: translateY(6px); }
.la-house-plug:hover .la-house-plug__fx-night, .la-house-plug.la-on .la-house-plug__fx-night { animation: la-house-plug-night 1.3s both; }
.la-house-plug:hover .la-house-plug__fx-lamp, .la-house-plug.la-on .la-house-plug__fx-lamp { animation: la-house-plug-lamp-show 1.3s both; }
.la-house-plug:hover .la-house-plug__fx-charge, .la-house-plug.la-on .la-house-plug__fx-charge { animation: la-house-plug-charge 1.3s both; }
@keyframes la-house-plug-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  1.54% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  70.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.77%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-plug-lamp-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; animation-timing-function: steps(1, end); }
  46.92% { opacity: 0; animation-timing-function: steps(1, end); }
  51.54% { opacity: 1; animation-timing-function: steps(1, end); }
  67.69%, 100% { opacity: 0; }
}
@keyframes la-house-plug-charge {
  0% { opacity: 1; transform: translate(0px, 6px); animation-timing-function: linear; }
  25.38% { opacity: 1; transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  42.31% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  93.08% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  93.85%, 100% { opacity: 0; transform: translate(0px, 6px); }
}
@media (prefers-reduced-motion: reduce) { .la-house-plug .la-house-plug__fx-night, .la-house-plug .la-house-plug__fx-lamp, .la-house-plug .la-house-plug__fx-charge { animation: none !important; } }
`

export function HousePlugIcon({ size = 24, animate, className, ...props }: HousePlugIconProps) {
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
      className={`la-house-plug${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-plug-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <clipPath id={`la-house-plug-body-${uid}`}>
          <path d="M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" />
        </clipPath>
        <mask id={`la-house-plug-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path stroke="#000" d="M10 12V8.964M14 12V8.964M12 17v2.4" strokeLinecap="butt" />
          <path stroke="#000" d="M10 10V8.964M14 10V8.964" />
          <path stroke="#000" d="M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" />
          <g clipPath={`url(#la-house-plug-body-${uid})`}>
            <path className="la-house-plug__fx-charge" fill="#000" stroke="none" d="M7 11h10v7H7z" />
          </g>
          <rect className="la-house-plug__fx-lamp" x="10.2" y="4.2" width="3.6" height="2.4" rx=".5" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-house-plug-plug-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g clipPath={`url(#la-house-plug-house-${uid})`}>
            <path className="la-house-plug__fx-night" fill="#000" stroke="none" d="M2 1h20v21H2z" />
          </g>
        </mask>
        <mask id={`la-house-plug-wall-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g clipPath={`url(#la-house-plug-cord-${uid})`}>
            <path className="la-house-plug__fx-night" fill="#000" stroke="none" d="M2 1h20v21H2z" />
          </g>
        </mask>
        <clipPath id={`la-house-plug-cord-${uid}`}>
          <path d="M10.9 15.8h2.2v3.6h-2.2z" />
        </clipPath>
      </defs>
      <g mask={`url(#la-house-plug-lit-${uid})`}>
        <g clipPath={`url(#la-house-plug-house-${uid})`}>
          <path className="la-house-plug__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g mask={`url(#la-house-plug-plug-${uid})`}>
        <path d="M10 12V8.964" />
        <path d="M14 12V8.964" />
        <path d="M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" />
      </g>
      <g mask={`url(#la-house-plug-wall-${uid})`}>
        <path d="M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" />
      </g>
    </svg>
  )
}

export default HousePlugIcon
