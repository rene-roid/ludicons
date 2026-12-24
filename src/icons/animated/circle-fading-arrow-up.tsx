import { type SVGProps, useId } from 'react'

export interface CircleFadingArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, then sent up: the progress ring winds back and whirls a full turn while the arrow is pulled down; as the
// ring stops ink floods up through it and arrow after arrow shoots up, white on black (circle-arrow-up), until the
// last one brakes in the middle and the ink has run out over the top.
const css = `
.la-circle-fading-arrow-up .la-circle-fading-arrow-up__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-arrow-up .la-circle-fading-arrow-up__fx-ink { opacity: 0; }
.la-circle-fading-arrow-up .la-circle-fading-arrow-up__fx-next { opacity: 0; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__ring, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__ring { animation: la-circle-fading-arrow-up-spin 1.5s both; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__run, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__run { animation: la-circle-fading-arrow-up-run 1.5s both; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__fx-ink, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__fx-ink { animation: la-circle-fading-arrow-up-ink 1.5s both; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__fx-next, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__fx-next { animation: la-circle-fading-arrow-up-next-show 1.5s both; }
@keyframes la-circle-fading-arrow-up-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  7.33% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  41.33% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  41.4%, 100% { transform: none; }
}
@keyframes la-circle-fading-arrow-up-run {
  0% { transform: none; animation-timing-function: linear; }
  22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.67% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  82% { transform: translate(0px, -30px); animation-timing-function: linear; }
  93.33% { transform: translate(0px, -30px); animation-timing-function: steps(1, end); }
  93.4%, 100% { transform: none; }
}
@keyframes la-circle-fading-arrow-up-ink {
  0% { transform: translate(0px, 24px); opacity: 0; animation-timing-function: steps(1, end); }
  38.67% { transform: translate(0px, 24px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.67% { transform: none; opacity: 1; animation-timing-function: linear; }
  75.33% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.67% { transform: translate(0px, -23px); opacity: 1; animation-timing-function: steps(1, end); }
  93%, 100% { transform: none; opacity: 0; }
}
@keyframes la-circle-fading-arrow-up-next-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.33% { opacity: 1; animation-timing-function: steps(1, end); }
  93.4%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-arrow-up .la-circle-fading-arrow-up__ring, .la-circle-fading-arrow-up .la-circle-fading-arrow-up__run, .la-circle-fading-arrow-up .la-circle-fading-arrow-up__fx-ink, .la-circle-fading-arrow-up .la-circle-fading-arrow-up__fx-next { animation: none !important; } }
`

export function CircleFadingArrowUpIcon({ size = 24, animate, className, ...props }: CircleFadingArrowUpIconProps) {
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
      className={`la-circle-fading-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-circle-fading-arrow-up-outside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10.5" fill="#fff" stroke="none" />
          <path className="la-circle-fading-arrow-up__fx-ink" fill="#000" stroke="none" d="M0 0h24v24H0z" />
        </mask>
        <mask id={`la-circle-fading-arrow-up-cutout-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="11" fill="#fff" stroke="none" />
          <g className="la-circle-fading-arrow-up__run" stroke="#000">
            <path d="m16 12-4-4-4 4M12 16V8" />
            <path d="m16 12-4-4-4 4M12 16V8" transform="translate(0 15)" />
            <path d="m16 12-4-4-4 4M12 16V8" transform="translate(0 30)" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-circle-fading-arrow-up-outside-${uid})`}>
        <g className="la-circle-fading-arrow-up__run">
          <path d="m16 12-4-4-4 4" />
          <path d="M12 16V8" />
          <path className="la-circle-fading-arrow-up__fx-next" d="m16 12-4-4-4 4M12 16V8" transform="translate(0 15)" />
          <path className="la-circle-fading-arrow-up__fx-next" d="m16 12-4-4-4 4M12 16V8" transform="translate(0 30)" />
        </g>
      </g>
      <g mask={`url(#la-circle-fading-arrow-up-cutout-${uid})`}>
        <path className="la-circle-fading-arrow-up__fx-ink" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
      <g className="la-circle-fading-arrow-up__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
    </svg>
  )
}

export default CircleFadingArrowUpIcon
