import { useId, type SVGProps } from 'react'

export interface FileMusicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It plays: the quaver's flag swings up into a beam and a second note drops off the end of it; the two are a real tune now,
// heads inked in solid, and they hop to it, one, two, three; then the beam folds back into a flag.
// The fold makes way for the hops.
const css = `
.la-file-music__fx-beam { transform-box: view-box; transform-origin: 8px 13px; }
.la-file-music__fx-stem, .la-file-music__fx-beam, .la-file-music__fx-second { opacity: 0; }
.la-file-music:hover .la-file-music__fold, .la-file-music.la-on .la-file-music__fold { animation: la-file-music-fold 1.2s both; }
.la-file-music:hover .la-file-music__notes, .la-file-music.la-on .la-file-music__notes { animation: la-file-music-hop 1.2s both; }
.la-file-music:hover .la-file-music__quaver, .la-file-music.la-on .la-file-music__quaver { animation: la-file-music-gone 1.2s both; }
.la-file-music:hover .la-file-music__head, .la-file-music.la-on .la-file-music__head { animation: la-file-music-ink 1.2s both; }
.la-file-music:hover .la-file-music__fx-stem, .la-file-music.la-on .la-file-music__fx-stem { animation: la-file-music-on-stem 1.2s both; }
.la-file-music:hover .la-file-music__fx-beam, .la-file-music.la-on .la-file-music__fx-beam { animation: la-file-music-beam 1.2s both; }
.la-file-music:hover .la-file-music__fx-second, .la-file-music.la-on .la-file-music__fx-second { animation: la-file-music-second 1.2s both; }
.la-file-music:hover .la-file-music__fx-second-drop, .la-file-music.la-on .la-file-music__fx-second-drop { animation: la-file-music-drop 1.2s both; }
@keyframes la-file-music-fold {
  0%, 2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-file-music-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 0; animation-timing-function: steps(1, end); }
  95% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-music-on-stem {
  0%, 2.9% { opacity: 0; }
  3%, 95% { opacity: 1; }
  95.1%, 100% { opacity: 0; }
}
@keyframes la-file-music-beam {
  0% { opacity: 0; transform: rotate(26.17deg); stroke-dasharray: .39 2; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: rotate(26.17deg); stroke-dasharray: .39 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17%, 80% { opacity: 1; transform: rotate(-13deg); stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95% { opacity: 1; transform: rotate(26.17deg); stroke-dasharray: .39 2; animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: rotate(26.17deg); stroke-dasharray: .39 2; }
}
@keyframes la-file-music-second {
  0%, 13% { opacity: 0; }
  13.1%, 82.5% { opacity: 1; }
  82.6%, 100% { opacity: 0; }
}
@keyframes la-file-music-drop {
  0%, 13% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  24%, 74% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  83%, 100% { transform: translateY(-6px); }
}
@keyframes la-file-music-ink {
  0%, 24% { fill: transparent; animation-timing-function: steps(1, end); }
  24.1%, 78% { fill: currentColor; animation-timing-function: linear; }
  84%, 100% { fill: transparent; }
}
@keyframes la-file-music-hop {
  0% { transform: none; animation-timing-function: linear; }
  26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-music .la-file-music__fold, .la-file-music .la-file-music__notes, .la-file-music .la-file-music__quaver, .la-file-music .la-file-music__head, .la-file-music .la-file-music__fx-stem, .la-file-music .la-file-music__fx-beam, .la-file-music .la-file-music__fx-second, .la-file-music .la-file-music__fx-second-drop { animation: none !important; } }
`

export function FileMusicIcon({ size = 24, animate, className, ...props }: FileMusicIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-music${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-music-under-${id}`}><path d="M0 11.4h24V24H0z" /></clipPath>
      </defs>
      <path d="M11.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v10.35" />
      <path className="la-file-music__fold" pathLength={1} d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file-music__notes">
        <path className="la-file-music__quaver" d="M8 20v-7l3 1.474" />
        <path className="la-file-music__fx-stem" d="M8 20v-7" />
        <path className="la-file-music__fx-beam" pathLength={1} d="M8 13h8.6" />
        <circle className="la-file-music__head" cx="6" cy="20" r="2" />
        <g className="la-file-music__fx-second">
          <g clipPath={`url(#la-file-music-under-${id})`}>
            <g className="la-file-music__fx-second-drop">
              <path className="la-file-music__fx-second-stem" d="M16.4 11.2V18" />
              <circle className="la-file-music__fx-second-head" cx="14.4" cy="18" r="2" fill="currentColor" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default FileMusicIcon
