import { type SVGProps, useId } from 'react'

export interface ShareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shared: the box loads up solid, the arrow crouches and shoots off with everything in it, and what comes back is a
// heart: it pops up over the box, beats twice and drops in, and the next arrow rises out.
const css = `
.la-share { overflow: visible; }
.la-share .la-share__fx-full, .la-share .la-share__fx-heart, .la-share .la-share__fx-shaft, .la-share .la-share__fx-head { opacity: 0; }
.la-share .la-share__fx-heart { transform-box: view-box; transform-origin: 12px 8px; }
.la-share:hover .la-share__arrow, .la-share.la-on .la-share__arrow { animation: la-share-arrow 1.2s both; }
.la-share:hover .la-share__box, .la-share.la-on .la-share__box { animation: la-share-box 1.2s both; }
.la-share:hover .la-share__fx-full, .la-share.la-on .la-share__fx-full { animation: la-share-full 1.2s both; }
.la-share:hover .la-share__level, .la-share.la-on .la-share__level { animation: la-share-level 1.2s both; }
.la-share:hover .la-share__fx-heart, .la-share.la-on .la-share__fx-heart { animation: la-share-heart 1.2s both; }
.la-share:hover .la-share__fx-shaft, .la-share.la-on .la-share__fx-shaft { animation: la-share-shaft 1.2s both; }
.la-share:hover .la-share__fx-head, .la-share.la-on .la-share__fx-head { animation: la-share-head 1.2s both; }
@keyframes la-share-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.25% { opacity: 1; transform: translateY(1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.17% { opacity: 1; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  34.25% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-share-box {
  0% { transform: none; animation-timing-function: linear; }
  22.08% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.33% { transform: none; animation-timing-function: linear; }
  73.75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33%, 100% { transform: none; }
}
@keyframes la-share-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  35%, 100% { opacity: 0; }
}
@keyframes la-share-level {
  0% { transform: translateY(11px); animation-timing-function: linear; }
  1.67% { transform: translateY(11px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.92% { transform: none; animation-timing-function: linear; }
  23.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.17% { transform: translateY(-12px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-share-heart {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  35.42% { opacity: 1; transform: translateY(3px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17% { opacity: 1; transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.42% { opacity: 1; transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.83% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  75.92%, 100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-share-shaft {
  0% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  77.5% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .04; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-share-head {
  0% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  77.5% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-share .la-share__arrow, .la-share .la-share__box, .la-share .la-share__fx-full, .la-share .la-share__level, .la-share .la-share__fx-heart, .la-share .la-share__fx-shaft, .la-share .la-share__fx-head { animation: none !important; } }
`

export function ShareIcon({ size = 24, animate, className, ...props }: ShareIconProps) {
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
      className={`la-share${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-share-fill-${uid}`}><rect className="la-share__level" x="0" y="12" width="24" height="11" /></clipPath>
        <clipPath id={`la-share-floor-${uid}`}><path d="M0-20h24v41.5H0z" /></clipPath>
      </defs>
      <path className="la-share__arrow" d="M12 2v13" />
      <path className="la-share__arrow" d="m16 6-4-4-4 4" />
      <g clipPath={`url(#la-share-floor-${uid})`}>
        <path className="la-share__fx-shaft" pathLength={1} d="M12 15V2" />
        <path className="la-share__fx-head" d="m16 6-4-4-4 4" />
        <path className="la-share__fx-heart" fill="currentColor" d="M12 11.6l-4-3.9a2.55 2.55 0 0 1 3.6-3.6l.4.4.4-.4a2.55 2.55 0 0 1 3.6 3.6z" />
      </g>
      <g className="la-share__box">
        <g clipPath={`url(#la-share-fill-${uid})`}>
          <path className="la-share__fx-full" fill="currentColor" d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8z" />
        </g>
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      </g>
    </svg>
  )
}

export default ShareIcon
