import { useId, type SVGProps } from 'react'

export interface CircleDollarSignOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Frozen funds: the slash is pulled back and the coin and its dollar sign close up whole (stand-ins fill the cuts as
// the tip passes them); the coin is an exchange counter, as on circle-dollar-sign: the sign rolls away and a strip of
// solid gold with the other currencies struck into it comes rolling down, faster and faster, until the slash strikes
// back across it and stops it dead on the dollar, knocking the coin a pixel along the cut. Then the gold drains away
// from the cut, leaving the cut-up sign behind.
const css = `
.la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-whole, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-gold { opacity: 0; }
.la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-gap-tl, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-gap-br { opacity: 0; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__slash, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__slash { animation: la-circle-dollar-sign-off-slash 1.25s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__cut, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__cut { animation: la-circle-dollar-sign-off-cut 1.25s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__fx-gap-br, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__fx-gap-br { animation: la-circle-dollar-sign-off-gap-br 1.25s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__fx-gap-tl, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__fx-gap-tl { animation: la-circle-dollar-sign-off-gap-tl 1.25s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__fx-whole, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__fx-whole { animation: la-circle-dollar-sign-off-whole 1.25s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__fx-gold, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__fx-gold { animation: la-circle-dollar-sign-off-gold 1.25s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__reel, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__reel { animation: la-circle-dollar-sign-off-roll 1.25s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__coin, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__coin { animation: la-circle-dollar-sign-off-jolt 1.25s both; }
@keyframes la-circle-dollar-sign-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  12.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-dollar-sign-off-cut {
  0% { stroke-width: 24; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  10.69% { stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  46% { stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56% { stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  62% { stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  84% { stroke-width: 24; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-width: 24; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-dollar-sign-off-gap-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.8% { opacity: 1; animation-timing-function: steps(1, end); }
  55.55%, 100% { opacity: 0; }
}
@keyframes la-circle-dollar-sign-off-gap-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.75% { opacity: 1; animation-timing-function: steps(1, end); }
  49.01%, 100% { opacity: 0; }
}
@keyframes la-circle-dollar-sign-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.69% { opacity: 1; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; }
}
@keyframes la-circle-dollar-sign-off-gold {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; }
}
@keyframes la-circle-dollar-sign-off-roll {
  0% { transform: none; animation-timing-function: linear; }
  12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.55, 0, .85, .55); }
  54% { transform: translate(0px, 51px); animation-timing-function: steps(1, end); }
  84%, 100% { transform: none; }
}
@keyframes la-circle-dollar-sign-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translate(1px, 1px); animation-timing-function: linear; }
  61% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dollar-sign-off .la-circle-dollar-sign-off__slash, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__cut, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-gap-br, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-gap-tl, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-whole, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-gold, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__reel, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__coin { animation: none !important; } }
`

export function CircleDollarSignOffIcon({ size = 24, animate, className, ...props }: CircleDollarSignOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const id = `la-circle-dollar-sign-off-${uid}`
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
      className={`la-circle-dollar-sign-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-coin`}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
        <mask id={`${id}-struck`} maskUnits="userSpaceOnUse" x="-12" y="-60" width="48" height="100">
          <path fill="#fff" stroke="none" d="M-12 -60h48v100h-48z" />
          <g stroke="#000">
            <path d="M15 9.4a4 4 0 1 0 0 5.2M7 12h5" transform="translate(0 -17)" />
            <path d="M10 16V9.5a1 1 0 0 1 5 0M8 12h4M8 16h7" transform="translate(0 -34)" />
            <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 18V6" transform="translate(0 -51)" />
          </g>
        </mask>
        {/* the cut along the slash: it clears the gold away, and lets the cut-up sign show where the gold has gone */}
        <mask id={`${id}-gold`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-circle-dollar-sign-off__cut" stroke="#000" strokeWidth={24} pathLength={1} d="m2 2 20 20" />
        </mask>
        <mask id={`${id}-drained`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path className="la-circle-dollar-sign-off__cut" stroke="#fff" strokeWidth={24} pathLength={1} d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-circle-dollar-sign-off__coin">
        <g clipPath={`url(#${id}-coin)`}>
          <g mask={`url(#${id}-gold)`}>
            <g className="la-circle-dollar-sign-off__reel">
              <path className="la-circle-dollar-sign-off__fx-whole" d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 18V6" />
              <path className="la-circle-dollar-sign-off__fx-gold" mask={`url(#${id}-struck)`} fill="currentColor" stroke="none" d="M0 -49h24v53H0z" />
            </g>
          </g>
        </g>
        <g mask={`url(#${id}-drained)`}>
          <path d="M12 18v-2" />
          <path d="M12 6.344V6" />
          <path d="M15.414 15.414A2 2 0 0 1 14 16H8" />
          <path d="M16 8h-2.344" />
          <path d="M8.586 8.586A2 2 0 0 0 10 12h2" />
        </g>
        <path d="M19.071 19.071A1 1 0 0 1 4.93 4.93" />
        <path d="M8.357 2.687a10 10 0 0 1 12.956 12.956" />
        <path className="la-circle-dollar-sign-off__fx-gap-tl" d="M4.93 4.93A10 10 0 0 1 8.357 2.687" />
        <path className="la-circle-dollar-sign-off__fx-gap-br" d="M21.313 15.643A10 10 0 0 1 19.071 19.071" />
      </g>
      <path className="la-circle-dollar-sign-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CircleDollarSignOffIcon
