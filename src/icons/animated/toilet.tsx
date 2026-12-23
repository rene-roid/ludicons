import { useId, type SVGProps } from 'react'

export interface ToiletIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A proper flush: the cistern fills up, the lid flips open, and all that water rushes down into the bowl, where it swirls
// and splashes before it gurgles away and the lid claps shut.
const css = `
.la-toilet .la-toilet__fx-tank { opacity: 0; }
.la-toilet .la-toilet__fx-bowl { opacity: 0; }
.la-toilet .la-toilet__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 17.2px 12px; }
.la-toilet .la-toilet__fx-drop-1 { opacity: 0; }
.la-toilet .la-toilet__fx-drop-2 { opacity: 0; }
.la-toilet:hover .la-toilet__fx-tank, .la-toilet.la-on .la-toilet__fx-tank { animation: la-toilet-tank 1.2s both; }
.la-toilet:hover .la-toilet__fx-bowl, .la-toilet.la-on .la-toilet__fx-bowl { animation: la-toilet-bowl 1.2s both; }
.la-toilet:hover .la-toilet__fx-lid, .la-toilet.la-on .la-toilet__fx-lid { animation: la-toilet-lid 1.2s both; }
.la-toilet:hover .la-toilet__fx-drop-1, .la-toilet.la-on .la-toilet__fx-drop-1 { animation: la-toilet-drop-1 1.2s both; }
.la-toilet:hover .la-toilet__fx-drop-2, .la-toilet.la-on .la-toilet__fx-drop-2 { animation: la-toilet-drop-2 1.2s both; }
@keyframes la-toilet-tank {
  0% { opacity: 1; transform: translate(-3px, 11px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { opacity: 1; transform: translate(-1px, 1px); animation-timing-function: linear; }
  33.33% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67% { opacity: 1; transform: translate(-3px, 11px); }
  100% { opacity: 1; transform: translate(-3px, 11px); }
}
@keyframes la-toilet-bowl {
  0% { opacity: 1; transform: translate(-12px, 7px); animation-timing-function: linear; }
  39.17% { opacity: 1; transform: translate(-12px, 7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: linear; }
  68.33% { opacity: 1; transform: translate(-1px, 0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67% { opacity: 1; transform: translate(0px, 7px); }
  100% { opacity: 1; transform: translate(0px, 7px); }
}
@keyframes la-toilet-lid {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { opacity: 1; transform: rotate(-74deg); animation-timing-function: linear; }
  75% { opacity: 1; transform: rotate(-74deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  86.75% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-toilet-drop-1 {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { opacity: 1; transform: translate(0.5px, -7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33% { opacity: 1; transform: translate(0.9px, -1px); animation-timing-function: steps(1, end); }
  68.42% { opacity: 0; transform: translate(0.9px, -1px); }
  100% { opacity: 0; transform: translate(0.9px, -1px); }
}
@keyframes la-toilet-drop-2 {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  60.83% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67% { opacity: 1; transform: translate(0px, -4.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.5% { opacity: 1; transform: translate(0px, -1px); animation-timing-function: steps(1, end); }
  82.58% { opacity: 0; transform: translate(0px, -1px); }
  100% { opacity: 0; transform: translate(0px, -1px); }
}
@media (prefers-reduced-motion: reduce) { .la-toilet .la-toilet__fx-tank, .la-toilet .la-toilet__fx-bowl, .la-toilet .la-toilet__fx-lid, .la-toilet .la-toilet__fx-drop-1, .la-toilet .la-toilet__fx-drop-2 { animation: none !important; } }
`

export function ToiletIcon({ size = 24, animate, className, ...props }: ToiletIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const tankId = `la-toilet-tank-${uid}`
  const bowlId = `la-toilet-bowl-${uid}`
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
      className={`la-toilet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={tankId}><path d="M4 3h10v10H4z" /></clipPath>
        <clipPath id={bowlId}><path d="M3.5 11v2A4.5 4.5 0 0 0 8 17.5h8a4.5 4.5 0 0 0 4.5-5H7V11z" /></clipPath>
      </defs>
      {/* the water: a full cistern that pours into the bowl */}
      <g clipPath={`url(#${tankId})`}><path className="la-toilet__fx-tank" fill="currentColor" stroke="none" d="M0 4q1.5-1.4 3 0t3 0 3 0 3 0 3 0 3 0 3 0V16H0z" /></g>
      <g clipPath={`url(#${bowlId})`}><path className="la-toilet__fx-bowl" fill="currentColor" stroke="none" d="M0 12q1.5-1.6 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0V20H0z" /></g>
      <path d="M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18" />
      <path d="M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8" />
      <path className="la-toilet__fx-lid" d="M17.2 12H21" />
      <circle className="la-toilet__fx-drop-1" fill="currentColor" stroke="none" cx="21.2" cy="10" r="1.4" />
      <circle className="la-toilet__fx-drop-2" fill="currentColor" stroke="none" cx="21.4" cy="10" r="1.2" />
    </svg>
  )
}

export default ToiletIcon
