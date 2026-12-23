import { useId, type SVGProps } from 'react'

export interface IceSkateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thin ice: the skate lands a jump, the ice cracks under it, it stands dead still, and then goes straight through with a splash,
// right up to its cuff, before it shoots back out of the water.
const css = `
.la-ice-skate { overflow: visible; }
.la-ice-skate .la-ice-skate__fx-crack, .la-ice-skate .la-ice-skate__fx-water, .la-ice-skate .la-ice-skate__fx-drop-a, .la-ice-skate .la-ice-skate__fx-drop-b, .la-ice-skate .la-ice-skate__fx-drop-c { opacity: 0; }
.la-ice-skate:hover .la-ice-skate__skate, .la-ice-skate.la-on .la-ice-skate__skate { animation: la-ice-skate-skate 1.4s both; }
.la-ice-skate:hover .la-ice-skate__fx-crack, .la-ice-skate.la-on .la-ice-skate__fx-crack { animation: la-ice-skate-fx-crack 1.4s both; }
.la-ice-skate:hover .la-ice-skate__fx-water, .la-ice-skate.la-on .la-ice-skate__fx-water { animation: la-ice-skate-fx-water 1.4s both; }
.la-ice-skate:hover .la-ice-skate__fx-drop-a, .la-ice-skate.la-on .la-ice-skate__fx-drop-a { animation: la-ice-skate-fx-drop-a 1.4s both; }
.la-ice-skate:hover .la-ice-skate__fx-drop-b, .la-ice-skate.la-on .la-ice-skate__fx-drop-b { animation: la-ice-skate-fx-drop-b 1.4s both; }
.la-ice-skate:hover .la-ice-skate__fx-drop-c, .la-ice-skate.la-on .la-ice-skate__fx-drop-c { animation: la-ice-skate-fx-drop-c 1.4s both; }
@keyframes la-ice-skate-skate {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.57% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.71% { transform: none; animation-timing-function: linear; }
  31.43% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.71% { transform: translateY(14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.43% { transform: translateY(12.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.29% { transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.14% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.86% { transform: none; }
  100% { transform: none; }
}
@keyframes la-ice-skate-fx-crack {
  0% { opacity: 0; stroke-dasharray: .2 2; animation-timing-function: steps(1, end); }
  15.71% { opacity: 1; stroke-dasharray: .2 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  35.71% { opacity: 0; stroke-dasharray: 1.05 2; }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-ice-skate-fx-water {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  35.71% { opacity: 1; transform: none; animation-timing-function: linear; }
  77.86% { opacity: 1; transform: translateX(-8px); animation-timing-function: steps(1, end); }
  78.21% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-ice-skate-fx-drop-a {
  0% { opacity: 0; transform: translate(1px, 9px); animation-timing-function: steps(1, end); }
  37.14% { opacity: 1; transform: translate(1px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.29% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.14% { opacity: 1; transform: translate(-1.5px, 9px); animation-timing-function: steps(1, end); }
  62.86% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-ice-skate-fx-drop-b {
  0% { opacity: 0; transform: translate(-1px, 10px); animation-timing-function: steps(1, end); }
  37.14% { opacity: 1; transform: translate(-1px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.57% { opacity: 1; transform: translate(1.5px, 9px); animation-timing-function: steps(1, end); }
  64.29% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-ice-skate-fx-drop-c {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  41.07% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.29% { opacity: 1; transform: translate(1px, 12px); animation-timing-function: steps(1, end); }
  65% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ice-skate .la-ice-skate__skate, .la-ice-skate .la-ice-skate__fx-crack, .la-ice-skate .la-ice-skate__fx-water, .la-ice-skate .la-ice-skate__fx-drop-a, .la-ice-skate .la-ice-skate__fx-drop-b, .la-ice-skate .la-ice-skate__fx-drop-c { animation: none !important; } }
`

export function IceSkateIcon({ size = 24, animate, className, ...props }: IceSkateIconProps) {
  const uid = `la-ice-skate-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-ice-skate${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-surface`}><path d="M-6-12h36v35.3H-6z" /></clipPath>
        <clipPath id={`${uid}-pool`}><path d="M-1 19h26v7H-1z" /></clipPath>
      </defs>
      <path className="la-ice-skate__fx-crack" pathLength={1} strokeWidth={1.6} d="M11 25l-2 2 2.5 1.5L10 31" />
      <path className="la-ice-skate__fx-crack" pathLength={1} strokeWidth={1.6} d="M8 25l-4 1.5.5 2.5-4 1" />
      <path className="la-ice-skate__fx-crack" pathLength={1} strokeWidth={1.6} d="M14 25l3.5 1.5-.5 2.5 4.5 1" />
      <g fill="currentColor" stroke="none">
        <path className="la-ice-skate__fx-drop-a" d="M3.5 10.5c1.3 1.7 2 2.7 2 3.7a2 2 0 0 1-4 0c0-1 .7-2 2-3.7z" />
        <path className="la-ice-skate__fx-drop-b" d="M20.5 9.5c1.3 1.7 2 2.7 2 3.7a2 2 0 0 1-4 0c0-1 .7-2 2-3.7z" />
        <path className="la-ice-skate__fx-drop-c" d="M15.5 5.5c1.2 1.5 1.8 2.5 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-.9.6-1.9 1.8-3.4z" />
      </g>
      <g clipPath={`url(#${uid}-surface)`}>
        <g className="la-ice-skate__skate">
          <path d="M12 3 6.45 4.585A2 2 0 0 0 5 6.51V16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2 3 3 0 0 0-1.8-2.8L12 11l-3 1" />
          <path d="M12 2v9" />
          <path d="M12 7 9 8" />
          <path d="M16 18v4" />
          <path d="M3 22h14c2.1 0 3.9-1.1 5-2.7" />
          <path d="M8 18v4" />
        </g>
      </g>
      <g clipPath={`url(#${uid}-pool)`}>
        <path className="la-ice-skate__fx-water" d="M-3 22.5q2-1.6 4 0t4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0" />
      </g>
    </svg>
  )
}

export default IceSkateIcon
