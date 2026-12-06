import type { SVGProps } from 'react'

export interface BowArrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Archery: the arrow is drawn back along its own line, pulling the string into a V while both limbs flex toward
// the archer; it holds at full draw, trembling, then lets fly: the arrow shoots off into the distance at the
// top-right (shrinking into its tip), the string snaps past straight and twangs out, and a fresh arrow is nocked
// and slid into place. While the arrow is away, an __fx grip closes the gap Lucide leaves in the bow for the
// shaft (the arc both limbs lie on), so the empty bow reads as a whole bow, not a broken one.
// The limbs and the string are __fx stand-ins (Lucide draws each limb and its half of the string as one path):
// each limb rotates about its grip end, and each half of the string rotates about its tip with a scaleX along
// its own direction, keyframed so its loose end stays on the arrow's nock. The string halves run to the nock
// point, cut back with a dash to Lucide's gap at rest: they reach the nock as the draw starts (so the string is
// whole while the arrow is away) and pull back to the gap as the fresh arrow slides in.
const css = `
.la-bow-arrow__limb-u { transform-box: view-box; transform-origin: 12.92px 5.43px; }
.la-bow-arrow__limb-l { transform-box: view-box; transform-origin: 18.575px 11.082px; }
.la-bow-arrow__string-u { transform-box: view-box; transform-origin: 3.29px 6.29px; }
.la-bow-arrow__string-l { transform-box: view-box; transform-origin: 17.709px 20.706px; }
.la-bow-arrow__arrow { transform-box: view-box; transform-origin: 21px 3px; }
.la-bow-arrow__fx-part, .la-bow-arrow__fx-grip { opacity: 0; }
.la-bow-arrow:hover .la-bow-arrow__fx-grip, .la-bow-arrow.la-on .la-bow-arrow__fx-grip { animation: la-bow-arrow-grip 1.3s steps(1, end) both; }
.la-bow-arrow:hover .la-bow-arrow__bow, .la-bow-arrow.la-on .la-bow-arrow__bow { animation: la-bow-arrow-hide 1.3s steps(1, end) both; }
.la-bow-arrow:hover .la-bow-arrow__fx-part, .la-bow-arrow.la-on .la-bow-arrow__fx-part { animation: la-bow-arrow-show 1.3s steps(1, end) both; }
.la-bow-arrow:hover .la-bow-arrow__limb-u, .la-bow-arrow.la-on .la-bow-arrow__limb-u { animation: la-bow-arrow-flex-u 1.3s both; }
.la-bow-arrow:hover .la-bow-arrow__limb-l, .la-bow-arrow.la-on .la-bow-arrow__limb-l { animation: la-bow-arrow-flex-l 1.3s both; }
.la-bow-arrow:hover .la-bow-arrow__string-u, .la-bow-arrow.la-on .la-bow-arrow__string-u { animation: la-bow-arrow-string-u 1.3s both; }
.la-bow-arrow:hover .la-bow-arrow__string-l, .la-bow-arrow.la-on .la-bow-arrow__string-l { animation: la-bow-arrow-string-l 1.3s both; }
.la-bow-arrow:hover .la-bow-arrow__arrow, .la-bow-arrow.la-on .la-bow-arrow__arrow { animation: la-bow-arrow-shoot 1.3s both; }
@keyframes la-bow-arrow-hide {
  0% { opacity: 1; }
  0.5%, 99% { opacity: 0; }
  99.5%, 100% { opacity: 1; }
}
@keyframes la-bow-arrow-show {
  0% { opacity: 0; }
  0.5%, 99% { opacity: 1; }
  99.5%, 100% { opacity: 0; }
}
@keyframes la-bow-arrow-grip {
  0%, 48.46% { opacity: 0; }
  49.23%, 66.15% { opacity: 1; }
  66.92%, 100% { opacity: 0; }
}
@keyframes la-bow-arrow-flex-u {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  23.08% { transform: rotate(-4.05deg); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  32.31% { transform: rotate(-5.7deg); animation-timing-function: ease-in-out; }
  36.15% { transform: rotate(-6.15deg); animation-timing-function: ease-in-out; }
  39.62% { transform: rotate(-5.55deg); animation-timing-function: ease-in-out; }
  43.08% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  46.15% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  49.62% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  54.23% { transform: rotate(-1.8deg); animation-timing-function: ease-in-out; }
  58.85% { transform: rotate(1.05deg); animation-timing-function: ease-in-out; }
  63.46% { transform: rotate(-0.45deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  69.23% { transform: none; animation-timing-function: linear; }
  76.15% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  89.23%, 100% { transform: none; }
}
@keyframes la-bow-arrow-flex-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  23.08% { transform: rotate(4.05deg); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  32.31% { transform: rotate(5.7deg); animation-timing-function: ease-in-out; }
  36.15% { transform: rotate(6.15deg); animation-timing-function: ease-in-out; }
  39.62% { transform: rotate(5.55deg); animation-timing-function: ease-in-out; }
  43.08% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  46.15% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  49.62% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  54.23% { transform: rotate(1.8deg); animation-timing-function: ease-in-out; }
  58.85% { transform: rotate(-1.05deg); animation-timing-function: ease-in-out; }
  63.46% { transform: rotate(0.45deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  69.23% { transform: none; animation-timing-function: linear; }
  76.15% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  89.23%, 100% { transform: none; }
}
@keyframes la-bow-arrow-string-u {
  0% { transform: none; stroke-dasharray: 0.515 2.1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  23.08% { transform: rotate(57.819deg) scaleX(0.958) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  32.31% { transform: rotate(63.301deg) scaleX(0.948) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  36.15% { transform: rotate(64.817deg) scaleX(0.945) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  39.62% { transform: rotate(62.797deg) scaleX(0.948) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  43.08% { transform: rotate(64.31deg) scaleX(0.946) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  46.15% { transform: none; stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  49.62% { transform: rotate(36.172deg) scaleX(1.043) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  54.23% { transform: rotate(50.576deg) scaleX(0.979) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  58.85% { transform: rotate(41.843deg) scaleX(1.014) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  63.46% { transform: rotate(46.375deg) scaleX(0.994) rotate(-45deg); stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  69.23% { transform: none; stroke-dasharray: 1 2.1; animation-timing-function: linear; }
  68.46% { transform: none; stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  84.62%, 99.5% { transform: none; stroke-dasharray: 0.515 2.1; }
  100% { transform: none; stroke-dasharray: none; }
}
@keyframes la-bow-arrow-string-l {
  0% { transform: none; stroke-dasharray: 0.515 2.1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  23.08% { transform: rotate(-147.838deg) scaleX(0.958) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  32.31% { transform: rotate(-153.322deg) scaleX(0.948) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  36.15% { transform: rotate(-154.839deg) scaleX(0.945) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  39.62% { transform: rotate(-152.819deg) scaleX(0.948) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  43.08% { transform: rotate(-154.333deg) scaleX(0.946) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  46.15% { transform: none; stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  49.62% { transform: rotate(-126.179deg) scaleX(1.043) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  54.23% { transform: rotate(-140.591deg) scaleX(0.979) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  58.85% { transform: rotate(-131.853deg) scaleX(1.014) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: ease-in-out; }
  63.46% { transform: rotate(-136.388deg) scaleX(0.994) rotate(135.012deg); stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  69.23% { transform: none; stroke-dasharray: 1 2.1; animation-timing-function: linear; }
  68.46% { transform: none; stroke-dasharray: 1 2.1; animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  84.62%, 99.5% { transform: none; stroke-dasharray: 0.515 2.1; }
  100% { transform: none; stroke-dasharray: none; }
}
@keyframes la-bow-arrow-shoot {
  0% { transform: translate(0px, 0px) scale(1); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  32.31% { transform: translate(-1.9px, 1.9px) scale(1); opacity: 1; animation-timing-function: ease-in-out; }
  36.15% { transform: translate(-2.05px, 2.05px) scale(1); opacity: 1; animation-timing-function: ease-in-out; }
  39.62% { transform: translate(-1.85px, 1.85px) scale(1); opacity: 1; animation-timing-function: ease-in-out; }
  43.08% { transform: translate(-2px, 2px) scale(1); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  45.38% { transform: translate(0px, 0px) scale(.72); opacity: 1; animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  57.69% { transform: translate(0px, 0px) scale(.05); opacity: 1; animation-timing-function: steps(1, end); }
  58.46%, 65.38% { transform: translate(-2px, 2px) scale(1); opacity: 0; animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  68.46% { opacity: 1; }
  84.62%, 100% { transform: translate(0px, 0px) scale(1); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-bow-arrow .la-bow-arrow__bow, .la-bow-arrow .la-bow-arrow__fx-part, .la-bow-arrow .la-bow-arrow__limb-u, .la-bow-arrow .la-bow-arrow__limb-l, .la-bow-arrow .la-bow-arrow__string-u, .la-bow-arrow .la-bow-arrow__string-l, .la-bow-arrow .la-bow-arrow__arrow, .la-bow-arrow .la-bow-arrow__fx-grip { animation: none !important; } }
`

