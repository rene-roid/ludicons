import { type SVGProps, useId } from 'react'

export interface HeartOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of love: the slash is pulled back, the heart heals whole, fills up with love and gives one strong beat; before
// the second the slash strikes down through it, the heart stops dead and the love drains away along the cut.
const css = `
.la-heart-off .la-heart-off__fx-br { opacity: 0; }
.la-heart-off .la-heart-off__fx-tl { opacity: 0; }
.la-heart-off .la-heart-off__fx-love { transform: translate(0px, 21px); opacity: 0; }
.la-heart-off .la-heart-off__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-off .la-heart-off__fx-cut { opacity: 0; }
.la-heart-off:hover .la-heart-off__slash, .la-heart-off.la-on .la-heart-off__slash { animation: la-heart-off-slash 1.25s both; }
.la-heart-off:hover .la-heart-off__fx-br, .la-heart-off.la-on .la-heart-off__fx-br { animation: la-heart-off-br-show 1.25s both; }
.la-heart-off:hover .la-heart-off__fx-tl, .la-heart-off.la-on .la-heart-off__fx-tl { animation: la-heart-off-tl-show 1.25s both; }
.la-heart-off:hover .la-heart-off__fx-love, .la-heart-off.la-on .la-heart-off__fx-love { animation: la-heart-off-love 1.25s both; }
.la-heart-off:hover .la-heart-off__heart, .la-heart-off.la-on .la-heart-off__heart { animation: la-heart-off-beat 1.25s both; }
.la-heart-off:hover .la-heart-off__fx-cut, .la-heart-off.la-on .la-heart-off__fx-cut { animation: la-heart-off-drain 1.25s both; }
@keyframes la-heart-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  13.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  13.68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  58%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-heart-off-br-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.2% { opacity: 1; animation-timing-function: steps(1, end); }
  55.68%, 100% { opacity: 0; }
}
@keyframes la-heart-off-tl-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.4% { opacity: 1; animation-timing-function: steps(1, end); }
  52.4%, 100% { opacity: 0; }
}
@keyframes la-heart-off-love {
  0% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: linear; }
  14.4% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.4% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: linear; }
  93.5% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: steps(1, end); }
  93.6%, 100% { transform: translate(0px, 21px); opacity: 1; }
}
@keyframes la-heart-off-beat {
  0% { transform: none; animation-timing-function: linear; }
  29.6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.2% { transform: scale(0.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.4% { transform: scale(1.07); animation-timing-function: linear; }
  45.6% { transform: scale(1.07); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.2%, 100% { transform: none; }
}
@keyframes la-heart-off-drain {
  0% { stroke-width: 5.2; stroke-dasharray: 45.3 90; stroke-dashoffset: 40; opacity: 0; animation-timing-function: steps(1, end); }
  46% { stroke-width: 5.2; stroke-dasharray: 45.3 90; stroke-dashoffset: 40; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  58% { stroke-width: 5.2; stroke-dasharray: 45.3 90; stroke-dashoffset: 8; opacity: 1; animation-timing-function: linear; }
  62% { stroke-width: 5.2; stroke-dasharray: 45.3 90; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  93% { stroke-width: 25; stroke-dasharray: 45.3 90; stroke-dashoffset: 0; opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { stroke-width: 25; stroke-dasharray: 45.3 90; stroke-dashoffset: 0; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-off .la-heart-off__slash, .la-heart-off .la-heart-off__fx-br, .la-heart-off .la-heart-off__fx-tl, .la-heart-off .la-heart-off__fx-love, .la-heart-off .la-heart-off__heart, .la-heart-off .la-heart-off__fx-cut { animation: none !important; } }
`

export function HeartOffIcon({ size = 24, animate, className, ...props }: HeartOffIconProps) {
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
      className={`la-heart-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-heart-off-inside-${uid}`}>
          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        </clipPath>
        <mask id={`la-heart-off-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-heart-off__fx-cut" stroke="#000" d="m-4-4 32 32" />
        </mask>
      </defs>
      <g mask={`url(#la-heart-off-clear-${uid})`}>
        <g className="la-heart-off__heart">
          <g clipPath={`url(#la-heart-off-inside-${uid})`}>
            <path className="la-heart-off__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
          </g>
        </g>
      </g>
      <g className="la-heart-off__heart">
        <path d="M10.5 4.893a5.5 5.5 0 0 1 1.091.931.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 1.872-1.002 3.356-2.187 4.655" />
        <path d="m16.967 16.967-3.459 3.346a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 2.747-4.761" />
        <path className="la-heart-off__fx-tl" d="M4.747 4.739A5.5 5.5 0 0 1 10.5 4.893" />
        <path className="la-heart-off__fx-br" d="M19.813 14.155C19.55 14.44 19.28 14.72 19 15L16.967 16.967" />
      </g>
      <path className="la-heart-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default HeartOffIcon
