import { type SVGProps, useId } from 'react'

export interface LetterEPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// E is for elephant: the E pops into an elephant, which swings its trunk up over its head, gives itself a shower and
// lets it hang again.
const css = `
.la-letter-e-playful .la-letter-e-playful__letter { transform-box: view-box; transform-origin: 11px 13px; }
.la-letter-e-playful .la-letter-e-playful__fx-elephant { transform-box: view-box; transform-origin: 11px 13px; }
.la-letter-e-playful .la-letter-e-playful__fx-elephant { opacity: 0; }
.la-letter-e-playful .la-letter-e-playful__fx-water { opacity: 0; }
.la-letter-e-playful .la-letter-e-playful__fx-trunk0, .la-letter-e-playful .la-letter-e-playful__fx-trunk1, .la-letter-e-playful .la-letter-e-playful__fx-trunk2, .la-letter-e-playful .la-letter-e-playful__fx-trunk3, .la-letter-e-playful .la-letter-e-playful__fx-trunk4, .la-letter-e-playful .la-letter-e-playful__fx-trunk5, .la-letter-e-playful .la-letter-e-playful__fx-trunk6, .la-letter-e-playful .la-letter-e-playful__fx-trunk7, .la-letter-e-playful .la-letter-e-playful__fx-trunk8 { opacity: 0; }
.la-letter-e-playful:hover .la-letter-e-playful__letter, .la-letter-e-playful.la-on .la-letter-e-playful__letter { animation: la-letter-e-playful-letter 1.3s both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-elephant, .la-letter-e-playful.la-on .la-letter-e-playful__fx-elephant { animation: la-letter-e-playful-thing 1.3s both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-water, .la-letter-e-playful.la-on .la-letter-e-playful__fx-water { animation: la-letter-e-playful-shower 1.3s both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk0, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk0 { animation: la-letter-e-playful-trunk0 1.3s steps(1, end) both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk1, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk1 { animation: la-letter-e-playful-trunk1 1.3s steps(1, end) both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk2, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk2 { animation: la-letter-e-playful-trunk2 1.3s steps(1, end) both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk3, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk3 { animation: la-letter-e-playful-trunk3 1.3s steps(1, end) both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk4, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk4 { animation: la-letter-e-playful-trunk4 1.3s steps(1, end) both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk5, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk5 { animation: la-letter-e-playful-trunk5 1.3s steps(1, end) both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk6, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk6 { animation: la-letter-e-playful-trunk6 1.3s steps(1, end) both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk7, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk7 { animation: la-letter-e-playful-trunk7 1.3s steps(1, end) both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-trunk8, .la-letter-e-playful.la-on .la-letter-e-playful__fx-trunk8 { animation: la-letter-e-playful-trunk8 1.3s steps(1, end) both; }
@keyframes la-letter-e-playful-letter {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  4.62% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.69% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  86.15% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.15%, 100% { opacity: 1; transform: none; }
}
@keyframes la-letter-e-playful-thing {
  0% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.62% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.62% { opacity: 1; transform: none; animation-timing-function: linear; }
  82.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.15% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  86.23%, 100% { opacity: 0; transform: scale(0.6); }
}
@keyframes la-letter-e-playful-shower {
  0% { opacity: 0; stroke-dasharray: 1 3 1 3 1 30; stroke-dashoffset: 17; animation-timing-function: steps(1, end); }
  32.31% { opacity: 1; stroke-dasharray: 1 3 1 3 1 30; stroke-dashoffset: 17; animation-timing-function: linear; }
  66.15% { opacity: 1; stroke-dasharray: 1 3 1 3 1 30; stroke-dashoffset: -13; animation-timing-function: steps(1, end); }
  66.23%, 100% { opacity: 0; stroke-dasharray: 1 3 1 3 1 30; stroke-dashoffset: -13; }
}
@keyframes la-letter-e-playful-trunk0 {
  0% { opacity: 1; }
  19.84% { opacity: 0; }
  74.3%, 100% { opacity: 1; }
}
@keyframes la-letter-e-playful-trunk1 {
  0% { opacity: 0; }
  19.84% { opacity: 1; }
  21.04% { opacity: 0; }
  71.98% { opacity: 1; }
  74.3% { opacity: 0; }
}
@keyframes la-letter-e-playful-trunk2 {
  0% { opacity: 0; }
  21.04% { opacity: 1; }
  21.8% { opacity: 0; }
  70.72% { opacity: 1; }
  71.98% { opacity: 0; }
}
@keyframes la-letter-e-playful-trunk3 {
  0% { opacity: 0; }
  21.8% { opacity: 1; }
  22.46% { opacity: 0; }
  69.84% { opacity: 1; }
  70.72% { opacity: 0; }
}
@keyframes la-letter-e-playful-trunk4 {
  0% { opacity: 0; }
  22.46% { opacity: 1; }
  23.2% { opacity: 0; }
  69.14% { opacity: 1; }
  69.84% { opacity: 0; }
}
@keyframes la-letter-e-playful-trunk5 {
  0% { opacity: 0; }
  23.2% { opacity: 1; }
  24.12% { opacity: 0; }
  68.5% { opacity: 1; }
  69.14% { opacity: 0; }
}
@keyframes la-letter-e-playful-trunk6 {
  0% { opacity: 0; }
  24.12% { opacity: 1; }
  25.48% { opacity: 0; }
  67.78% { opacity: 1; }
  68.5% { opacity: 0; }
}
@keyframes la-letter-e-playful-trunk7 {
  0% { opacity: 0; }
  25.48% { opacity: 1; }
  27.92% { opacity: 0; }
  66.66% { opacity: 1; }
  67.78% { opacity: 0; }
}
@keyframes la-letter-e-playful-trunk8 {
  0% { opacity: 0; }
  27.92% { opacity: 1; }
  66.66% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-e-playful .la-letter-e-playful__letter, .la-letter-e-playful .la-letter-e-playful__fx-elephant, .la-letter-e-playful .la-letter-e-playful__fx-water, .la-letter-e-playful .la-letter-e-playful__fx-trunk0, .la-letter-e-playful .la-letter-e-playful__fx-trunk1, .la-letter-e-playful .la-letter-e-playful__fx-trunk2, .la-letter-e-playful .la-letter-e-playful__fx-trunk3, .la-letter-e-playful .la-letter-e-playful__fx-trunk4, .la-letter-e-playful .la-letter-e-playful__fx-trunk5, .la-letter-e-playful .la-letter-e-playful__fx-trunk6, .la-letter-e-playful .la-letter-e-playful__fx-trunk7, .la-letter-e-playful .la-letter-e-playful__fx-trunk8 { animation: none !important; } }
`

