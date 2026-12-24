import { type SVGProps, useId } from 'react'

export interface UngroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ungrouped, group the other way round: the two shapes slide together into one solid piece with a selection frame
// round it; a cursor clicks on it, the frame bursts and each shape goes its own way, one of them in tow of the
// cursor.
const css = `
.la-ungroup { overflow: visible; }
.la-ungroup .la-ungroup__fx-solid-a { opacity: 0; }
.la-ungroup .la-ungroup__fx-solid-b { opacity: 0; }
.la-ungroup .la-ungroup__fx-frame { opacity: 0; }
.la-ungroup .la-ungroup__fx-frame { opacity: 0; }
.la-ungroup .la-ungroup__fx-cursor { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-ungroup:hover .la-ungroup__a, .la-ungroup.la-on .la-ungroup__a { animation: la-ungroup-a 1.15s both; }
.la-ungroup:hover .la-ungroup__fx-solid-a, .la-ungroup.la-on .la-ungroup__fx-solid-a { animation: la-ungroup-solid-a-show 1.15s both; }
.la-ungroup:hover .la-ungroup__b, .la-ungroup.la-on .la-ungroup__b { animation: la-ungroup-b 1.15s both; }
.la-ungroup:hover .la-ungroup__fx-solid-b, .la-ungroup.la-on .la-ungroup__fx-solid-b { animation: la-ungroup-solid-b-show 1.15s both; }
.la-ungroup:hover .la-ungroup__fx-frame, .la-ungroup.la-on .la-ungroup__fx-frame { animation: la-ungroup-frame-show 1.15s both; }
.la-ungroup:hover .la-ungroup__fx-frame-tl, .la-ungroup.la-on .la-ungroup__fx-frame-tl { animation: la-ungroup-tl 1.15s both; }
.la-ungroup:hover .la-ungroup__fx-frame-tr, .la-ungroup.la-on .la-ungroup__fx-frame-tr { animation: la-ungroup-tr 1.15s both; }
.la-ungroup:hover .la-ungroup__fx-frame-br, .la-ungroup.la-on .la-ungroup__fx-frame-br { animation: la-ungroup-br 1.15s both; }
.la-ungroup:hover .la-ungroup__fx-frame-bl, .la-ungroup.la-on .la-ungroup__fx-frame-bl { animation: la-ungroup-bl 1.15s both; }
.la-ungroup:hover .la-ungroup__fx-cursor, .la-ungroup.la-on .la-ungroup__fx-cursor { animation: la-ungroup-cursor 1.15s both; }
@keyframes la-ungroup-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.39% { transform: translate(2px, 2px); animation-timing-function: linear; }
  42.61% { transform: translate(2px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39%, 100% { transform: none; }
}
@keyframes la-ungroup-solid-a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.78% { opacity: 1; animation-timing-function: steps(1, end); }
  76.52%, 100% { opacity: 0; }
}
@keyframes la-ungroup-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.39% { transform: translate(-2px, -2px); animation-timing-function: linear; }
  42.61% { transform: translate(-2px, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.39%, 100% { transform: none; }
}
@keyframes la-ungroup-solid-b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.78% { opacity: 1; animation-timing-function: steps(1, end); }
  81.74%, 100% { opacity: 0; }
}
@keyframes la-ungroup-frame-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.26% { opacity: 1; animation-timing-function: steps(1, end); }
  52.17%, 100% { opacity: 0; }
}
@keyframes la-ungroup-tl {
  0% { transform: translate(2px, 2px); animation-timing-function: linear; }
  18.26% { transform: translate(1.5px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.09% { transform: none; animation-timing-function: linear; }
  42.61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.17%, 100% { transform: translate(-3.2px, -3.2px); }
}
@keyframes la-ungroup-tr {
  0% { transform: translate(-2px, 2px); animation-timing-function: linear; }
  18.26% { transform: translate(-1.5px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.09% { transform: none; animation-timing-function: linear; }
  42.61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.17%, 100% { transform: translate(3.2px, -3.2px); }
}
@keyframes la-ungroup-br {
  0% { transform: translate(-2px, -2px); animation-timing-function: linear; }
  18.26% { transform: translate(-1.5px, -1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.09% { transform: none; animation-timing-function: linear; }
  42.61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.17%, 100% { transform: translate(3.2px, 3.2px); }
}
@keyframes la-ungroup-bl {
  0% { transform: translate(2px, -2px); animation-timing-function: linear; }
  18.26% { transform: translate(1.5px, -1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.09% { transform: none; animation-timing-function: linear; }
  42.61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.17%, 100% { transform: translate(-3.2px, 3.2px); }
}
@keyframes la-ungroup-cursor {
  0% { opacity: 0; transform: translate(27px, 25px) scale(0.8); animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; transform: translate(27px, 25px) scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78% { opacity: 1; transform: translate(14px, 14.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.13% { opacity: 1; transform: translate(14px, 14.5px) scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.61% { opacity: 1; transform: translate(14px, 14.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.39% { opacity: 1; transform: translate(16px, 16.5px); animation-timing-function: linear; }
  64.35% { opacity: 1; transform: translate(16px, 16.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.26% { opacity: 1; transform: translate(27px, 28px) scale(0.8); animation-timing-function: steps(1, end); }
  78.35%, 100% { opacity: 0; transform: translate(27px, 28px) scale(0.8); }
}
@media (prefers-reduced-motion: reduce) { .la-ungroup .la-ungroup__a, .la-ungroup .la-ungroup__fx-solid-a, .la-ungroup .la-ungroup__b, .la-ungroup .la-ungroup__fx-solid-b, .la-ungroup .la-ungroup__fx-frame, .la-ungroup .la-ungroup__fx-frame-tl, .la-ungroup .la-ungroup__fx-frame-tr, .la-ungroup .la-ungroup__fx-frame-br, .la-ungroup .la-ungroup__fx-frame-bl, .la-ungroup .la-ungroup__fx-cursor { animation: none !important; } }
`

export function UngroupIcon({ size = 24, animate, className, ...props }: UngroupIconProps) {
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
      className={`la-ungroup${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-ungroup-halo-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path className="la-ungroup__fx-cursor" fill="#000" stroke="#000" strokeWidth={4} d="M0 0 2.8 8.2 4.6 4.6 8.2 2.8z" />
        </mask>
      </defs>
      <g mask={`url(#la-ungroup-halo-${uid})`}>
        <g className="la-ungroup__a">
          <rect x="3" y="3" width="10" height="7" rx="2" />
          <rect className="la-ungroup__fx-solid-a" x="3" y="3" width="10" height="7" rx="2" fill="currentColor" />
        </g>
        <g className="la-ungroup__b">
          <rect x="11" y="14" width="10" height="7" rx="2" />
          <rect className="la-ungroup__fx-solid-b" x="11" y="14" width="10" height="7" rx="2" fill="currentColor" />
        </g>
        <g className="la-ungroup__fx-frame" strokeWidth={1.6}>
          <path className="la-ungroup__fx-frame-tl" d="M1.6 7V1.6H7" />
          <path className="la-ungroup__fx-frame-tr" d="M17 1.6h5.4V7" />
          <path className="la-ungroup__fx-frame-br" d="M22.4 17v5.4H17" />
          <path className="la-ungroup__fx-frame-bl" d="M7 22.4H1.6V17" />
        </g>
      </g>
      <path className="la-ungroup__fx-cursor" fill="currentColor" strokeWidth={1.2} d="M0 0 2.8 8.2 4.6 4.6 8.2 2.8z" />
    </svg>
  )
}

export default UngroupIcon
