import { type SVGProps, useId } from 'react'

export interface PilcrowPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A funny bird: the mark fills up with ink, an eye opens in it and a beak pops out of the front, the two stems are its long thin legs; it blinks, runs like
// mad, stops, and is a pilcrow again.
// The legs are stand-ins with knees, computed so the feet stay on the ground line.
const css = `
.la-pilcrow-playful .la-pilcrow-playful__fx-legs, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-a, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-b { opacity: 0; }
.la-pilcrow-playful .la-pilcrow-playful__fx-ink { transform: scale(0); transform-box: view-box; transform-origin: 12px 8.5px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-eye { transform: scale(0); transform-box: view-box; transform-origin: 9px 7.6px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-beak { opacity: 0; transform-box: view-box; transform-origin: 5.6px 8.6px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-legs-a { transform-box: view-box; transform-origin: 13px 13px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-legs-a2 { transform-box: view-box; transform-origin: 13.8px 16.5px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-legs-a3 { transform-box: view-box; transform-origin: 13px 20px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-legs-b { transform-box: view-box; transform-origin: 17px 13px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-legs-b2 { transform-box: view-box; transform-origin: 17.8px 16.5px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-legs-b3 { transform-box: view-box; transform-origin: 17px 20px; }
.la-pilcrow-playful:hover .la-pilcrow-playful__stems, .la-pilcrow-playful.la-on .la-pilcrow-playful__stems { animation: la-pilcrow-playful-stems 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs { animation: la-pilcrow-playful-legs 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs-a, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs-a { animation: la-pilcrow-playful-legs-a 1.45s linear both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs-b, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs-b { animation: la-pilcrow-playful-legs-b 1.45s linear both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__bird, .la-pilcrow-playful.la-on .la-pilcrow-playful__bird { animation: la-pilcrow-playful-bird 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-ink, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-ink { animation: la-pilcrow-playful-ink 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-eye, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-eye { animation: la-pilcrow-playful-eye 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-beak, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-beak { animation: la-pilcrow-playful-beak 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs-a2, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs-a2 { animation: la-pilcrow-playful-legs-a2 1.45s linear both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs-a3, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs-a3 { animation: la-pilcrow-playful-legs-a3 1.45s linear both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs-b2, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs-b2 { animation: la-pilcrow-playful-legs-b2 1.45s linear both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs-b3, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs-b3 { animation: la-pilcrow-playful-legs-b3 1.45s linear both; }
@keyframes la-pilcrow-playful-stems {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.28% { opacity: 0; animation-timing-function: steps(1, end); }
  87.6%, 100% { opacity: 1; }
}
@keyframes la-pilcrow-playful-legs {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.28% { opacity: 1; animation-timing-function: steps(1, end); }
  87.6%, 100% { opacity: 0; }
}
@keyframes la-pilcrow-playful-legs-a {
  0%, 8.28% { opacity: 1; transform: translate(0px, -.18px) rotate(12.9deg); }
  16%, 24.83% { opacity: 1; transform: none; }
  27.59% { opacity: 1; transform: rotate(-12deg); }
  30.34% { opacity: 1; transform: rotate(-35deg); }
  34.48% { opacity: 1; transform: rotate(-56deg); }
  37.24% { opacity: 1; transform: rotate(-27deg); }
  40% { opacity: 1; transform: rotate(14deg); }
  45.52% { opacity: 1; transform: none; }
  51.03% { opacity: 1; transform: rotate(-38deg); }
  55.17% { opacity: 1; transform: rotate(-56deg); }
  56.55% { opacity: 1; transform: rotate(-46deg); }
  60.69% { opacity: 1; transform: rotate(14deg); }
  66.21% { opacity: 1; transform: none; }
  71.72% { opacity: 1; transform: rotate(-38deg); }
  75.86% { opacity: 1; transform: rotate(-56deg); }
  80% { opacity: 1; transform: rotate(-8deg); }
  82.76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { opacity: 1; transform: translate(0px, -.18px) rotate(12.9deg); }
}
@keyframes la-pilcrow-playful-legs-b {
  0%, 8.28% { opacity: 1; transform: translate(0px, -.18px) rotate(12.9deg); }
  16%, 24.83% { opacity: 1; transform: none; }
  26.21%, 27.59% { opacity: 1; transform: rotate(-14deg); }
  30.34% { opacity: 1; transform: rotate(18deg); }
  35.86% { opacity: 1; transform: rotate(-7deg); }
  40% { opacity: 1; transform: rotate(-33deg); }
  45.52% { opacity: 1; transform: rotate(-56deg); }
  48.28% { opacity: 1; transform: rotate(-17deg); }
  51.03% { opacity: 1; transform: rotate(21deg); }
  56.55% { opacity: 1; transform: rotate(-7deg); }
  60.69% { opacity: 1; transform: rotate(-33deg); }
  66.21% { opacity: 1; transform: rotate(-56deg); }
  68.97% { opacity: 1; transform: rotate(-17deg); }
  71.72% { opacity: 1; transform: rotate(21deg); }
  78.62% { opacity: 1; transform: rotate(-14deg); }
  84.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { opacity: 1; transform: translate(0px, -.18px) rotate(12.9deg); }
}
@keyframes la-pilcrow-playful-bird {
  0%, 24.83% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  30% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  35.17% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  40.34% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  45.52% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  50.69% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  55.86% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  61.03% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  66.21% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  71.38% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  76.55%, 100% { transform: none; }
}
@keyframes la-pilcrow-playful-ink {
  0%, 0.69% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.79%, 86% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99%, 100% { transform: scale(0); }
}
@keyframes la-pilcrow-playful-eye {
  0%, 11.72% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.31% { transform: scale(1); animation-timing-function: steps(1, end); }
  22.76% { transform: scaleY(.12); animation-timing-function: steps(1, end); }
  27.59% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 65% { transform: scaleY(.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: scale(0); }
}
@keyframes la-pilcrow-playful-beak {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  13.79% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.38%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-pilcrow-playful-legs-a2 {
  0%, 8.28% { transform: rotate(-25.75deg); }
  16%, 24.83% { transform: none; }
  27.59% { transform: rotate(13deg); }
  30.34% { transform: rotate(31deg); }
  34.48% { transform: rotate(87deg); }
  37.24% { transform: rotate(70deg); }
  40% { transform: rotate(12deg); }
  45.52% { transform: none; }
  51.03% { transform: rotate(30deg); }
  55.17%, 56.55% { transform: rotate(87deg); }
  60.69% { transform: rotate(12deg); }
  66.21% { transform: none; }
  71.72% { transform: rotate(30deg); }
  75.86% { transform: rotate(87deg); }
  80% { transform: rotate(29deg); }
  82.76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: rotate(-25.75deg); }
}
@keyframes la-pilcrow-playful-legs-a3 {
  0%, 13.79% { transform: none; stroke-dasharray: 0.1 9; }
  16.55% { transform: none; stroke-dasharray: 1.4 9; }
  24.83% { transform: none; stroke-dasharray: 1.7 9; }
  27.59% { transform: rotate(-1deg); stroke-dasharray: 1.7 9; }
  30.34% { transform: rotate(4deg); stroke-dasharray: 1.7 9; }
  34.48% { transform: rotate(-31deg); stroke-dasharray: 1.7 9; }
  37.24% { transform: rotate(-43deg); stroke-dasharray: 1.7 9; }
  40% { transform: rotate(-26deg); stroke-dasharray: 1.7 9; }
  45.52% { transform: none; stroke-dasharray: 1.7 9; }
  51.03% { transform: rotate(8deg); stroke-dasharray: 1.7 9; }
  55.17% { transform: rotate(-31deg); stroke-dasharray: 1.7 9; }
  56.55% { transform: rotate(-41deg); stroke-dasharray: 1.7 9; }
  60.69% { transform: rotate(-26deg); stroke-dasharray: 1.7 9; }
  66.21% { transform: none; stroke-dasharray: 1.7 9; }
  71.72% { transform: rotate(8deg); stroke-dasharray: 1.7 9; }
  75.86% { transform: rotate(-31deg); stroke-dasharray: 1.7 9; }
  80% { transform: rotate(-21deg); stroke-dasharray: 1.6 9; }
  82.76% { transform: none; stroke-dasharray: 0.2 9; }
  84.14%, 100% { transform: none; stroke-dasharray: 0.1 9; }
}
@keyframes la-pilcrow-playful-legs-b2 {
  0%, 8.28% { transform: rotate(-25.75deg); }
  16%, 24.83% { transform: none; }
  26.21% { transform: rotate(29deg); }
  27.59% { transform: rotate(36deg); }
  30.34% { transform: rotate(1deg); }
  35.86% { transform: rotate(8deg); }
  40% { transform: rotate(24deg); }
  45.52% { transform: rotate(94deg); }
  48.28% { transform: rotate(58deg); }
  51.03% { transform: rotate(-1deg); }
  56.55% { transform: rotate(8deg); }
  60.69% { transform: rotate(24deg); }
  66.21% { transform: rotate(94deg); }
  68.97% { transform: rotate(58deg); }
  71.72% { transform: rotate(-1deg); }
  78.62% { transform: rotate(15deg); }
  84.14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: rotate(-25.75deg); }
}
@keyframes la-pilcrow-playful-legs-b3 {
  0%, 13.79% { transform: none; stroke-dasharray: 0.1 9; }
  17.93% { transform: none; stroke-dasharray: 1.6 9; }
  24.83% { transform: none; stroke-dasharray: 1.7 9; }
  26.21% { transform: rotate(-15deg); stroke-dasharray: 1.7 9; }
  27.59% { transform: rotate(-22deg); stroke-dasharray: 1.7 9; }
  30.34% { transform: rotate(-19deg); stroke-dasharray: 1.7 9; }
  35.86% { transform: rotate(-1deg); stroke-dasharray: 1.7 9; }
  40% { transform: rotate(9deg); stroke-dasharray: 1.7 9; }
  45.52% { transform: rotate(-38deg); stroke-dasharray: 1.7 9; }
  48.28% { transform: rotate(-41deg); stroke-dasharray: 1.7 9; }
  51.03% { transform: rotate(-20deg); stroke-dasharray: 1.7 9; }
  56.55% { transform: rotate(-1deg); stroke-dasharray: 1.7 9; }
  60.69% { transform: rotate(9deg); stroke-dasharray: 1.7 9; }
  66.21% { transform: rotate(-38deg); stroke-dasharray: 1.7 9; }
  68.97% { transform: rotate(-41deg); stroke-dasharray: 1.7 9; }
  71.72% { transform: rotate(-20deg); stroke-dasharray: 1.7 9; }
  78.62% { transform: rotate(-1deg); stroke-dasharray: 1.7 9; }
  84.14%, 100% { transform: none; stroke-dasharray: 0.1 9; }
}
@media (prefers-reduced-motion: reduce) { .la-pilcrow-playful .la-pilcrow-playful__stems, .la-pilcrow-playful .la-pilcrow-playful__fx-legs, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-a, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-b, .la-pilcrow-playful .la-pilcrow-playful__bird, .la-pilcrow-playful .la-pilcrow-playful__fx-ink, .la-pilcrow-playful .la-pilcrow-playful__fx-eye, .la-pilcrow-playful .la-pilcrow-playful__fx-beak, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-a2, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-a3, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-b2, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-b3 { animation: none !important; } }
`