export function LetterEPlayfulIcon({ size = 24, animate, className, ...props }: LetterEPlayfulIconProps) {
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
      className={`la-letter-e-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-e-playful-features-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path stroke="#000" strokeWidth={1.4} d="M12.6 8.2c-2.6-.2-3.6 5.6-.2 6.4 1.6.3 2.4-1 2.3-2.4" />
          <circle cx="17.2" cy="9.4" r=".9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-letter-e-playful__letter">
        <path d="M18 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11" />
        <path d="M6 12h8" />
      </g>
      <g className="la-letter-e-playful__fx-elephant">
        <path className="la-letter-e-playful__fx-elephant-bit" strokeWidth={1.6} d="M2.6 11.5c-1 1-1.2 2.5-1 4" />
        <g mask={`url(#la-letter-e-playful-features-${uid})`}>
          <path className="la-letter-e-playful__fx-elephant-bit" fill="currentColor" stroke="none" d="M7.5 7H15c3 0 5 1.8 5 4.6 0 2.4-1.6 4-3.6 4.2v4.4a.8.8 0 0 1-.8.8h-2.4a.8.8 0 0 1-.8-.8V17H7v3.2a.8.8 0 0 1-.8.8H3.8a.8.8 0 0 1-.8-.8L2.5 12c0-3 2-5 5-5z" />
        </g>
        <g strokeWidth={3}>
          <path className="la-letter-e-playful__fx-trunk0" d="M18.6 10.5C20.8 11.5 21.2 14.5 20.4 18.6" />
          <path className="la-letter-e-playful__fx-trunk1" d="M18.6 10.5C20.88 11.39 21.3 13.56 20.42 16.73" />
          <path className="la-letter-e-playful__fx-trunk2" d="M18.6 10.5C20.95 11.28 21.4 12.63 20.45 14.85" />
          <path className="la-letter-e-playful__fx-trunk3" d="M18.6 10.5C21.02 11.16 21.5 11.69 20.48 12.98" />
          <path className="la-letter-e-playful__fx-trunk4" d="M18.6 10.5C21.1 11.05 21.6 10.75 20.5 11.1" />
          <path className="la-letter-e-playful__fx-trunk5" d="M18.6 10.5C21.18 10.94 21.7 9.81 20.52 9.22" />
          <path className="la-letter-e-playful__fx-trunk6" d="M18.6 10.5C21.25 10.82 21.8 8.88 20.55 7.35" />
          <path className="la-letter-e-playful__fx-trunk7" d="M18.6 10.5C21.32 10.71 21.9 7.94 20.58 5.47" />
          <path className="la-letter-e-playful__fx-trunk8" d="M18.6 10.5C21.4 10.6 22 7 20.6 3.6" />
        </g>
      </g>
      <path className="la-letter-e-playful__fx-water" d="M18.4 2.6C14 .8 8 1.4 6 6" />
    </svg>
  )
}

export default LetterEPlayfulIcon
