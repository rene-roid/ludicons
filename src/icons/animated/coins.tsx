import { useId, type SVGProps } from 'react'

export interface CoinsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Solid gold: the front coin is given a spin and rubs the back one round the other way; as they roll both fill up
// with gold, their numbers stamped through it, and when they stop, upright again, they gleam: bling, bling.
const css = `
.la-coins .la-coins__fx-gold-1, .la-coins .la-coins__fx-gold-2, .la-coins .la-coins__fx-bling-1, .la-coins .la-coins__fx-bling-2 { opacity: 0; }
.la-coins .la-coins__fx-gold-1, .la-coins .la-coins__one-1, .la-coins .la-coins__cut-1 { transform-box: view-box; transform-origin: 16px 8px; }
.la-coins .la-coins__fx-gold-2, .la-coins .la-coins__one-2, .la-coins .la-coins__cut-2 { transform-box: view-box; transform-origin: 8px 16px; }
.la-coins .la-coins__fx-bling-1, .la-coins .la-coins__fx-bling-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-coins:hover .la-coins__one-1, .la-coins.la-on .la-coins__one-1 { animation: la-coins-one-1 1.2s both; }
.la-coins:hover .la-coins__cut-1, .la-coins.la-on .la-coins__cut-1 { animation: la-coins-cut-1 1.2s both; }
.la-coins:hover .la-coins__one-2, .la-coins.la-on .la-coins__one-2 { animation: la-coins-one-2 1.2s both; }
.la-coins:hover .la-coins__cut-2, .la-coins.la-on .la-coins__cut-2 { animation: la-coins-cut-2 1.2s both; }
.la-coins:hover .la-coins__ink-1, .la-coins.la-on .la-coins__ink-1 { animation: la-coins-ink-1 1.2s both; }
.la-coins:hover .la-coins__ink-2, .la-coins.la-on .la-coins__ink-2 { animation: la-coins-ink-2 1.2s both; }
.la-coins:hover .la-coins__fx-gold-1, .la-coins.la-on .la-coins__fx-gold-1 { animation: la-coins-fx-gold-1 1.2s both; }
.la-coins:hover .la-coins__fx-gold-2, .la-coins.la-on .la-coins__fx-gold-2 { animation: la-coins-fx-gold-2 1.2s both; }
.la-coins:hover .la-coins__fx-bling-1, .la-coins.la-on .la-coins__fx-bling-1 { animation: la-coins-fx-bling-1 1.2s both; }
.la-coins:hover .la-coins__fx-bling-2, .la-coins.la-on .la-coins__fx-bling-2 { animation: la-coins-fx-bling-2 1.2s both; }
@keyframes la-coins-one-1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: rotate(-25deg); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  54.17% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  55% { transform: none; }
  100% { transform: none; }
}
@keyframes la-coins-cut-1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: rotate(-25deg); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  54.17% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  55% { transform: none; }
  100% { transform: none; }
}
@keyframes la-coins-one-2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: rotate(25deg); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  54.17% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  55% { transform: none; }
  100% { transform: none; }
}
@keyframes la-coins-cut-2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: rotate(25deg); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  54.17% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  55% { transform: none; }
  100% { transform: none; }
}
@keyframes la-coins-ink-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.83% { opacity: 0; animation-timing-function: steps(1, end); }
  90.92% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-coins-ink-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  19.17% { opacity: 0; animation-timing-function: steps(1, end); }
  95.08% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-coins-fx-gold-1 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83% { opacity: 1; transform: scale(.55); animation-timing-function: steps(1, end); }
  90.92% { opacity: 0; transform: scale(.55); }
  100% { opacity: 0; transform: scale(.55); }
}
@keyframes la-coins-fx-gold-2 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  84.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: scale(.55); animation-timing-function: steps(1, end); }
  95.08% { opacity: 0; transform: scale(.55); }
  100% { opacity: 0; transform: scale(.55); }
}
@keyframes la-coins-fx-bling-1 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  65.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.83% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  75.92% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-coins-fx-bling-2 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  57.5% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  76.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  86.75% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-coins .la-coins__one-1, .la-coins .la-coins__cut-1, .la-coins .la-coins__one-2, .la-coins .la-coins__cut-2, .la-coins .la-coins__ink-1, .la-coins .la-coins__ink-2, .la-coins .la-coins__fx-gold-1, .la-coins .la-coins__fx-gold-2, .la-coins .la-coins__fx-bling-1, .la-coins .la-coins__fx-bling-2 { animation: none !important; } }
`

export function CoinsIcon({ size = 24, animate, className, ...props }: CoinsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-coins${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-coins-one-${uid}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <path className="la-coins__cut-1" d="M15 6h1v4" stroke="#000" />
        </mask>
        <mask id={`la-coins-two-${uid}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <circle cx="16" cy="8" r="9" fill="#000" stroke="none" />
          <path className="la-coins__cut-2" d="m6.134 14.768.866-.5 2 3.464" stroke="#000" />
        </mask>
      </defs>
      <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />
      <g className="la-coins__ink-2"><path className="la-coins__one-2" d="m6.134 14.768.866-.5 2 3.464" /></g>
      <g mask={`url(#la-coins-two-${uid})`}><circle className="la-coins__fx-gold-2" cx="8" cy="16" r="6.5" fill="currentColor" stroke="none" /></g>
      <circle cx="16" cy="8" r="6" />
      <g className="la-coins__ink-1"><path className="la-coins__one-1" d="M15 6h1v4" /></g>
      <g mask={`url(#la-coins-one-${uid})`}><circle className="la-coins__fx-gold-1" cx="16" cy="8" r="6.5" fill="currentColor" stroke="none" /></g>
      <path className="la-coins__fx-bling-1" d="M4.7 1.1Q5.42 3.98 8.3 4.7Q5.42 5.42 4.7 8.3Q3.98 5.42 1.1 4.7Q3.98 3.98 4.7 1.1z" fill="currentColor" stroke="none" />
      <path className="la-coins__fx-bling-2" d="M19.4 16Q20.08 18.72 22.8 19.4Q20.08 20.08 19.4 22.8Q18.72 20.08 16 19.4Q18.72 18.72 19.4 16z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default CoinsIcon
