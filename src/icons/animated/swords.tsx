import { useId, type SVGProps } from 'react'

export interface SwordsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blades crossed: the two swords are drawn apart, strike together with one spark over the crossing, and ease back to
// their rest.
const css = `
.la-swords { overflow: visible; }
.la-swords .la-swords__fx-spark-a { transform-origin: 0 0; }
.la-swords__a { transform-box: view-box; transform-origin: 17.5px 17.5px; }
.la-swords__b { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-swords .la-swords__fx-blade, .la-swords .la-swords__fx-spark-a { opacity: 0; }
.la-swords:hover .la-swords__a, .la-swords.la-on .la-swords__a { animation: la-swords-a .95s both; }
.la-swords:hover .la-swords__b, .la-swords.la-on .la-swords__b { animation: la-swords-b .95s both; }
.la-swords:hover .la-swords__tip, .la-swords.la-on .la-swords__tip { animation: la-swords-tip .95s both; }
.la-swords:hover .la-swords__fx-blade, .la-swords.la-on .la-swords__fx-blade { animation: la-swords-blade .95s both; }
.la-swords:hover .la-swords__fx-spark-a, .la-swords.la-on .la-swords__fx-spark-a { animation: la-swords-spark-a .95s both; }
@keyframes la-swords-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  28%, 33% { transform: translate(0.6px, .8px) rotate(30deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 54% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-swords-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  28%, 33% { transform: translate(-0.6px, .8px) rotate(-30deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 54% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-swords-tip {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  88% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-swords-blade {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  88% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-swords-spark-a {
  0% { opacity: 0; transform: translate(12px, 5px) scale(0); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translate(12px, 5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { opacity: 1; transform: translate(12px, 4.2px) scale(.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82% { opacity: 1; transform: translate(12px, 4.2px) scale(0); animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 0; transform: translate(12px, 5px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-swords .la-swords__a, .la-swords .la-swords__b, .la-swords .la-swords__tip, .la-swords .la-swords__fx-blade, .la-swords .la-swords__fx-spark-a { animation: none !important; } }
`

export function SwordsIcon({ size = 24, animate, className, ...props }: SwordsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-swords-behind-${uid}`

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
      className={`la-swords${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-swords__a" d="M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5" fill="black" stroke="black" strokeWidth={6} />
        </mask>
      </defs>
      {/* the whole blade, which passes behind the other sword */}
      <g mask={`url(#${behindId})`}>
        <g className="la-swords__b">
          <path className="la-swords__fx-blade" d="M9 18 20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0-1.414.586L6 15" />
        </g>
      </g>
      <g className="la-swords__b">
        <path className="la-swords__tip" d="m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586" />
        <path d="m5 14 4 4" />
        <path d="m5 21-2-2" />
        <path d="M7.5 16.5 4 20" />
      </g>
      <g className="la-swords__a">
        <path d="m13 19 6-6" />
        <path d="M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5" />
        <path d="m16 16 4 4" />
        <path d="m19 21 2-2" />
      </g>
      <path className="la-swords__fx-spark-a" fill="currentColor" stroke="none" d="M0-4C.5-1.2 1.2-.5 4 0 1.2.5.5 1.2 0 4-.5 1.2-1.2.5-4 0-1.2-.5-.5-1.2 0-4z" />
    </svg>
  )
}

export default SwordsIcon