export function BowArrowIcon({ size = 24, animate, className, ...props }: BowArrowIconProps) {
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
      className={`la-bow-arrow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bow-arrow__arrow">
        <path d="M17 3h4v4" />
        <path d="M7 14a1.7 1.7 0 0 0-1.207.5l-2.646 2.646A.5.5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5.5 0 0 0 .854.354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0-1-1z" />
        <path d="M9.707 14.293 21 3" />
      </g>
      <g className="la-bow-arrow__bow">
        <path d="M18.575 11.082a13 13 0 0 1 1.048 9.027 1.17 1.17 0 0 1-1.914.597L14 17" />
        <path d="M7 10 3.29 6.29a1.17 1.17 0 0 1 .6-1.91 13 13 0 0 1 9.03 1.05" />
      </g>
      <path className="la-bow-arrow__fx-grip" d="M12.92 5.43A13 13 0 0 1 18.575 11.082" />
      <g className="la-bow-arrow__limb-u">
        <path className="la-bow-arrow__fx-part" d="M3.29 6.29a1.17 1.17 0 0 1 .6-1.91 13 13 0 0 1 9.03 1.05" />
        <g className="la-bow-arrow__string-u">
          <path className="la-bow-arrow__fx-part" pathLength={1} d="M3.29 6.29 10.5 13.5" />
        </g>
      </g>
      <g className="la-bow-arrow__limb-l">
        <path className="la-bow-arrow__fx-part" d="M18.575 11.082a13 13 0 0 1 1.048 9.027 1.17 1.17 0 0 1-1.914.597" />
        <g className="la-bow-arrow__string-l">
          <path className="la-bow-arrow__fx-part" pathLength={1} d="M17.709 20.706 10.5 13.5" />
        </g>
      </g>
    </svg>
  )
}

export default BowArrowIcon