export function PilcrowPlayfulIcon({ size = 24, animate, className, ...props }: PilcrowPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bodyId = `la-pilcrow-playful-body-${uid}`
  const faceId = `la-pilcrow-playful-face-${uid}`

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
      className={`la-pilcrow-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bodyId}>
          <path d="M18 3H9.5a5.5 5.5 0 0 0 0 11H18z" />
        </clipPath>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-pilcrow-playful__fx-eye" cx="9" cy="7.6" r="1.4" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-pilcrow-playful__bird">
        <g clipPath={`url(#${bodyId})`}>
          <g mask={`url(#${faceId})`}>
            <circle className="la-pilcrow-playful__fx-ink" cx="12" cy="8.5" r="8.5" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13" />
        <path className="la-pilcrow-playful__fx-beak" fill="currentColor" stroke="none" d="M5.9 6.2 1.9 8.3a.5.5 0 0 0 0 .9L5.9 10.9z" />
      </g>
      <g className="la-pilcrow-playful__stems">
        <path d="M13 4v16" />
        <path d="M17 4v16" />
      </g>
      <g className="la-pilcrow-playful__fx-legs">
        <g className="la-pilcrow-playful__fx-legs-a">
          <path className="la-pilcrow-playful__fx-legs-s" d="M13 13L13.8 16.5" />
          <g className="la-pilcrow-playful__fx-legs-a2">
            <path className="la-pilcrow-playful__fx-legs-s" d="M13.8 16.5L13 20" />
            <path className="la-pilcrow-playful__fx-legs-a3" d="M13 20h-1.7" />
          </g>
        </g>
        <g className="la-pilcrow-playful__fx-legs-b">
          <path className="la-pilcrow-playful__fx-legs-s" d="M17 13L17.8 16.5" />
          <g className="la-pilcrow-playful__fx-legs-b2">
            <path className="la-pilcrow-playful__fx-legs-s" d="M17.8 16.5L17 20" />
            <path className="la-pilcrow-playful__fx-legs-b3" d="M17 20h-1.7" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PilcrowPlayfulIcon
