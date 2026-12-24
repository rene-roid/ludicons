import { useId, type SVGProps } from 'react'

export interface PandaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Black and white: its markings come in, ink opening out in both ears and round both eyes; it looks like a real
// panda for a beat, and the markings draw back to the lines.
const css = `
.la-panda .la-panda__fx-ear { opacity: 0; }
.la-panda .la-panda__left { transform-box: view-box; transform-origin: 6px 6px; }
.la-panda .la-panda__right { transform-box: view-box; transform-origin: 18px 6px; }
.la-panda:hover .la-panda__left, .la-panda.la-on .la-panda__left { animation: la-panda-left 1.1s both; }
.la-panda:hover .la-panda__right, .la-panda.la-on .la-panda__right { animation: la-panda-left 1.1s both; }
.la-panda:hover .la-panda__fx-ear, .la-panda.la-on .la-panda__fx-ear { animation: la-panda-ear 1.1s both; }
.la-panda:hover .la-panda__eyes, .la-panda.la-on .la-panda__eyes { animation: la-panda-eyes 1.1s both; }
@keyframes la-panda-left {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 62% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95% { transform: scale(0); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-panda-ear {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; }
}
@keyframes la-panda-eyes {
  0%, 8% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 62% { stroke-width: 4.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-panda .la-panda__left, .la-panda .la-panda__right, .la-panda .la-panda__fx-ear, .la-panda .la-panda__eyes { animation: none !important; } }
`

export function PandaIcon({ size = 24, animate, className, ...props }: PandaIconProps) {
  const id = `la-panda-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-panda${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-head`}><path d="M2 14.5C2 19.47 6.48 22 12 22s10-2.53 10-7.5a10 10 0 0 0-1.3-4.83 4.5 4.5 0 1 0-7.05-5.5 8 8 0 0 0-3.3 0 4.5 4.5 0 1 0-7.04 5.5A10 10 0 0 0 2 14.5" /></clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <circle cx="12" cy="12.6" r="7.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-head)`}>
        <g mask={`url(#${id}-face)`}>
          <g className="la-panda__left">
            <circle className="la-panda__fx-ear" cx="5.5" cy="5.5" r="6.5" fill="currentColor" stroke="none" />
          </g>
          <g className="la-panda__right">
            <circle className="la-panda__fx-ear" cx="18.5" cy="5.5" r="6.5" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path d="M11.25 17.25h1.5L12 18z" />
      <path d="M17.902 6.599a8 8 0 0 0-.5-.5" />
      <path d="M2 14.5C2 19.47 6.48 22 12 22s10-2.53 10-7.5a10 10 0 0 0-1.3-4.83 4.5 4.5 0 1 0-7.05-5.5 8 8 0 0 0-3.3 0 4.5 4.5 0 1 0-7.04 5.5A10 10 0 0 0 2 14.5" />
      <path d="M6.099 6.599a8 8 0 0 1 .5-.5" />
      <g className="la-panda__eyes">
        <path d="m15 12 2 2" />
        <path d="m9 12-2 2" />
      </g>
    </svg>
  )
}

export default PandaIcon
