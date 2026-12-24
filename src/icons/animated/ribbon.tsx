import { type SVGProps, useId } from 'react'

export interface RibbonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The band is laid: ink runs along the ribbon from one tail, up and round the loop, and down the other tail, so you see how it is folded;
// it holds for a beat and runs off the same way. The ink is one wide stroke, clipped to the ribbon.
const css = `
.la-ribbon .la-ribbon__fx-ink { opacity: 0; }
.la-ribbon:hover .la-ribbon__fold, .la-ribbon.la-on .la-ribbon__fold { animation: la-ribbon-fold 0.96s both; }
.la-ribbon:hover .la-ribbon__arch, .la-ribbon.la-on .la-ribbon__arch { animation: la-ribbon-arch 0.96s both; }
.la-ribbon:hover .la-ribbon__fx-ink, .la-ribbon.la-on .la-ribbon__fx-ink { animation: la-ribbon-ink 0.96s both; }
@keyframes la-ribbon-fold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.54% { opacity: 0; animation-timing-function: steps(1, end); }
  76.04%, 100% { opacity: 1; }
}
@keyframes la-ribbon-arch {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 1; }
}
@keyframes la-ribbon-ink {
  0% { opacity: 0; stroke-dasharray: 1.02 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  1.04% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  43.75%, 56.25% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  93.75% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  94.27%, 100% { opacity: 0; stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-ribbon .la-ribbon__fold, .la-ribbon .la-ribbon__arch, .la-ribbon .la-ribbon__fx-ink { animation: none !important; } }
`

export function RibbonIcon({ size = 24, animate, className, ...props }: RibbonIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-ribbon-fold-${uid}`
  const bandId = `la-ribbon-band-${uid}`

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
      className={`la-ribbon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bandId}>
          <path clipRule="evenodd" d="M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422zzM12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22z" />
        </clipPath>
        <mask id={foldId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.4} d="M9.35 14.53 12 11.22M12 18l2.57-3.5M7.4 7.7a7 7 0 0 1 9.2 0" />
        </mask>
      </defs>
      <g mask={`url(#${foldId})`}>
        <g clipPath={`url(#${bandId})`}>
          <path className="la-ribbon__fx-ink" pathLength={1} strokeWidth={7} strokeLinecap="butt" d="M5.5 22.5 14.6 11C17.4 7.4 16.2 4.4 12 4.4S6.6 7.4 9.4 11L18.5 22.5" />
        </g>
      </g>
      <path d="M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22" />
      <path className="la-ribbon__fold" d="m12 18 2.57-3.5" />
      <path className="la-ribbon__arch" d="M6.243 9.016a7 7 0 0 1 11.507-.009" />
      <path className="la-ribbon__fold" d="M9.35 14.53 12 11.22" />
      <path d="M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z" />
    </svg>
  )
}

export default RibbonIcon
